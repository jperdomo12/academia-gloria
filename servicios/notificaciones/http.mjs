/* Adaptador Node sin servidor/export Cloud Functions automático. Cerrado por defecto.
 * verificarAppCheck y verificarAdmin deben ser implementaciones Admin SDK en despliegue;
 * Origin/CORS no sustituyen autorización ni atestación. No registra cuerpos ni errores. */
import { ErrorVerificacion } from './otp.mjs';
const texto = x => typeof x === 'string' ? x : '';
export function crearHandler({ habilitado = false, origenes = [], servicio, verificarAdmin, verificarAppCheck }) {
  return async (req, res) => {
    res.setHeader('Cache-Control','no-store');
    res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('Content-Type','application/json; charset=utf-8');
    res.setHeader('X-Content-Type-Options','nosniff');
    const responder = (status, valor) => {res.statusCode=status; res.end(JSON.stringify(valor));};
    if (!habilitado || !servicio || typeof verificarAppCheck !== 'function' || typeof verificarAdmin !== 'function') return responder(503,{error:'PRUEBA_DESHABILITADA'});
    const origin = req.headers.origin;
    if (!origenes.includes(origin)) return responder(403,{error:'NO_AUTORIZADO'});
    res.setHeader('Access-Control-Allow-Origin',origin);
    res.setHeader('Vary','Origin');
    if (req.method === 'OPTIONS') {
      res.setHeader('Access-Control-Allow-Methods','POST');
      res.setHeader('Access-Control-Allow-Headers','Content-Type, Authorization, X-Firebase-AppCheck');
      res.statusCode=204;res.end();return;
    }
    if (req.method !== 'POST') return responder(405,{error:'METODO_NO_PERMITIDO'});
    try {
      if (!await verificarAppCheck(texto(req.headers['x-firebase-appcheck']))) throw new ErrorVerificacion('NO_AUTORIZADO');
      if (String(req.headers['content-type']||'').split(';')[0].trim().toLowerCase()!=='application/json') throw new ErrorVerificacion('SOLICITUD_INVALIDA');
      let contenido = '';
      // Cloud Functions ya consume el stream y conserva los bytes en rawBody.
      // No confiar en body normalizado: se controla tamaño y se analiza el JSON original.
      if (Buffer.isBuffer(req.rawBody)) {
        if (req.rawBody.length>4096) throw new ErrorVerificacion('SOLICITUD_INVALIDA');
        contenido=req.rawBody.toString('utf8');
      } else {
        for await (const parte of req) {
          contenido += parte.toString('utf8');
          if (Buffer.byteLength(contenido)>4096) throw new ErrorVerificacion('SOLICITUD_INVALIDA');
        }
      }
      let datos; try {datos=JSON.parse(contenido);} catch {throw new ErrorVerificacion('SOLICITUD_INVALIDA');}
      if (!datos || Array.isArray(datos) || typeof datos !== 'object') throw new ErrorVerificacion('SOLICITUD_INVALIDA');
      const esquemas = {crear:['accion'],solicitar:['accion','ticket','email'],verificar:['accion','ticket','solicitudId','codigo']};
      const campos = typeof datos.accion === 'string' && Object.hasOwn(esquemas,datos.accion) ? esquemas[datos.accion] : null;
      if (!campos || Object.keys(datos).some(k=>!campos.includes(k))) throw new ErrorVerificacion('SOLICITUD_INVALIDA');
      let resultado;
      if (datos.accion === 'crear') {
        const auth = /^Bearer ([^\s]+)$/.exec(texto(req.headers.authorization));
        if (!auth) throw new ErrorVerificacion('NO_AUTORIZADO');
        const uid = await verificarAdmin(auth[1]);
        resultado = await servicio.crearPrueba(uid);
      } else if (datos.accion === 'solicitar') resultado = await servicio.solicitar(datos.ticket,datos.email);
      else resultado = await servicio.verificar(datos.ticket,datos.solicitudId,datos.codigo);
      responder(200,resultado);
    } catch (error) {
      const codigo=error instanceof ErrorVerificacion ? error.codigo : 'NO_DISPONIBLE';
      responder(codigo==='NO_AUTORIZADO' ? 403 : codigo==='LIMITE_SOLICITUDES' ? 429 : 400,{error:codigo});
    }
  };
}
