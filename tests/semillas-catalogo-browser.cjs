/* Navegación al catálogo de Semillas; navegador real, identidad/SDK controlados. */
const assert=require("node:assert/strict");
const fs=require("node:fs");
const { chromium }=require("playwright");
const { crearEntorno }=require("./helpers/semillas-browser.cjs");
const catalog=require("../mi-universo/creciendo-por-dentro/semillas.json");
const base=process.env.BASE_URL||"http://127.0.0.1:8837";
const dir="/mi-universo/creciendo-por-dentro/";
const seed=catalog.semillas.find(x=>x.id==="yo-si-puedo");
const other=catalog.semillas.find(x=>x.id==="se-pedir-la-ayuda-que-necesito");
const ids=catalog.semillas.filter(s=>s.activo!==false).map(s=>s.id);
const mission=(allowed,scenario)=>({
 titulo:"Misión de Semillas",tipo:"actividad_modulo",modulo:"creciendo-por-dentro",estado:"pendiente",visibleParaAlumno:true,alumnoId:"alumno",
 criterioCumplimiento:{tipo:"cantidad",evidenciaTipo:"semilla_completada",cantidadObjetivo:allowed.length,filtros:{semillasIds:allowed,...(scenario?{escenarioId:scenario}:{})}},
 progreso:{cantidadActual:0,cantidadObjetivo:allowed.length,evidenciaIds:[]}
});
async function ready(p){await p.locator("#startRecommended:enabled").waitFor();}
async function choose(p,expected){
 await ready(p);
 await p.locator("#startRecommended").focus();
 await p.keyboard.press("Enter");
 assert.ok(await p.locator("#catalogPanel").isVisible());
 assert.ok(await p.locator("#experiencePanel").isHidden());
 assert.ok(await p.locator("#historyPanel").isHidden());
 assert.equal(await p.evaluate(()=>document.activeElement.id),"catalogTitle");
 assert.equal(await p.locator(".filter.active").getAttribute("data-family"),"todas");
 const actual=await p.locator("[data-start-seed]").evaluateAll(a=>a.map(x=>x.dataset.startSeed));
 assert.deepEqual(actual.sort(),expected.slice().sort());
 await p.waitForFunction(()=>{const r=document.querySelector("#catalogTitle").getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight});
 assert.equal(await p.evaluate(()=>window.qaWrites||0),0);
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,args:["--no-sandbox","--disable-dev-shm-usage"]});
 try{
  const {p,errors}=await crearEntorno(b,"alumno");
  if(process.env.QA_FONT_ROOT){
   const css=[400,600,700,800,900].map(w=>"@font-face{font-family:Outfit; font-weight:"+w+";src:url(data:font/ttf;base64,"+fs.readFileSync(process.env.QA_FONT_ROOT+"/outfit-"+w+".ttf").toString("base64")+")}").join("");
   await p.route("https://fonts.googleapis.com/**",r=>r.fulfill({body:css,contentType:"text/css"}));
  }
  await p.emulateMedia({reducedMotion:"reduce"});
  await p.goto(base+dir);
  await ready(p);
  assert.equal(await p.locator("#startRecommended").textContent(),"🌱 Elegir una Semilla");
  const original=await p.evaluate(()=>localStorage.qaDB);
  for(const width of [320,390,768,1024,1440]){
   await p.setViewportSize({width,height:900});
   await p.locator('[data-family="emociones"]').click();
   assert.ok(await p.locator("[data-start-seed]").count()<ids.length);
   await choose(p,ids);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"overflow "+width);
   if(process.env.QA_IMAGES&&[390,1440].includes(width)){
    await p.evaluate(()=>document.fonts.ready);
    await p.screenshot({path:process.env.QA_IMAGES+"/catalogo-"+width+".png"});
   }
  }
  await p.locator("#showHistory").click();
  await p.locator("#historyPanel").waitFor();
  await choose(p,ids);
  await p.locator('[data-start-seed="'+seed.id+'"]').click();
  await p.locator(".scenario-picker").waitFor();
  await choose(p,ids);
  assert.equal(await p.evaluate(()=>localStorage.qaDB),original);
  // Solo la Misión determina qué Semillas/situación se pueden practicar.
  const fixed=seed.escenarios[1];
  await p.evaluate((data)=>{
   const rows=JSON.parse(localStorage.qaDB);
   for(const [id,m] of Object.entries(data))rows["usuarios/alumno/tareas/"+id]=m;
   localStorage.qaDB=JSON.stringify(rows);
  },{multiple:mission([seed.id,other.id]),unica:mission([seed.id]),fijada:mission([seed.id],fixed.id)});
  const missionDB=await p.evaluate(()=>localStorage.qaDB);
  await p.goto(base+dir+"?misionId=multiple");
  await choose(p,[seed.id,other.id]);
  assert.match(await p.locator("#missionTitle").textContent(),/Misión de Semillas/);
  await p.goto(base+dir+"?misionId=unica");
  await p.locator(".scenario-picker").waitFor();
  assert.equal(await p.locator("[data-start-scenario]").count(),3);
  await choose(p,[seed.id]);
  await p.locator('[data-start-seed="'+seed.id+'"]').click();
  await p.locator(".scenario-picker").waitFor();
  await p.goto(base+dir+"?misionId=fijada");
  await p.locator("#continueSeed").waitFor();
  assert.equal(await p.locator("#scenarioTitle").textContent(),fixed.titulo);
  assert.ok(await p.locator("#changeScenario").isHidden());
  await choose(p,[seed.id]);
  await p.locator('[data-start-seed="'+seed.id+'"]').click();
  await p.locator("#continueSeed").waitFor();
  assert.equal(await p.locator("#scenarioTitle").textContent(),fixed.titulo);
  assert.ok(await p.locator("#changeScenario").isHidden());
  assert.equal(await p.evaluate(()=>localStorage.qaDB),missionDB);
  assert.equal(await p.evaluate(()=>window.qaWrites||0),0);
  assert.deepEqual(errors,[]);
  const pro=await crearEntorno(b,"consulta");
  await pro.p.goto(base+dir);
  await pro.p.locator("#historyPanel").waitFor();
  assert.ok(await pro.p.locator("#startRecommended").isHidden());
  console.log("OK: elección explícita, catálogo y foco/scroll en cinco anchos, filtros, regreso desde Jardín/experiencia, Misiones múltiples/única/fijada, consulta sin escritura.");
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1;});
