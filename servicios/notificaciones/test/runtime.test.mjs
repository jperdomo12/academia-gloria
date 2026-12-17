import test from 'node:test';
import assert from 'node:assert/strict';
import { crearRuntime, APP_ID, ORIGEN, PROYECTO } from '../runtime.mjs';
import { validarConfiguracionPublica } from '../../../herramientas/sorteos/prueba-email/conexion-config.js';

function entorno({enabled=true,project=PROYECTO,claims={appId:APP_ID,alreadyConsumed:false},secret=true}={}){
 const registros=new Map([['usuarioRoles/admin',{activo:true,roleId:'r'}],['roles/r',{activo:true,nivelAcceso:'administracion'}]]),correos=[],eventos=[];let cola=Promise.resolve();
 const ref=p=>({path:p,get:async()=>({exists:registros.has(p),data:()=>registros.get(p)})});
 const db={collection:c=>({doc:id=>ref(c+'/'+id)}),runTransaction:fn=>{
  const p=cola.then(async()=>{const copia=structuredClone(registros);const r=await fn({get:async r=>({exists:copia.has(r.path),data:()=>copia.get(r.path)}),set:(r,d)=>copia.set(r.path,structuredClone(d))});registros.clear();for(const [k,v]of copia)registros.set(k,v);return r;});cola=p.catch(()=>{});return p;
 }};
 const auth={verifyIdToken:async(token,revocar)=>{eventos.push(['auth',token,revocar]);if(token!=='admin-qa')throw Error('error privado');return {uid:'admin'};}};
 const appCheck={verifyToken:async(t,o)=>{eventos.push(['appcheck',t,o]);if(t!=='appcheck-qa')throw Error('fallo privado');return claims;}};
 const handler=crearRuntime({habilitada:()=>enabled,proyectoEntorno:()=>project,obtenerSDK:()=>{eventos.push(['sdk']);return {db,auth,appCheck};},
  obtenerSecreto:()=>{eventos.push(['secreto']);return secret?{hmacBase64:Buffer.alloc(32,13).toString('base64'),emailsPermitidos:['uno@example.invalid'],clientId:'client-qa',clientSecret:'privado-qa',refreshToken:'refresh-qa',deploymentId:'deployment-qa'}:{};},
  crearOAuth:()=>({setCredentials:d=>eventos.push(['oauth',d])}),crearTransporte:()=>async m=>{correos.push(m);return {enviado:true};}
 });
 async function pedir(datos,{token='appcheck-qa',admin=null,origin=ORIGEN,raw=true,body=JSON.stringify(datos),tipo='application/json'}={}){
  const req={method:'POST',headers:{origin,'content-type':tipo,'x-firebase-appcheck':token,...(admin?{authorization:'Bearer '+admin}:{})},
    ...(raw?{rawBody:Buffer.from(body),body:{accion:'IGNORAR_OBJETO_PARSEADO'}}:{}),async *[Symbol.asyncIterator](){if(raw)throw Error('stream ya consumido');yield Buffer.from(body);}};
  const res={headers:{},setHeader(k,v){this.headers[k]=v;},end(v){this.valor=JSON.parse(v);}};
  await handler(req,res);return res;
 }
 return {pedir,registros,correos,eventos};
}

test('apagado/proyecto incorrecto/origen ajeno no carga secretos ni SDK',async()=>{
 for(const opciones of [{enabled:false},{project:'otro-proyecto'}]){const e=entorno(opciones),r=await e.pedir({accion:'crear'});assert.equal(r.statusCode,503);assert.deepEqual(e.eventos,[]);}
 const e=entorno();assert.equal((await e.pedir({accion:'crear'},{origin:'https://otro.invalid'})).statusCode,403);assert.deepEqual(e.eventos,[]);
});
test('App Check exige app exacta, consumo nuevo y firma; no basta con token presente',async()=>{
 for(const claims of [{appId:'otra',alreadyConsumed:false},{appId:APP_ID,alreadyConsumed:true},{appId:APP_ID}]){const e=entorno({claims});assert.equal((await e.pedir({accion:'crear'},{admin:'admin-qa'})).statusCode,403);assert.ok(!e.eventos.some(x=>x[0]==='secreto'));}
 const e=entorno();assert.equal((await e.pedir({accion:'crear'},{token:'invalido',admin:'admin-qa'})).statusCode,403);
 assert.deepEqual(e.eventos.find(x=>x[0]==='appcheck')[2],{consume:true});
});
test('Functions rawBody ya parseado se usa sin leer stream ni confiar en req.body',async()=>{
 const e=entorno();const r=await e.pedir({accion:'crear'},{admin:'admin-qa'});assert.equal(r.statusCode,200);assert.match(r.valor.ticket,/^[a-f0-9]{64}$/);
 assert.equal((await e.pedir({accion:'crear'},{admin:'invalido'})).statusCode,403);
 assert.equal((await e.pedir({accion:'crear'},{admin:'admin-qa',body:'{'})).statusCode,400);
 assert.equal((await e.pedir({accion:'crear'},{admin:'admin-qa',tipo:'application/jsonp'})).statusCode,400);
 assert.equal((await e.pedir({accion:'crear'},{admin:'admin-qa',body:' '.repeat(4097)})).statusCode,400);
 assert.deepEqual(e.eventos.find(x=>x[0]==='auth'),['auth','admin-qa',true]);
});
test('flujo completo con adaptador runtime: acceso privado, correo controlado y uso único',async()=>{
 const e=entorno();const a=await e.pedir({accion:'crear'},{admin:'admin-qa'});const ticket=a.valor.ticket;
 const r=await e.pedir({accion:'solicitar',ticket,email:'uno@example.invalid'});assert.equal(r.statusCode,200);
 const v=await e.pedir({accion:'verificar',ticket,solicitudId:r.valor.solicitudId,codigo:e.correos[0].codigo});assert.equal(v.valor.verificado,true);
 assert.equal((await e.pedir({accion:'verificar',ticket,solicitudId:r.valor.solicitudId,codigo:e.correos[0].codigo})).statusCode,400);
 assert.equal(e.correos.length,1);assert.equal(e.eventos.filter(x=>x[0]==='secreto').length,1);
 assert.ok(!JSON.stringify(v.valor).includes('privado-qa'));
});
test('configuración privada incompleta falla cerrada; no crea acceso ni correo',async()=>{
 const e=entorno({secret:false});const r=await e.pedir({accion:'crear'},{admin:'admin-qa'});assert.equal(r.statusCode,400);assert.equal(r.valor.error,'NO_DISPONIBLE');assert.equal(e.correos.length,0);
});
test('configuración pública admite solo endpoint canónico de esta función y site key',()=>{
 const ok={endpoint:'https://europe-west1-academia-gloria.cloudfunctions.net/verificarEmailPrueba',siteKey:'a'.repeat(30)};
 assert.equal(validarConfiguracionPublica(ok).endpoint,ok.endpoint);
 for(const endpoint of ['https://otro.invalid/api','http://europe-west1-academia-gloria.cloudfunctions.net/verificarEmailPrueba',ok.endpoint+'?token=x',ok.endpoint+'#x',ok.endpoint+'/otra','https://europe-west1-otro.cloudfunctions.net/verificarEmailPrueba'])assert.equal(validarConfiguracionPublica({...ok,endpoint}),null);
 assert.equal(validarConfiguracionPublica({endpoint:ok.endpoint,siteKey:null}),null);
});
