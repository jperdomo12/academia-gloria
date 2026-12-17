/* Solo demo-* + loopback. Nunca conecta al proyecto real ni envía email.
 * QA_NODE_MODULES=/ruta/node_modules FIRESTORE_EMULATOR_JAR=/ruta/emulador.jar node tests/sorteos-firestore-emulador.mjs */
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import assert from 'node:assert/strict';
import { crearVerificador } from '../servicios/notificaciones/otp.mjs';
import { crearAlmacenFirestore, verificarAdministrador } from '../servicios/notificaciones/firestore.mjs';
const require=createRequire(import.meta.url),qa=process.env.QA_NODE_MODULES;
if(!qa || !process.env.FIRESTORE_EMULATOR_JAR)throw new Error('Faltan dependencias externas de QA');
const {Firestore}=require(path.join(qa,'@google-cloud/firestore'));
const {initializeTestEnvironment,assertFails}=require(path.join(qa,'@firebase/rules-unit-testing'));
const web=require(path.join(qa,'firebase/firestore'));
const puertoLibre=net.createServer();await new Promise(r=>puertoLibre.listen(0,'127.0.0.1',r));const port=puertoLibre.address().port;await new Promise(r=>puertoLibre.close(r));
const projectId='demo-academia-sorteos',host=`127.0.0.1:${port}`;
const reglas=fs.readFileSync(new URL('../compartido/firebase/FireStore Rules.txt',import.meta.url),'utf8');
let logs='';const java=spawn('java',['-jar',process.env.FIRESTORE_EMULATOR_JAR,'--host','127.0.0.1','--port',String(port),'--project_id',projectId,'--single_project_mode','true','--single_project_mode_error','true']);
java.stdout.on('data',x=>logs+=x);java.stderr.on('data',x=>logs+=x);
let db,env;
try {
  let listo=false;
  for(let i=0;i<100;i++){try{await fetch('http://'+host);listo=true;break;}catch{await new Promise(r=>setTimeout(r,100));}}
  assert.ok(listo,'Emulador no inició: '+logs.slice(-1000));
  process.env.FIRESTORE_EMULATOR_HOST=host;
  const {OAuth2Client}=require(path.join(qa,'google-auth-library'));
  const credencialEmulador=new OAuth2Client();credencialEmulador.setCredentials({access_token:'owner',expiry_date:Date.now()+3600000});
  db=new Firestore({projectId,host,ssl:false,preferRest:true,authClient:credencialEmulador});
  let ahora=1700000000000;const enviados=[];
  const s=crearVerificador({almacen:crearAlmacenFirestore(db),secreto:Buffer.alloc(32,42),emailsPermitidos:['uno@example.invalid','dos@example.invalid'],reloj:()=>ahora,enviar:async x=>{enviados.push(x);return {enviado:true};}});
  const a=(await s.crearPrueba('administrador')).ticket,b=(await s.crearPrueba('administrador')).ticket;
  const envios=await Promise.allSettled(Array.from({length:12},(_,i)=>s.solicitar(i%2?a:b,i%2?'uno@example.invalid':'dos@example.invalid')));
  assert.equal(envios.filter(x=>x.status==='fulfilled').length,2);assert.equal(enviados.length,2);
  const m=enviados.find(x=>x.email==='uno@example.invalid');
  const v=await Promise.allSettled(Array.from({length:10},()=>s.verificar(a,m.solicitudId,m.codigo)));
  assert.equal(v.filter(x=>x.status==='fulfilled').length,1);
  const otro=enviados.find(x=>x.email==='dos@example.invalid');
  const malo=otro.codigo==='000000'?'999999':'000000';
  await Promise.allSettled(Array.from({length:10},()=>s.verificar(b,otro.solicitudId,malo)));
  const documentos=await db.collection('sorteosVerificacionPrueba').get();
  assert.equal(documentos.docs.filter(x=>x.data().estado==='verificado').length,1);
  const bloqueado=documentos.docs.find(x=>x.data().estado==='bloqueado').data();assert.equal(bloqueado.intentos,3);assert.ok(!bloqueado.huella);
  assert.ok(documentos.docs.every(x=>!('codigo' in x.data())));
  // Roles del repositorio, no una bandera en el cliente.
  await db.doc('usuarioRoles/admin').set({activo:true,roleId:'administracion'});
  await db.doc('roles/administracion').set({activo:true,nivelAcceso:'administracion'});
  assert.equal(await verificarAdministrador({verifyIdToken:async()=>({uid:'admin'})},db,'token-simulado'),'admin');
  env=await initializeTestEnvironment({projectId,firestore:{host:'127.0.0.1',port,rules:reglas}});
  const nombre=documentos.docs.find(x=>x.data().tipo).id;
  for(const cliente of [env.unauthenticatedContext(),env.authenticatedContext('invitado'),env.authenticatedContext('admin')]) {
    const clienteDB=cliente.firestore();
    await assertFails(web.getDoc(web.doc(clienteDB,'sorteosVerificacionPrueba',nombre)));
    await assertFails(web.setDoc(web.doc(clienteDB,'sorteosVerificacionPrueba','ataque'),{estado:'verificado'}));
  }
  console.log('PASS Firestore real emulado: concurrencia 12 solicitudes/2 accesos, 10 validaciones/uso único, 3 errores atómicos, roles canónicos; 6 rechazos de Rules privadas. Sin escritura ni conexión a producción.');
} finally {
  if(env)await env.cleanup();if(db)await db.terminate();java.kill('SIGTERM');
}
