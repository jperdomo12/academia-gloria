import { onRequest } from 'firebase-functions/v2/https';
import { defineBoolean, defineJsonSecret } from 'firebase-functions/params';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getAppCheck } from 'firebase-admin/app-check';
import { getFirestore } from 'firebase-admin/firestore';
import { OAuth2Client } from 'google-auth-library';
import { crearRuntime, OPCIONES } from './runtime.mjs';
const habilitada = defineBoolean('NOTIFICACIONES_PRUEBA_HABILITADA', {default:false});
const secreto = defineJsonSecret('ACADEMIA_NOTIFICACIONES_PRUEBA');
let servicios;
const handler = crearRuntime({
  habilitada:()=>habilitada.value(),obtenerSecreto:()=>secreto.value(),proyectoEntorno:()=>process.env.GCLOUD_PROJECT || process.env.GOOGLE_CLOUD_PROJECT,
  obtenerSDK: projectId => {
    if (!servicios) {
      const nombre='academia-notificaciones';
      const app=getApps().find(a=>a.name===nombre)||initializeApp({projectId},nombre);
      servicios={auth:getAuth(app),appCheck:getAppCheck(app),db:getFirestore(app)};
    }
    return servicios;
  },
  crearOAuth: opciones=>new OAuth2Client({...opciones,transporterOptions:{timeout:10000,retryConfig:{retry:0}}})
});
export const verificarEmailPrueba = onRequest({...OPCIONES,serviceAccount:'academia-notificaciones@academia-gloria.iam.gserviceaccount.com',secrets:[secreto],invoker:'public'},handler);
