import { configuracionPublica } from './configuracion-publica.js?v=2';
import { validarConfiguracionPublica } from './conexion-config.js?v=2';
const config=validarConfiguracionPublica(configuracionPublica);
let carga;
async function cargar() {
  if (!carga) carga=(async()=>{
    const [{app,auth},sdk]=await Promise.all([
      import('../../../compartido/firebase/firebase-config.js'),
      import('https://www.gstatic.com/firebasejs/12.16.0/firebase-app-check.js')
    ]);
    const appCheck=sdk.initializeAppCheck(app,{provider:new sdk.ReCaptchaV3Provider(config.siteKey),isTokenAutoRefreshEnabled:true});
    return {auth,appCheck,sdk};
  })().catch(error=>{carga=null;throw error;});
  return carga;
}
export const conexion=Object.freeze(config ? {
  endpoint:config.endpoint,
  obtenerAppCheck:async()=>{
    const {appCheck,sdk}=await cargar();
    return (await sdk.getLimitedUseToken(appCheck)).token;
  },
  obtenerTokenAdmin:async()=>{
    const {auth}=await cargar();
    await auth.authStateReady();
    if (!auth.currentUser) return null;
    const {ContextoUsuario}=await import('../../../compartido/js/contexto-usuario.js');
    const roles=await ContextoUsuario.obtenerRoles();
    if (!roles.some(r=>r.nivelAcceso==='administracion')) return null;
    return auth.currentUser.getIdToken();
  }
} : {endpoint:null,obtenerAppCheck:null});
