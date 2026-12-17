import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {spawnSync} from 'node:child_process';
import { verificarEmailPrueba } from '../firebase.mjs';

test('entry point del SDK real: 2ª gen, identidad dedicada, secreto enlazado y escala limitada',()=>{
 const e=verificarEmailPrueba.__endpoint;
 assert.equal(e.platform,'gcfv2');assert.equal(e.minInstances,0);assert.equal(e.maxInstances,1);assert.equal(e.concurrency,4);assert.equal(e.availableMemoryMb,256);assert.equal(e.timeoutSeconds,60);
 assert.deepEqual(e.region,['europe-west1']);assert.equal(e.serviceAccountEmail,'academia-notificaciones@academia-gloria.iam.gserviceaccount.com');
 assert.deepEqual(e.secretEnvironmentVariables.map(x=>x.key),['ACADEMIA_NOTIFICACIONES_PRUEBA']);
});
test('función exportada por SDK real responde cerrada sin secretos, ADC ni backend',async()=>{
 const previo=process.env.NOTIFICACIONES_PRUEBA_HABILITADA;process.env.NOTIFICACIONES_PRUEBA_HABILITADA='false';
 const server=http.createServer((q,s)=>verificarEmailPrueba(q,s));await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{const r=await fetch('http://127.0.0.1:'+server.address().port,{method:'POST',body:'{}'});assert.equal(r.status,503);assert.deepEqual(await r.json(),{error:'PRUEBA_DESHABILITADA'});}
 finally{await new Promise(r=>server.close(r));if(previo===undefined)delete process.env.NOTIFICACIONES_PRUEBA_HABILITADA;else process.env.NOTIFICACIONES_PRUEBA_HABILITADA=previo;}
});
test('predeploy solo acepta el proyecto de Academia existente',()=>{
 const file=new URL('../verificar-proyecto.mjs',import.meta.url);
 assert.equal(spawnSync(process.execPath,[file.pathname],{env:{...process.env,GCLOUD_PROJECT:'academia-gloria'}}).status,0);
 assert.equal(spawnSync(process.execPath,[file.pathname],{env:{...process.env,GCLOUD_PROJECT:'otro'}}).status,1);
});
