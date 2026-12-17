import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { crearFixture } from './helpers/sorteos-otp-fixture.mjs';
import { normalizarEmail,crearVerificador } from '../servicios/notificaciones/otp.mjs';
import { verificarAdministrador } from '../servicios/notificaciones/firestore.mjs';
import { crearTransporteAppsScript } from '../servicios/notificaciones/apps-script.mjs';
const email='uno@example.invalid';
const ticket=async f=>(await f.servicio.crearPrueba('admin-qa')).ticket;
const rechaza=(p,c)=>assert.rejects(p,e=>e.codigo===c);

test('dos participantes independientes: código CSPRNG, hash privado, uso único y no cruzado',async()=>{
  const f=crearFixture(),a=await ticket(f),b=await ticket(f);
  const ra=await f.servicio.solicitar(a,email),rb=await f.servicio.solicitar(b,'dos@example.invalid');
  assert.match(a,/^[a-f0-9]{64}$/);assert.notEqual(a,b);
  assert.ok(f.correo.every(m=>/^\d{6}$/.test(m.codigo)));
  await rechaza(f.servicio.verificar(a,rb.solicitudId,f.correo[1].codigo),'CODIGO_NO_VALIDO');
  assert.equal((await f.servicio.verificar(a,ra.solicitudId,f.correo[0].codigo)).verificado,true);
  await rechaza(f.servicio.verificar(a,ra.solicitudId,f.correo[0].codigo),'CODIGO_NO_VALIDO');
  assert.equal((await f.servicio.verificar(b,rb.solicitudId,f.correo[1].codigo)).verificado,true);
  assert.ok([...f.datos.values()].every(d=>!('codigo' in d)));
  assert.equal(JSON.stringify(ra).includes(f.correo[0].codigo),false);
});
test('tres errores bloquean sin que un código correcto posterior pueda reutilizarse',async()=>{
  const f=crearFixture(),a=await ticket(f),r=await f.servicio.solicitar(a,email);
  const malo=f.correo[0].codigo==='000000'?'999999':'000000';
  for(let i=0;i<3;i++)await rechaza(f.servicio.verificar(a,r.solicitudId,malo),'CODIGO_NO_VALIDO');
  await rechaza(f.servicio.verificar(a,r.solicitudId,f.correo[0].codigo),'CODIGO_NO_VALIDO');
  const d=[...f.datos.values()].find(d=>d.tipo);assert.equal(d.intentos,3);assert.equal(d.estado,'bloqueado');assert.ok(!d.huella);
});
test('caducidad de código y acceso temporal; reenvío invalida el anterior',async()=>{
  const f=crearFixture(),a=await ticket(f),r=await f.servicio.solicitar(a,email);
  await rechaza(f.servicio.solicitar(a,email),'LIMITE_SOLICITUDES');
  f.avanzar(60000);const nuevo=await f.servicio.solicitar(a,email);
  await rechaza(f.servicio.verificar(a,r.solicitudId,f.correo[0].codigo),'CODIGO_NO_VALIDO');
  f.avanzar(5*60000);
  await rechaza(f.servicio.verificar(a,nuevo.solicitudId,f.correo[1].codigo),'CODIGO_NO_VALIDO');
  f.avanzar(30*60000);
  await rechaza(f.servicio.solicitar(a,email),'ACCESO_INVALIDO');
});
test('20 solicitudes concurrentes del mismo participante generan un solo envío',async()=>{
  const f=crearFixture(),a=await ticket(f);
  const r=await Promise.allSettled(Array.from({length:20},()=>f.servicio.solicitar(a,email)));
  assert.equal(r.filter(x=>x.status==='fulfilled').length,1);assert.equal(f.correo.length,1);
  const c=f.correo[0];const intentos=await Promise.allSettled(Array.from({length:15},()=>f.servicio.verificar(a,c.solicitudId,c.codigo)));
  assert.equal(intentos.filter(x=>x.status==='fulfilled').length,1);
});
test('tres errores concurrentes no pierden contadores; los límites de reenvío no se reinician',async()=>{
  const f=crearFixture(),a=await ticket(f),r=await f.servicio.solicitar(a,email),malo=f.correo[0].codigo==='000000'?'999999':'000000';
  await Promise.allSettled(Array.from({length:12},()=>f.servicio.verificar(a,r.solicitudId,malo)));
  assert.equal([...f.datos.values()].find(d=>d.tipo).intentos,3);
  f.avanzar(60000);await f.servicio.solicitar(a,email);f.avanzar(60000);await f.servicio.solicitar(a,email);f.avanzar(60000);
  await rechaza(f.servicio.solicitar(a,email),'LIMITE_SOLICITUDES');
});
test('límite por correo compartido entre accesos y restricción de destinos',async()=>{
  const f=crearFixture();
  for(let i=0;i<5;i++)await f.servicio.solicitar(await ticket(f),email);
  await rechaza(f.servicio.solicitar(await ticket(f),email),'LIMITE_SOLICITUDES');
  await rechaza(f.servicio.solicitar(await ticket(f),'tercero@example.invalid'),'DESTINO_NO_AUTORIZADO');
  assert.equal(f.correo.length,5);
});
test('fallo de envío queda cerrado, no verifica y no reintenta automáticamente',async()=>{
  let llamadas=0;
  const f=crearFixture({enviar:async()=>{llamadas++;throw new Error('detalle privado que NO se propaga');}}),a=await ticket(f);
  await rechaza(f.servicio.solicitar(a,email),'ENVIO_NO_CONFIRMADO');
  const d=[...f.datos.values()].find(d=>d.tipo);
  assert.equal(llamadas,1);assert.ok(!d.huella && !d.email);assert.equal(d.envios,1);
});
test('una respuesta de envío tardía no reactiva un código sustituido',async()=>{
  let desbloquear;const espera=new Promise(r=>desbloquear=r);let n=0;
  const f=crearFixture({enviar:async()=>{if(++n===1)await espera;return {enviado:true};}}),a=await ticket(f);
  const anterior=f.servicio.solicitar(a,email);await new Promise(r=>setImmediate(r));
  f.avanzar(60000);const nuevo=await f.servicio.solicitar(a,email);desbloquear();
  await rechaza(anterior,'ENVIO_NO_CONFIRMADO');
  assert.equal([...f.datos.values()].find(d=>d.tipo).solicitudId,nuevo.solicitudId);
});
test('no acepta inyección de destinatarios, objetos, secretos cortos ni credenciales como OTP',()=>{
  for(const s of ['a@example.invalid,b@example.invalid','a@example.invalid\r\nBcc:x@example.invalid','a','<a@example.invalid>'])assert.throws(()=>normalizarEmail(s));
  assert.equal(normalizarEmail('UNO@example.invalid'),email);
  assert.throws(()=>crearVerificador({almacen:{transaccion(){}},enviar(){},secreto:Buffer.alloc(8),emailsPermitidos:[email]}));
});
test('autorización administrativa reutiliza ID token revocado + USER_ROLE/ROLE, no email o Persona Activa',async()=>{
  const rows={'usuarioRoles/u':{activo:true,roleId:'r'},'roles/r':{activo:true,nivelAcceso:'administracion'}};
  const db={collection:c=>({doc:id=>({get:async()=>({exists:!!rows[c+'/'+id],data:()=>rows[c+'/'+id]})})})};
  const auth={verifyIdToken:async(t,revocado)=>{assert.equal(t,'token-qa');assert.equal(revocado,true);return {uid:'u'};}};
  assert.equal(await verificarAdministrador(auth,db,'token-qa'),'u');
  rows['roles/r'].nivelAcceso='gestion';await rechaza(verificarAdministrador(auth,db,'token-qa'),'NO_AUTORIZADO');
  rows['roles/r'].nivelAcceso='administracion';rows['usuarioRoles/u'].activo='true';await rechaza(verificarAdministrador(auth,db,'token-qa'),'NO_AUTORIZADO');rows['usuarioRoles/u'].activo=false;await rechaza(verificarAdministrador(auth,db,'token-qa'),'NO_AUTORIZADO');
});
test('transporte usa solo scripts.run OAuth, función fija y no expone errores privados',async()=>{
  const llamadas=[];
  const enviar=crearTransporteAppsScript({deploymentId:'deployment-qa',oauth:{getAccessToken:async()=>({token:'oauth-QA'})},fetchImpl:async(u,o)=>{llamadas.push([u,o]);return {ok:true,json:async()=>({response:{result:{enviado:true}}})};}});
  assert.deepEqual(await enviar({email,codigo:'012345',solicitudId:'a'.repeat(48)}),{enviado:true});
  assert.equal(llamadas[0][0],'https://script.googleapis.com/v1/scripts/deployment-qa:run');
  assert.equal(JSON.parse(llamadas[0][1].body).function,'enviarCodigoPruebaAcademia');
  assert.equal(llamadas[0][1].headers.Authorization,'Bearer oauth-QA');assert.equal(llamadas[0][1].redirect,'error');
  const falla=crearTransporteAppsScript({deploymentId:'deployment-qa',oauth:{getAccessToken:async()=>({token:'x'})},fetchImpl:async()=>({ok:true,json:async()=>({error:{message:'secreto'}})})});
  await assert.rejects(falla({email,codigo:'012345',solicitudId:'a'.repeat(48)}),/TRANSPORTE_NO_DISPONIBLE/);
});
test('código Apps Script: cerrado por defecto, sin HTTP público, sin mensaje ni destinatario arbitrario',()=>{
  const source=fs.readFileSync(new URL('../servicios/notificaciones/apps-script/Codigo.gs',import.meta.url),'utf8');
  const enviados=[],props=new Map();
  const context={PropertiesService:{getScriptProperties:()=>({getProperty:k=>props.get(k)})},MailApp:{getRemainingDailyQuota:()=>100,sendEmail:o=>enviados.push(o)}};
  vm.createContext(context);vm.runInContext(source,context);
  assert.throws(()=>context.enviarCodigoPruebaAcademia({email,codigo:'123456',solicitudId:'b'.repeat(48)}),/DESHABILITADA/);
  props.set('PRUEBA_EMAIL_HABILITADA','SI');props.set('PRUEBA_EMAIL_DESTINOS',JSON.stringify([email]));
  context.enviarCodigoPruebaAcademia({email,codigo:'123456',solicitudId:'b'.repeat(48),subject:'IGNORAR',body:'NO USAR'});
  assert.equal(enviados.length,1);assert.equal(enviados[0].to,email);assert.match(enviados[0].body,/123456/);assert.doesNotMatch(enviados[0].body,/NO USAR/);
  assert.throws(()=>context.enviarCodigoPruebaAcademia({email:'otro@example.invalid',codigo:'123456',solicitudId:'b'.repeat(48)}),/NO_AUTORIZADA/);
  assert.doesNotMatch(source,/function do(?:Get|Post)\s*\(/);
});

test('límite global de 20 envíos en 24 horas, además de los límites por acceso y correo',async()=>{
  const emailsPermitidos=Array.from({length:5},(_,i)=>`prueba${i}@example.invalid`);
  const f=crearFixture({emailsPermitidos}),tickets=[];
  for(let i=0;i<10;i++)tickets.push(await ticket(f));
  for(let vuelta=0;vuelta<2;vuelta++){
    const r=await Promise.allSettled(tickets.map((t,i)=>f.servicio.solicitar(t,emailsPermitidos[i%5])));
    assert.equal(r.filter(x=>x.status==='fulfilled').length,10);f.avanzar(60000);
  }
  await rechaza(f.servicio.solicitar(tickets[0],emailsPermitidos[0]),'LIMITE_SOLICITUDES');
  assert.equal(f.correo.length,20);
});


test('no revela la lista de correos de prueba sin un acceso válido',async()=>{
  const f=crearFixture();
  for(const destino of ['uno@example.invalid','tercero@example.invalid']) await rechaza(f.servicio.solicitar('f'.repeat(64),destino),'ACCESO_INVALIDO');
  assert.equal(f.correo.length,0);
});
