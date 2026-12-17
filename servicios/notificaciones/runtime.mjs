import { crearHandler } from './http.mjs';
import { crearVerificador, ErrorVerificacion } from './otp.mjs';
import { crearAlmacenFirestore, verificarAdministrador } from './firestore.mjs';
import { crearTransporteAppsScript } from './apps-script.mjs';
export const PROYECTO = 'academia-gloria';
export const APP_ID = '1:975244787235:web:ada8bf0c1f0d53b4b77b96';
export const ORIGEN = 'https://jperdomo12.github.io';
export const OPCIONES = Object.freeze({region:'europe-west1',memory:'256MiB',cpu:1,minInstances:0,maxInstances:1,concurrency:4,timeoutSeconds:60,cors:false});

// Proveedores oficiales inyectados para probar sin credenciales ni red de producción.
export function crearRuntime({ habilitada, obtenerSecreto, obtenerSDK, crearOAuth, proyectoEntorno, crearTransporte = crearTransporteAppsScript }) {
  let servicio;
  const sdk = () => obtenerSDK(PROYECTO);
  const obtenerServicio = () => {
    if (servicio) return servicio;
    const config = obtenerSecreto();
    if (!config || typeof config !== 'object' || Array.isArray(config) || !/^[A-Za-z0-9+/]{43}=$/.test(config.hmacBase64 || '')) throw new Error('CONFIGURACION_PRIVADA_INCOMPLETA');
    const clave = Buffer.from(config.hmacBase64, 'base64');
    if (clave.length !== 32 || !Array.isArray(config.emailsPermitidos) || config.emailsPermitidos.length < 1 || config.emailsPermitidos.length > 5 ||
        !['clientId','clientSecret','refreshToken','deploymentId'].every(k=>typeof config[k]==='string' && config[k].length>0)) throw new Error('CONFIGURACION_PRIVADA_INCOMPLETA');
    const oauth = crearOAuth({clientId:config.clientId,clientSecret:config.clientSecret});
    oauth.setCredentials({refresh_token:config.refreshToken});
    servicio=crearVerificador({almacen:crearAlmacenFirestore(sdk().db),secreto:clave,emailsPermitidos:config.emailsPermitidos,
      enviar:crearTransporte({deploymentId:config.deploymentId,oauth})});
    return servicio;
  };
  const invitado = {
    crearPrueba: (...args) => obtenerServicio().crearPrueba(...args),
    solicitar: (...args) => obtenerServicio().solicitar(...args),
    verificar: (...args) => obtenerServicio().verificar(...args)
  };
  const handler=crearHandler({
    habilitado:true, origenes:[ORIGEN],servicio:invitado,
    verificarAppCheck: async token => {
      if (!token || token.length>8192) return false;
      try {
        const claims=await sdk().appCheck.verifyToken(token,{consume:true});
        return claims.appId===APP_ID && claims.alreadyConsumed===false;
      } catch {return false;}
    },
    verificarAdmin: async token => {try{return await verificarAdministrador(sdk().auth,sdk().db,token);}catch{throw new ErrorVerificacion('NO_AUTORIZADO');}}
  });
  return async (req,res) => {
    // También falla cerrado si se intenta ejecutar contra un proyecto distinto.
    if (habilitada() !== true || proyectoEntorno() !== PROYECTO) return crearHandler({})(req,res);
    return handler(req,res);
  };
}
