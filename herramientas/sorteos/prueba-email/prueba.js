import { conexion } from './conexion.js?v=2';
const $ = id => document.getElementById(id);
const solicitud=$('solicitud'), validacion=$('validacion'), estado=$('estado');
const mensajes={CODIGO_NO_VALIDO:'El código no es válido, ha caducado o ya se utilizó. Puedes solicitar otro código si quedan envíos disponibles.',LIMITE_SOLICITUDES:'Has alcanzado un límite de la prueba. Espera al menos un minuto antes de reenviar; los envíos totales también están limitados.',DESTINO_NO_AUTORIZADO:'Este correo no está autorizado para la prueba controlada.',ENVIO_NO_CONFIRMADO:'No hemos podido confirmar el envío. Espera un minuto antes de solicitar otro código.',ACCESO_INVALIDO:'El acceso de prueba no es válido o ha caducado.',EMAIL_INVALIDO:'Revisa la dirección de correo.',NO_AUTORIZADO:'No se ha podido autorizar esta prueba.'};
let ticket='', solicitudId='', ocupado=false;
const activo=typeof conexion.endpoint==='string' && typeof conexion.obtenerAppCheck==='function';
async function llamar(datos) {
  const atestacion=await conexion.obtenerAppCheck();
  const headers={'Content-Type':'application/json','X-Firebase-AppCheck':atestacion};
  if(datos.accion==='crear'){const token=await conexion.obtenerTokenAdmin?.();if(!token)throw new Error('NO_AUTORIZADO');headers.Authorization='Bearer '+token;}
  const respuesta=await fetch(conexion.endpoint,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(30000),headers,body:JSON.stringify(datos)});
  const resultado=await respuesta.json();
  if(!respuesta.ok) throw new Error(resultado.error);
  return resultado;
}
async function operacion(fn) {
  if(ocupado)return; ocupado=true; let destino=null;
  document.querySelectorAll('button,input').forEach(b=>b.disabled=true);
  document.querySelector('.prueba').setAttribute('aria-busy','true');
  try {destino=await fn();} catch(e) {estado.textContent=mensajes[e.message]||'La conexión no está disponible. Si pediste un código, espera un minuto antes de reenviar.';}
  finally {ocupado=false;document.querySelectorAll('button,input').forEach(b=>b.disabled=false);document.querySelector('.prueba').setAttribute('aria-busy','false');destino?.focus();}
}
solicitud.addEventListener('submit',e=>{e.preventDefault();operacion(async()=>{
  const nuevoTicket=$('acceso').value.trim(), email=$('email').value.trim();
  estado.textContent='Estamos solicitando tu código…';
  const r=await llamar({accion:'solicitar',ticket:nuevoTicket,email});
  ticket=nuevoTicket;solicitudId=r.solicitudId;
  $('acceso').value='';$('codigo').value='';solicitud.hidden=true;validacion.hidden=false;
  estado.textContent='Código enviado. Revisa tu correo y la carpeta de spam.';return $('codigo');
});});
validacion.addEventListener('submit',e=>{e.preventDefault();operacion(async()=>{
  estado.textContent='Estamos comprobando tu código…';
  const r=await llamar({accion:'verificar',ticket,solicitudId,codigo:$('codigo').value.trim()});
  if(r.verificado!==true || r.alcance!=='prueba-email-v1')throw new Error('NO_DISPONIBLE');
  ticket='';solicitudId='';$('codigo').value='';$('email').value='';validacion.hidden=true;
  estado.textContent='✓ Correo verificado en esta prueba. No se ha realizado ningún sorteo.';estado.tabIndex=-1;return estado;
});});
$('reenviar').addEventListener('click',()=>{
  $('acceso').value=ticket;ticket='';solicitudId='';$('codigo').value='';validacion.hidden=true;solicitud.hidden=false;
  estado.textContent='Espera al menos un minuto desde el último envío. El código anterior deja de servir cuando solicitas uno nuevo.';$('email').focus();
});
if(activo){solicitud.hidden=false;estado.textContent='Introduce el acceso privado de la prueba y un correo autorizado.';}

// Ayuda específica del laboratorio, sin otro módulo de Administración.
$('crearAcceso').addEventListener('click',()=>operacion(async()=>{
  $('estadoAdmin').textContent='Preparando el acceso temporal…';
  const r=await llamar({accion:'crear'});
  if(typeof r.ticket!=='string' || !/^[a-f0-9]{64}$/.test(r.ticket))throw new Error('NO_DISPONIBLE');
  $('accesoGenerado').value=r.ticket;$('copiarAcceso').hidden=false;
  $('estadoAdmin').textContent='Acceso creado. Compártelo de forma privada; caduca en 30 minutos.';
  return $('copiarAcceso');
}));
$('copiarAcceso').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText($('accesoGenerado').value);$('estadoAdmin').textContent='Acceso copiado. Compártelo solo con la persona de prueba.';}
  catch{$('estadoAdmin').textContent='El navegador no permitió copiar. Selecciona el campo para copiarlo de forma privada.';$('accesoGenerado').focus();$('accesoGenerado').select();}
});
if(activo && typeof conexion.obtenerTokenAdmin==='function'){
  conexion.obtenerTokenAdmin().then(token=>{$('adminPrueba').hidden=!token;}).catch(()=>{$('adminPrueba').hidden=true;});
}
