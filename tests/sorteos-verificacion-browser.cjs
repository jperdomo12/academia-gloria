/* Navegador nativo + API/core reales locales. Correo, App Check e identidad
 * controlados; sin Gmail real, OAuth real ni endpoints desplegados.
 * NODE_PATH=/ruta/playwright/node_modules CHROMIUM_EXECUTABLE=/ruta/chromium node tests/sorteos-verificacion-browser.cjs */
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
(async()=>{
 const {crearFixture}=await import('./helpers/sorteos-otp-fixture.mjs');
 const {crearHandler}=await import('../servicios/notificaciones/http.mjs');
 const f=crearFixture();let handler;
 const root=path.resolve(__dirname,'..'),ruta='/herramientas/sorteos/prueba-email/';
 const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');if(u.pathname==='/api'){return handler(req,res);}
  let file=path.resolve(root,'.'+u.pathname);try{
   assert.ok(file.startsWith(root+path.sep));if(fs.statSync(file).isDirectory())file=path.join(file,'index.html');
   res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png'})[path.extname(file)]||'application/octet-stream');res.end(fs.readFileSync(file));
  }catch{res.statusCode=404;res.end();}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
 handler=crearHandler({habilitado:true,servicio:f.servicio,origenes:[base],verificarAdmin:async token=>{if(token!=='admin-qa')throw Error('No autorizado en fixture pública');return 'admin-qa';},verificarAppCheck:async t=>t==='qa-app-check'});
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,args:['--no-sandbox']});
 try{
  const context=await browser.newContext(),page=await context.newPage();const errores=[];
  page.on('pageerror',e=>errores.push(e.message));
  page.on('console',m=>{if(m.type()==='error' && !(m.location().url===base+'/api' && /status of (400|429)/.test(m.text())))errores.push(m.text());});
  await context.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:process.env.QA_FONT_DIR ? fs.readFileSync(path.join(process.env.QA_FONT_DIR,'outfit.css')) : ''}));
  if(process.env.QA_FONT_DIR){const css=fs.readFileSync(path.join(process.env.QA_FONT_DIR,'outfit.css'),'utf8');const urls=[...new Set([...css.matchAll(/url\(([^)]+)\)/g)].map(m=>m[1]))];for(let i=0;i<urls.length;i++)await context.route(urls[i],r=>r.fulfill({contentType:'font/ttf',body:fs.readFileSync(path.join(process.env.QA_FONT_DIR,`outfit-${i}.ttf`))}));}
  await page.goto(base+ruta);
  assert.equal(await page.locator('#solicitud').isVisible(),false);assert.match(await page.locator('#estado').innerText(),/no está habilitada/);
  await context.route('**/conexion.js*',r=>r.fulfill({contentType:'text/javascript',body:`export const conexion={endpoint:'${base}/api',obtenerAppCheck:async()=>'qa-app-check',obtenerTokenAdmin:async()=>window.qaAdminPermitido===false?null:'admin-qa'};`}));
  for(const width of [320,390,768,1024,1440]){
   await page.setViewportSize({width,height:900});await page.reload();await page.locator('#solicitud:visible').waitFor();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width);
  }
  await page.locator('#adminPrueba').waitFor({state:'visible'});
  await page.locator('#adminPrueba summary').click();
  await page.locator('#crearAcceso').click();
  await page.getByRole('status').filter({hasText:'Acceso creado'}).waitFor();
  const ticket=await page.locator('#accesoGenerado').inputValue();assert.match(ticket,/^[a-f0-9]{64}$/);
  assert.equal(await page.locator('#accesoGenerado').getAttribute('type'),'password');
  await page.locator('#copiarAcceso').click();
  await page.getByRole('status').filter({hasText:/Acceso copiado|no permitió copiar/}).waitFor();
  await page.locator('#acceso').fill(ticket);await page.locator('#email').fill('uno@example.invalid');await page.getByRole('button',{name:'Enviar código',exact:true}).click();
  await page.locator('#validacion:visible').waitFor();assert.equal(f.correo.length,1);assert.equal(await page.locator(':focus').getAttribute('id'),'codigo');
  const m=f.correo[0],malo=m.codigo==='000000'?'999999':'000000';
  await page.locator('#codigo').fill(malo);await page.getByRole('button',{name:'Verificar mi correo',exact:true}).click();
  await page.getByRole('status').filter({hasText:'El código no es válido'}).waitFor();
  await page.locator('#codigo').fill(m.codigo);await page.getByRole('button',{name:'Verificar mi correo',exact:true}).click();
  await page.getByRole('status').filter({hasText:'Correo verificado'}).waitFor();
  assert.equal(await page.locator('#validacion').isVisible(),false);assert.equal(await page.locator('#codigo').inputValue(),'');assert.equal(await page.locator('#email').inputValue(),'');
  const estados=await page.evaluate(()=>({local:Object.keys(localStorage),sesion:Object.keys(sessionStorage),hash:location.hash}));assert.deepEqual(estados,{local:[],sesion:[],hash:''});
  await page.reload();await page.locator('#solicitud:visible').waitFor();await page.locator('#acceso').fill(ticket);await page.locator('#email').fill('uno@example.invalid');await page.locator('#email').press('Enter');
  await page.getByRole('status').filter({hasText:'Has alcanzado un límite'}).waitFor();assert.equal(f.correo.length,1);
  // Otro participante, independiente y sin usuarios personales en Firebase.
  const otro=(await f.servicio.crearPrueba('admin-qa')).ticket;
  await page.locator('#acceso').fill(otro);await page.locator('#email').fill('dos@example.invalid');await page.locator('#email').press('Enter');await page.locator('#validacion:visible').waitFor();assert.equal(f.correo.length,2);
  await page.locator('#reenviar').click();await page.locator('#solicitud:visible').waitFor();assert.equal(await page.locator('#acceso').inputValue(),otro);
  await page.locator('#email').press('Enter');await page.getByRole('status').filter({hasText:'Has alcanzado un límite'}).waitFor();
  f.avanzar(60000);await page.locator('#email').press('Enter');await page.locator('#validacion:visible').waitFor();assert.equal(f.correo.length,3);
  await page.locator('#codigo').fill(f.correo.at(-1).codigo);await page.locator('#codigo').press('Enter');await page.getByRole('status').filter({hasText:'Correo verificado'}).waitFor();
  if(process.env.QA_IMAGES){fs.mkdirSync(process.env.QA_IMAGES,{recursive:true});for(const width of [390,1440]){await page.setViewportSize({width,height:900});await page.screenshot({path:path.join(process.env.QA_IMAGES,`verificado-${width}.png`),fullPage:true});}}
  assert.deepEqual(errores,[]);await context.close();
  console.log('PASS navegador: cerrado por defecto, 320/390/768/1024/1440, dos participantes, código erróneo/correcto, reenvío limitado, no reutilización, sin almacenamiento ni cuentas. API y núcleo reales; entrega a buzón QA, no Gmail.');
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exit(1);});
