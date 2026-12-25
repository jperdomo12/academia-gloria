/* SPEC 013 v1.2: catálogo y Motor reales; SDK/identidad/voz simulados.
 * Reutiliza el entorno de Semillas, sin datos ni escrituras de producción. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { execFileSync } = require("node:child_process");
const { chromium } = require("playwright");
const { crearEntorno } = require("./helpers/semillas-browser.cjs");
const catalog = require("../mi-universo/creciendo-por-dentro/semillas.json");
const base = process.env.BASE_URL || "http://127.0.0.1:8837";
const dir = "/mi-universo/creciendo-por-dentro/";
const seed = catalog.semillas.find(s => s.id === "se-pedir-la-ayuda-que-necesito");
const source = fs.readFileSync("docs/specifications/SPEC-SEMILLA_013_SE_PEDIR_LA_AYUDA_QUE_NECESITO.md", "utf8");
const before = JSON.parse(execFileSync("git", ["show", "5914449:mi-universo/creciendo-por-dentro/semillas.json"], { encoding: "utf8" }));
const db = p => p.evaluate(() => JSON.parse(localStorage.qaDB));
const widths = [320, 390, 768, 1024, 1440];
async function inspect(p, label, selector) {
  for (const width of widths) {
    await p.setViewportSize({ width, height: 1000 });
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), label + " " + width);
    if (process.env.QA_IMAGES && [390, 1440].includes(width))
      await p.locator(selector).screenshot({path: process.env.QA_IMAGES + "/" + label + "-" + width + ".png"});
  }
}
async function fonts(p) {
  if (!process.env.QA_FONT_ROOT) return;
  const css = [400, 600, 700, 800, 900].map(w =>
    `@font-face{font-family:Outfit;font-style:normal;font-weight:${w};src:url(data:font/ttf;base64,${fs.readFileSync(process.env.QA_FONT_ROOT + "/outfit-" + w + ".ttf").toString("base64")})}`
  ).join("");
  await p.route("https://fonts.googleapis.com/**", r => r.fulfill({body:css,contentType:"text/css"}));
}
async function checkImage(p, selector) {
  await p.locator(selector).scrollIntoViewIfNeeded();
  await p.waitForFunction(sel => {
    const img = document.querySelector(sel);
    return img?.complete && img.naturalWidth === 1536 && img.naturalHeight === 1024;
  }, selector);
}
(async () => {
  assert.equal(catalog.version, "1.13");
  assert.deepEqual(catalog.semillas.slice(0, 12), before.semillas);
  assert.deepEqual(catalog.familias, before.familias);
  assert.equal(catalog.semillas.length, 13);
  assert.equal(seed.plantillaRespuesta, "{fraseAyuda}");
  const sections = [...source.matchAll(/### 3\.[123] ([^\n]+)\n([\s\S]*?)(?=\n### 3\.|\nLos diálogos)/g)];
  assert.equal(sections.length, 3);
  assert.equal(seed.escenarios.length, 3);
  assert.equal(seed.escenarioPredeterminadoId, seed.escenarios[0].id);
  for (const [i, sc] of seed.escenarios.entries()) {
    const [, title, body] = sections[i];
    assert.equal(sc.titulo, title);
    assert.equal(sc.situacion.texto, body.match(/\*\*Situación:\*\* (.+)/)[1]);
    assert.equal(sc.situacion.audioTexto, sc.situacion.texto);
    const rows = [...body.matchAll(/^\| ([1-5]) \| (.+?) \| (.+?) \|$/gm)];
    assert.equal(sc.pasos.length, 5);
    for (const [j, step] of sc.pasos.entries()) {
      assert.equal(step.orden, j + 1);
      assert.equal(step.titulo, rows[j][2]);
      assert.equal(step.otraRespuesta, true);
      assert.equal(step.tipo, "opcion-unica");
      assert.deepEqual(step.opciones.slice(0, 3).map(o => o.texto), rows[j][3].split(" / "));
      assert.equal(step.opciones.some(o => o.texto === "No estoy segura."), j === 0 || j === 2);
      assert.equal(new Set(step.opciones.map(o=>o.id)).size, step.opciones.length);
      assert.ok(step.opciones.every(o => !("recomendada" in o)));
    }
    assert.deepEqual(sc.pasos[3].ejemploDialogo, [...body.matchAll(/^- ((?:Alumna|Profesora): .+)$/gm)].map(m=>m[1]));
  }

  const b = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,args:["--no-sandbox","--disable-dev-shm-usage"]});
  try {
    const e = await crearEntorno(b, "alumno"), p = e.p;
    await fonts(p);
    await p.addInitScript(() => {
      window.qaSpoken = [];
      window.SpeechSynthesisUtterance = class { constructor(t){this.text=t;} };
      Object.defineProperty(window,"speechSynthesis",{value:{cancel(){},speak(u){qaSpoken.push(u.text);u.onend?.();}}});
    });
    const card = p.locator(".seed-card").filter({hasText:seed.titulo});
    await p.goto(base + dir);
    await card.waitFor();
    assert.equal(await p.locator(".seed-card").count(),13);
    assert.equal(await p.locator(".seed-scenarios").count(),7);
    assert.equal(await card.locator(".seed-scenarios").innerText(),"🌱 3 situaciones");
    await checkImage(p, '.seed-card img[src$="' + seed.recursos.imagen + '"]');
    await inspect(p, "tarjeta", '.seed-card:has([data-start-seed="' + seed.id + '"])');
    for (const sc of seed.escenarios) {
      await p.goto(base + dir);
      await p.click('[data-start-seed="' + seed.id + '"]');
      assert.equal(await p.locator("[data-start-scenario]").count(),3);
      await inspect(p,"selector-"+sc.id,"#experienceContent");
      await p.locator('[data-start-scenario="'+sc.id+'"]').focus();
      await p.keyboard.press("Enter");
      assert.equal(await p.locator("#scenarioTitle").innerText(),sc.titulo);
      assert.equal(await p.evaluate(()=>document.activeElement.tagName),"H2");
      await checkImage(p, '#experienceContent img[src$="' + seed.recursos.imagen + '"]');
      await inspect(p,"bienvenida-"+sc.id,"#experienceContent");
      await p.click("#continueSeed");
      assert.equal(await p.locator(".scene__situation-text").innerText(),sc.situacion.texto);
      await checkImage(p, '#experienceContent img[src$="' + seed.recursos.imagen + '"]');
      await inspect(p,"situacion-"+sc.id,"#experienceContent");
      await p.click("#listenSituation");
      assert.equal(await p.evaluate(()=>qaSpoken.at(-1)),sc.situacion.texto);
      await p.click("#continueSituation");
      let captured = {};
      for (const [j,step] of sc.pasos.entries()) {
        assert.equal(await p.locator("#experienceContent h2").innerText(),step.titulo);
        assert.equal(await p.locator("#nextQuestion").isDisabled(),true);
        assert.equal(await p.locator("[data-answer]").count(),step.opciones.length);
        if (j === 3) {
          const model = p.locator(".question-example");
          assert.equal(await model.evaluate(el=>el.open),false);
          await model.locator("summary").focus();
          await p.keyboard.press("Enter");
          assert.equal(await model.evaluate(el=>el.open),true);
          assert.deepEqual(await model.locator("p").allTextContents(),step.ejemploDialogo);
          await inspect(p,"dialogo-"+sc.id,"#experienceContent");
          await model.locator("summary").click();
          assert.equal(await model.evaluate(el=>el.open),false);
        }
        // Selección válida sin exigir que el alumno concrete la dificultad.
        const option = step.opciones[j===0 || j===2 ? 3 : 0];
        await p.click('[data-answer="'+option.id+'"]');
        captured[step.id]=option.id;
        if (j===1) {
          captured[step.id+"__other"]="Puedo preguntar directamente.";
          await p.fill("#otherAnswer",captured[step.id+"__other"]);
        }
        await p.click("#nextQuestion");
      }
      const phrase = sc.pasos[3].opciones[0].texto;
      assert.equal(await p.locator(".composer-summary li").count(),4);
      assert.deepEqual(await p.locator(".composer-summary h3").allTextContents(),sc.pasos.filter(s=>s.id!=="fraseAyuda").map(s=>s.titulo));
      assert.equal(await p.locator(".composer-phrase-title").innerText(),"Mi frase para probar");
      assert.equal(await p.locator("#composedResponse").innerText(),phrase);
      assert.ok(!(await p.locator(".composer-summary").innerText()).includes(phrase));
      // Cambiar la frase de un paso anterior reconstruye la composición sin mezclar respuestas.
      await p.click("#previousComposer");
      await p.click("#previousQuestion");
      captured.fraseAyuda__other="¿Me puedes explicar esta parte <con un ejemplo>?";
      await p.fill("#otherAnswer",captured.fraseAyuda__other);
      await p.click("#nextQuestion");
      await p.click("#nextQuestion");
      assert.equal(await p.locator("#composedResponse").innerText(),captured.fraseAyuda__other);
      assert.equal(await p.locator("#composedResponse con").count(),0);
      assert.equal(await p.locator(".composer-summary li").count(),4);
      await inspect(p,"composicion-"+sc.id,"#experienceContent");
      await p.click("#listenResponse");
      assert.equal(await p.evaluate(()=>qaSpoken.at(-1)),captured.fraseAyuda__other);
      await p.click("#practiceResponse");
      assert.equal(await p.locator(".recording .composer").innerText(),captured.fraseAyuda__other);
      await p.click("#listenBeforeRecording");
      assert.equal(await p.evaluate(()=>qaSpoken.at(-1)),captured.fraseAyuda__other);
      assert.equal(await p.evaluate(()=>window.qaWrites||0),0);
      await p.click("#continueWithoutRecording");
      await p.waitForSelector("#finishSeed");
      await p.locator("#academiaCelebracion").waitFor({state:"detached"});
      const rows = Object.entries(await db(p)).filter(([k,v])=>k.includes("/sesionesSemillas/")&&v.semillaId===seed.id&&v.escenarioId===sc.id);
      assert.equal(rows.length,1);
      const saved=rows[0][1];
      assert.equal(saved.escenarioTitulo,sc.titulo);
      assert.equal(saved.tipoSituacion,"colegio");
      assert.equal(saved.respuestaConstruida,captured.fraseAyuda__other);
      for(const [k,v] of Object.entries(captured)) assert.deepEqual(saved.respuestas[k],v);
      assert.ok(!("resumen" in saved));
      assert.ok(!("ejemploDialogo" in saved));
      assert.equal(saved.audioData,"");
      assert.ok((await p.evaluate(()=>window.qaWritePaths||[])).every(k=>k.startsWith("usuarios/alumno/sesionesSemillas/")));
      await p.click("#repeatSeed");
      assert.equal(await p.locator("#scenarioTitle").innerText(),sc.titulo);
      await p.click("#changeScenario");
      assert.equal(await p.locator("[data-start-scenario]").count(),3);
      await p.goto(base + dir + "?vista=historial");
      await p.waitForSelector(".history-card");
      const history = p.locator(".history-card").filter({hasText:sc.titulo});
      assert.equal(await history.count(),1);
      assert.ok((await history.textContent()).includes(captured.fraseAyuda__other));
      assert.ok((await history.textContent()).includes("No estoy segura."));
      console.log("OK 013: " + sc.titulo);
    }
    await p.goto(base+dir);
    await card.waitFor();
    assert.ok((await card.innerText()).includes("Practicada"));
    assert.deepEqual(e.errors,[]);
    const a=await crearEntorno(b,"gestion");
    await fonts(a.p);
    await a.p.goto(base+dir+"guia-familias-profesionales.html");
    await a.p.waitForSelector(".guide-seed__number");
    assert.equal(await a.p.locator(".guide-seed").count(),13);
    const guide=a.p.locator(".guide-seed").first();
    assert.ok((await guide.innerText()).includes(seed.titulo));
    for(const sc of seed.escenarios) assert.ok((await guide.innerText()).includes(sc.titulo));
    await inspect(a.p,"guia",".guide-seed:first-child");
    assert.deepEqual(a.errors,[]);
    console.log("OK catálogo 1.13, SPEC, 12 anteriores intactas, tres escenarios, diálogo, voz, guardado, Jardín, guía y 5 anchos.");
  } finally { await b.close(); }
})().catch(e=>{console.error(e);process.exit(1)});
