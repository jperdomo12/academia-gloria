/* Candidato de laboratorio, no servicio desplegado. Todo estado duradero pertenece
 * al Firestore existente a través de un adaptador transaccional. Sin datos educativos. */
import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';

export class ErrorVerificacion extends Error {
  constructor(codigo) { super(codigo); this.codigo = codigo; }
}
const fallo = codigo => { throw new ErrorVerificacion(codigo); };
export const normalizarEmail = valor => {
  if (typeof valor !== 'string' || valor.length > 254 || !/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?\.[A-Za-z]{2,}$/.test(valor.trim())) fallo('EMAIL_INVALIDO');
  return valor.trim().toLowerCase(); // Política de laboratorio; no elimina puntos ni sufijos +.
};
const sha = valor => createHash('sha256').update(valor).digest('hex');
const dia = 24 * 60 * 60 * 1000;
const minutos = n => n * 60 * 1000;
const claveTicket = ticket => {
  if (typeof ticket !== 'string' || !/^[a-f0-9]{64}$/.test(ticket)) fallo('ACCESO_INVALIDO');
  return 'ticket-' + sha(ticket);
};

export function crearVerificador({ almacen, enviar, secreto, emailsPermitidos, reloj = Date.now }) {
  if (!almacen?.transaccion || typeof enviar !== 'function' || !(secreto instanceof Uint8Array) || secreto.length < 32) throw new Error('Configuración privada incompleta');
  const permitidos = new Set((emailsPermitidos || []).map(normalizarEmail));
  if (permitidos.size < 1 || permitidos.size > 5) throw new Error('La prueba exige entre 1 y 5 emails autorizados');
  const hmac = valor => createHmac('sha256', secreto).update(JSON.stringify(valor)).digest('hex');
  const validarTicket = (datos, ahora) => {
    if (!datos || datos.tipo !== 'prueba-email-v1' || datos.expira <= ahora) fallo('ACCESO_INVALIDO');
    return datos;
  };
  const consumir = (estado, maximo, ahora) => {
    const limite = !estado || estado.hasta <= ahora ? { cantidad: 0, hasta: ahora + dia } : estado;
    if (limite.cantidad >= maximo) fallo('LIMITE_SOLICITUDES');
    return { cantidad: limite.cantidad + 1, hasta: limite.hasta, borrarDespues:new Date(limite.hasta + dia) };
  };

  // Solo el adaptador de acceso administrativo puede llamar a esta operación.
  async function crearPrueba(uidAdministrador) {
    if (typeof uidAdministrador !== 'string' || !uidAdministrador) fallo('NO_AUTORIZADO');
    const ticket = randomBytes(32).toString('hex');
    const clave = claveTicket(ticket);
    await almacen.transaccion(async tx => {
      const ahora = reloj();
      const limite = await tx.leer('limite-creacion');
      const actual = await tx.leer(clave);
      if (actual) fallo('NO_DISPONIBLE');
      tx.escribir('limite-creacion', consumir(limite, 10, ahora));
      tx.escribir(clave, { tipo:'prueba-email-v1', expira:ahora + minutos(30), estado:'nuevo', envios:0, generacion:0, creadoPor:uidAdministrador, borrarDespues:new Date(ahora + dia) });
    });
    return { ticket, validezSegundos:1800 };
  }

  async function solicitar(ticket, email) {
    const clave = claveTicket(ticket);
    const destino = normalizarEmail(email);
    const codigo = String(randomInt(0, 1000000)).padStart(6, '0');
    const solicitudId = randomBytes(24).toString('hex');
    const limiteEmail = 'limite-email-' + hmac(['email', destino]);
    let expira;
    await almacen.transaccion(async tx => {
      const ahora = reloj();
      const [d, porEmail, global] = await Promise.all([tx.leer(clave), tx.leer(limiteEmail), tx.leer('limite-envio')]);
      const datos = validarTicket(d, ahora);
      if (!permitidos.has(destino)) fallo('DESTINO_NO_AUTORIZADO');
      if (datos.estado === 'verificado' || datos.envios >= 3 || datos.siguienteEnvio > ahora) fallo('LIMITE_SOLICITUDES');
      expira = ahora + minutos(5);
      const generacion = datos.generacion + 1;
      tx.escribir(limiteEmail, consumir(porEmail, 5, ahora));
      tx.escribir('limite-envio', consumir(global, 20, ahora));
      tx.escribir(clave, { ...datos, estado:'enviando', envios:datos.envios + 1, generacion,
        siguienteEnvio:ahora + minutos(1), solicitudId, email:destino, codigoExpira:expira, intentos:0,
        huella:hmac(['otp-v1', clave, generacion, solicitudId, destino, codigo]) });
    });
    // Nunca ejecutar un envío dentro de la transacción: Firestore puede repetirla.
    let enviado = false;
    try { enviado = (await enviar({ email:destino, codigo, solicitudId })).enviado === true; } catch { /* No registrar error del proveedor: podría contener datos privados. */ }
    const confirmado = await almacen.transaccion(async tx => {
      const datos = await tx.leer(clave);
      if (!datos || datos.solicitudId !== solicitudId || datos.estado !== 'enviando') return false;
      const vigente = enviado && datos.expira > reloj() && datos.codigoExpira > reloj();
      const siguiente = { ...datos, estado:vigente ? 'enviado' : 'no_disponible' };
      if (!vigente) { delete siguiente.huella; delete siguiente.email; }
      tx.escribir(clave, siguiente);
      return vigente;
    });
    if (!confirmado) fallo('ENVIO_NO_CONFIRMADO');
    return { solicitudId, validezSegundos:Math.max(0, Math.floor((expira - reloj()) / 1000)) };
  }

  async function verificar(ticket, solicitudId, codigo) {
    const clave = claveTicket(ticket);
    if (typeof solicitudId !== 'string' || !/^[a-f0-9]{48}$/.test(solicitudId) || typeof codigo !== 'string' || !/^\d{6}$/.test(codigo)) fallo('CODIGO_NO_VALIDO');
    const resultado = await almacen.transaccion(async tx => {
      const datos = validarTicket(await tx.leer(clave), reloj());
      if (datos.estado !== 'enviado' || datos.solicitudId !== solicitudId || !datos.huella) return 'CODIGO_NO_VALIDO';
      if (datos.codigoExpira <= reloj()) {
        const siguiente = { ...datos, estado:'caducado' }; delete siguiente.huella; delete siguiente.email;
        tx.escribir(clave, siguiente); return 'CODIGO_NO_VALIDO';
      }
      const digest = hmac(['otp-v1', clave, datos.generacion, solicitudId, datos.email, codigo]);
      if (!timingSafeEqual(Buffer.from(datos.huella,'hex'), Buffer.from(digest,'hex'))) {
        const siguiente = { ...datos, intentos:datos.intentos + 1 };
        if (siguiente.intentos >= 3) { siguiente.estado = 'bloqueado'; delete siguiente.huella; delete siguiente.email; }
        tx.escribir(clave, siguiente); return 'CODIGO_NO_VALIDO';
      }
      const siguiente = { ...datos, estado:'verificado', verificadoEn:reloj() };
      // El email queda privado, temporal y sin vínculo a nombres o sorteos reales.
      delete siguiente.huella;
      tx.escribir(clave, siguiente);
      return 'OK';
    });
    if (resultado !== 'OK') fallo(resultado);
    return { verificado:true, alcance:'prueba-email-v1' };
  }
  return Object.freeze({ crearPrueba, solicitar, verificar });
}
