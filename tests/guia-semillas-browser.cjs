/* Guía de adultos: navegador real y SDK/identidades controlados. */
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
  const pro=await crearEntorno(b,"consulta");
  await pro.p.goto(base+path);await pro.p.locator("#guideMain").waitFor();
  assert.equal(await pro.p.evaluate(()=>window.qaWrites||0),0);
  const kid=await crearEntorno(b,"alumno");
  await kid.p.goto(base+path);await kid.p.waitForURL("**/creciendo-por-dentro/index.html");
  assert.equal(await kid.p.locator("#guideMain").count(),0);
  console.log("Guía: 13 fichas, 5 recorridos, 13 referencias válidas, 5 anchos, teclado, acceso adulto y alumno, cero escrituras.");
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1;});
