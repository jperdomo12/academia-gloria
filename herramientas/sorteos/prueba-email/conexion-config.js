export function validarConfiguracionPublica(config) {
  if (!config || typeof config.siteKey !== 'string' || !/^[A-Za-z0-9_-]{20,200}$/.test(config.siteKey)) return null;
  try {
    const u=new URL(config.endpoint);
    if (u.protocol!=='https:' || !/^[a-z0-9-]+-academia-gloria\.cloudfunctions\.net$/.test(u.hostname) || u.pathname!=='/verificarEmailPrueba' || u.username || u.password || u.port || u.search || u.hash) return null;
    return Object.freeze({endpoint:u.href,siteKey:config.siteKey});
  } catch {return null;}
}
