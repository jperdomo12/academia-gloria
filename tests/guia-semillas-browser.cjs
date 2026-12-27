/* Guía del módulo: navegador real y SDK/identidades controlados. */
const assert=require("node:assert/strict");
const fs=require("node:fs");
const { chromium }=require("playwright");
const {crearEntorno}=require("./helpers/semillas-browser.cjs");
const catalog=require("../mi-universo/creciendo-por-dentro/semillas.json");
const base=process.env.BASE_URL||"http://127.0.0.1:8837";
const path="/mi-universo/creciendo-por-dentro/guia-familias-profesionales.html";
const widths=[320,390,768,1024,1440];
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,args:["--no-sandbox","--disable-dev-shm-usage"]});
 try {
  const {p,errors}=await crearEntorno(b,"gestion");
  if(process.env.QA_FONT_ROOT){
   const css=[400,600,700,800,900].map(w=>"@font-face{font-family:Outfit; font-weight:"+w+";src:url(data:font/ttf;base64,"+fs.readFileSync(process.env.QA_FONT_ROOT+"/outfit-"+w+".ttf").toString("base64")+")}").join("");
   await p.route("https://fonts.googleapis.com/**",r=>r.fulfill({body:css,contentType:"text/css"}));
  }
  await p.goto(base+path);
  await p.locator("#guideMain").waitFor();
  assert.equal(await p.locator("h1").textContent(),"Guía del módulo Creciendo por Dentro");
  const before=await p.evaluate(()=>localStorage.qaDB);
  const titles=await p.locator(".guide-seed__title").allTextContents();
  assert.deepEqual(titles.slice().sort(),catalog.semillas.filter(s=>s.activo).map(s=>s.titulo).sort());
  assert.equal(await p.locator(".guide-nav a").count(),3);
  assert.equal(await p.locator(".guide-route").count(),5);
  assert.equal(await p.locator(".guide-seed__body h3").filter({hasText:"Cuándo utilizarla y cómo acompañar"}).count(),13);
  const refs=await p.locator(".guide-routes a[href^='#semilla-']").evaluateAll(a=>a.map(x=>[x.getAttribute("href"),x.textContent]));
  assert.equal(new Set(refs.map(x=>x[0])).size,13);
  for(const [href,label] of refs){
   assert.equal(await p.locator(href).count(),1);
   assert.ok(label.includes(await p.locator(href+" .guide-seed__title").textContent()),href);
  }
  for(const width of widths){
   await p.setViewportSize({width,height:1000});
   await p.evaluate(()=>document.fonts.ready);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"overflow "+width);
   if(process.env.QA_IMAGES&&[390,1440].includes(width)){
    await p.locator(".guide-hero").screenshot({path:process.env.QA_IMAGES+"/hero-"+width+".png"});
    await p.locator(".guide-nav").screenshot({path:process.env.QA_IMAGES+"/nav-"+width+".png"});
    await p.locator(".guide-route").first().screenshot({path:process.env.QA_IMAGES+"/ruta-"+width+".png"});
    await p.locator(".guide-subsection").last().screenshot({path:process.env.QA_IMAGES+"/misiones-"+width+".png"});
   }
  }
  await p.locator(".guide-nav a[href='#recorridos']").focus();
  await p.keyboard.press("Enter");
  await p.waitForURL("**#recorridos");
  const link=p.locator(".guide-route").first().locator("a[href='#semilla-003']");
  await link.focus();
  await p.keyboard.press("Enter");
  await p.waitForURL("**#semilla-003");
  assert.ok(await p.locator("#semilla-003").evaluate(x=>x.open));
  assert.equal(await p.evaluate(()=>document.activeElement.parentElement.id),"semilla-003");
  await p.goto(base+path+"#semilla-011");
  await p.locator("#guideMain").waitFor();
  assert.ok(await p.locator("#semilla-011").evaluate(x=>x.open));
  await p.locator("#toggleAllSeeds").click();
  assert.equal(await p.locator(".guide-seed[open]").count(),13);
  await p.locator("#toggleAllSeeds").click();
  assert.equal(await p.locator(".guide-seed[open]").count(),0);
  assert.equal(await p.evaluate(()=>localStorage.qaDB),before);
  assert.equal(await p.evaluate(()=>window.qaWrites||0),0);
  assert.deepEqual(errors,[]);
  for(const role of ["gestion","consulta","alumno"]){
   const {p:actor,errors:errs}=await crearEntorno(b,role);
   await actor.goto(base+"/mi-universo/creciendo-por-dentro/");
   const entry=actor.locator("#moduleGuideLink");
   await entry.waitFor();
   assert.equal(await entry.textContent(),"🌿 Guía del módulo Creciendo por Dentro");
   if(role==="alumno"){
    await actor.setViewportSize({width:320,height:900});
    assert.ok(await actor.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    if(process.env.QA_IMAGES)await actor.locator(".hero").screenshot({path:process.env.QA_IMAGES+"/catalogo-alumno-320.png"});
   }
   const dbBefore=await actor.evaluate(()=>localStorage.qaDB);
   await entry.click();
   await actor.locator("#guideMain").waitFor();
   assert.equal(await actor.locator(".guide-seed").count(),13);
   assert.equal(await actor.locator(".guide-route").count(),5);
   assert.equal(await actor.locator("a[href*='mis-tareas']").count(),0);
   assert.equal(await actor.evaluate(()=>localStorage.qaDB),dbBefore);
   assert.equal(await actor.evaluate(()=>window.qaWrites||0),0);
   assert.deepEqual(errs,[]);
   if(role==="alumno"){
    await actor.goto(base+path+"#semilla-013");
    await actor.locator("#guideMain").waitFor();
    assert.ok(await actor.locator("#semilla-013").evaluate(x=>x.open));
    assert.equal(await actor.evaluate(()=>window.qaWrites||0),0);
   }
  }
  const inactive=await crearEntorno(b,"alumno");
  await inactive.p.goto(base+path);
  await inactive.p.locator("#guideMain").waitFor();
  await inactive.p.evaluate(()=>{const rows=JSON.parse(localStorage.qaDB);rows["usuarios/alumno"].activo=false;localStorage.qaDB=JSON.stringify(rows);});
  await inactive.p.goto(base+path);
  await inactive.p.waitForURL("**/creciendo-por-dentro/index.html");
  assert.equal(await inactive.p.locator("#guideMain").count(),0);
  assert.ok(await inactive.p.locator("#moduleGuideLink").isHidden());
  const anonymous=await crearEntorno(b,"alumno");
  await anonymous.p.route("**/compartido/firebase/firebase-config.js",r=>r.fulfill({body:"export const db={};export const auth={authStateReady:async()=>{},currentUser:null};",contentType:"text/javascript"}));
  await anonymous.p.route("**/academia-gloria/login.html",r=>r.fulfill({body:"Login",contentType:"text/html"}));
  await anonymous.p.goto(base+path);
  await anonymous.p.waitForURL("**/academia-gloria/login.html");
  assert.equal(await anonymous.p.locator("#guideMain").count(),0);
  console.log("Guía: 13 fichas, 5 recorridos, 13 referencias, 5 anchos, teclado, acceso gestión/consulta/alumno desde el módulo y URL directa, usuario inactivo y anónimo rechazados, cero escrituras.");
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1;});
