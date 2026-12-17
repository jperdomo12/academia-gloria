import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { crearHandler } from '../servicios/notificaciones/http.mjs';
import { ErrorVerificacion } from '../servicios/notificaciones/otp.mjs';
import { crearFixture } from './helpers/sorteos-otp-fixture.mjs';

test('API local: cerrada por defecto, autorización, no envíos arbitrarios y flujo completo de invitado sin cuenta',async()=>{
  const f=crearFixture();let handler=crearHandler({});
  const server=http.createServer((q,s)=>handler(q,s));
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+server.address().port;
  const peticion=(body,headers={},method='POST')=>fetch(base,{method,headers:{Origin:base,'Content-Type':'application/json','X-Firebase-AppCheck':'atestacion-qa',...headers},body:method==='POST'?JSON.stringify(body):undefined});
  try{
    assert.equal((await peticion({accion:'solicitar'})).status,503);
    handler=crearHandler({habilitado:true,servicio:f.servicio,origenes:[base],verificarAppCheck:async t=>t==='atestacion-qa',verificarAdmin:async t=>{if(t!=='admin-qa')throw new ErrorVerificacion('NO_AUTORIZADO');return 'actor-qa';}});
    assert.equal((await peticion({accion:'crear'})).status,403);
    assert.equal((await peticion({accion:'crear'},{Authorization:'Bearer admin-qa','X-Firebase-AppCheck':'incorrecta'})).status,403);
    assert.equal((await peticion({accion:'crear'},{Authorization:'Bearer admin-qa',Origin:'https://otro.invalid'})).status,403);
    assert.equal((await peticion(null,{},'GET')).status,405);
    const crear=await peticion({accion:'crear'},{Authorization:'Bearer admin-qa'});
    assert.equal(crear.status,200);assert.equal(crear.headers.get('cache-control'),'no-store');
    const {ticket}=await crear.json();
    assert.equal((await peticion({accion:'solicitar',ticket,email:'uno@example.invalid',body:'arbitrario'})).status,400);
    const envio=await peticion({accion:'solicitar',ticket,email:'uno@example.invalid'});assert.equal(envio.status,200);
    const {solicitudId}=await envio.json();
    const {codigo}=f.correo[0];
    const verificar=await peticion({accion:'verificar',ticket,solicitudId,codigo});assert.equal(verificar.status,200);assert.equal((await verificar.json()).verificado,true);
    assert.equal((await peticion({accion:'verificar',ticket,solicitudId,codigo})).status,400);
    assert.equal((await peticion({accion:'solicitar',ticket,email:'uno@example.invalid'})).status,429);
    assert.equal(f.correo.length,1);
    assert.equal((await peticion({accion:'__proto__'})).status,400);
    assert.equal((await peticion({accion:'solicitar',ticket:'f'.repeat(64),email:'uno@example.invalid'})).status,400);
    assert.equal((await peticion({accion:'solicitar',ticket,email:'a'.repeat(5000)})).status,400);
  }finally{await new Promise(r=>server.close(r));}
});
