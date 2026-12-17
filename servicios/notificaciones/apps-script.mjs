/* Canal servidor -> API oficial de Apps Script. Nunca una Web App pública doPost.
 * oauth debe ser OAuth2Client de google-auth-library, configurado privadamente con
 * autorización de la cuenta técnica. No se implementa OAuth ni JWT artesanalmente. */
export function crearTransporteAppsScript({ deploymentId, oauth, fetchImpl = fetch }) {
  if (!/^[A-Za-z0-9_-]+$/.test(deploymentId || '') || typeof oauth?.getAccessToken !== 'function') throw new Error('Falta configuración OAuth privada');
  return async ({email,codigo,solicitudId}) => {
    const acceso = await oauth.getAccessToken();
    if (typeof acceso?.token !== 'string' || !acceso.token) throw new Error('TRANSPORTE_NO_DISPONIBLE');
    const respuesta = await fetchImpl(`https://script.googleapis.com/v1/scripts/${deploymentId}:run`, {
      method:'POST', redirect:'error', signal:AbortSignal.timeout(20000),
      headers:{'Content-Type':'application/json', Authorization:`Bearer ${acceso.token}`},
      body:JSON.stringify({function:'enviarCodigoPruebaAcademia', parameters:[{email,codigo,solicitudId}], devMode:false})
    });
    if (!respuesta.ok) throw new Error('TRANSPORTE_NO_DISPONIBLE');
    const datos = await respuesta.json();
    if (datos.error || datos.response?.result?.enviado !== true) throw new Error('TRANSPORTE_NO_DISPONIBLE');
    return {enviado:true};
  };
}
