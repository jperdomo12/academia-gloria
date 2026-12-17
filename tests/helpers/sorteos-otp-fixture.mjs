/* Exclusivamente QA, efímero. No es base/persistencia alternativa de producto.
 * El envío se intercepta ANTES del transporte real; ningún mensaje sale a Internet. */
import { crearVerificador } from '../../servicios/notificaciones/otp.mjs';
export function crearFixture(opciones={}) {
  const datos=new Map(), correo=[];
  let ahora=1700000000000, cola=Promise.resolve();
  const almacen={transaccion(fn){
    const p=cola.then(async()=>{
      const copia=structuredClone(datos);
      const r=await fn({leer:async k=>copia.get(k)||null,escribir:(k,v)=>copia.set(k,structuredClone(v))});
      datos.clear();for(const [k,v]of copia)datos.set(k,v);
      return r;
    });
    cola=p.catch(()=>{});return p;
  }};
  const emailsPermitidos=opciones.emailsPermitidos||['uno@example.invalid','dos@example.invalid'];
  const servicio=crearVerificador({almacen,secreto:Buffer.alloc(32,23),emailsPermitidos,reloj:()=>ahora,
    enviar:opciones.enviar|| (async x=>{correo.push(x);return {enviado:true};})});
  return {servicio,datos,correo,avanzar:ms=>ahora+=ms,almacen};
}
