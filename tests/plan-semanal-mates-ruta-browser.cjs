/* Navegador nativo sobre HTML/CSS/JS de la rama. Cabecera en su modo Vista previa;
 * timeout sin identidad y Web Speech controlados solo en QA. No autentica alumnos,
 * no valida Rules ni escucha física. Dependencia Playwright externa al producto.
 * NODE_PATH=/ruta/node_modules CHROMIUM_EXECUTABLE=/ruta/chromium node tests/plan-semanal-mates-ruta-browser.cjs
 * QA_FONT_DIR opcional: outfit.css y outfit-N.ttf del proveedor oficial, solo para QA.
 * QA_IMAGES opcional: carpeta de capturas, fuera del repositorio.
 */
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const root = path.resolve(__dirname, '..');
const ruta = '/cursos/6to/plan-semanal/matematicas-2026-12-10/';
const tipos = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.png':'image/png', '.json':'application/json'};
const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname.replace(/^\/academia-gloria(?=\/)/, '');
  let archivo = path.resolve(root, '.' + decodeURIComponent(pathname));
  try {
    assert.ok(archivo.startsWith(root + path.sep));
    if (fs.statSync(archivo).isDirectory()) archivo = path.join(archivo, 'index.html');
    res.setHeader('Content-Type', tipos[path.extname(archivo)] || 'application/octet-stream');
    res.end(fs.readFileSync(archivo));
  } catch { res.statusCode = 404; res.end('No encontrado'); }
});

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE, args:['--no-sandbox','--disable-dev-shm-usage']});
  try {
    for (const prefijo of ['', '/academia-gloria']) {
      const context = await browser.newContext({viewport:{width:1440,height:1000}});
      await context.route('**/timeout-sesion.js', r => r.fulfill({contentType:'text/javascript', body:'export async function activarTimeoutSesion(){}'}));
      await context.route('https://fonts.googleapis.com/**', r => r.fulfill({contentType:'text/css',body:process.env.QA_FONT_DIR ? fs.readFileSync(path.join(process.env.QA_FONT_DIR,'outfit.css')) : ''}));
      if (process.env.QA_FONT_DIR) {
        const css = fs.readFileSync(path.join(process.env.QA_FONT_DIR,'outfit.css'),'utf8');
        const urls = [...new Set([...css.matchAll(/url\(([^)]+)\)/g)].map(m=>m[1]))];
        for (let i=0;i<urls.length;i++) await context.route(urls[i], r=>r.fulfill({contentType:'font/ttf',body:fs.readFileSync(path.join(process.env.QA_FONT_DIR,`outfit-${i}.ttf`))}));
      }
      await context.route('**/matematicas-2026-12-10/**', async r => {
        if (r.request().resourceType() !== 'document') return r.continue();
        const respuesta = await r.fetch();
        await r.fulfill({response:respuesta,body:(await respuesta.text()).replace('<body ', '<body data-nav-preview="true" ')});
      });
      const page = await context.newPage();
      const errores = [];
      const peticionesDatos = [];
      page.on('pageerror', e => errores.push(e.message));
      page.on('console', m => { if (m.type()==='error') errores.push(m.text()); });
      page.on('request', r => { if (/firestore|firebase.*storage/i.test(r.url())) peticionesDatos.push(r.url()); });
      await page.addInitScript(() => {
        window.qaAudio = []; window.qaCancelaciones = 0;
        window.SpeechSynthesisUtterance = class extends EventTarget {constructor(text) {super(); this.text=text;}};
        Object.defineProperty(window, 'speechSynthesis', {configurable:true,value:{speak(u){window.qaAudio.push(u);},cancel(){window.qaCancelaciones++;}}});
        window.qaEscrituras=[];
        const setItem=Storage.prototype.setItem;
        Storage.prototype.setItem=function(k,v){window.qaEscrituras.push(k);return setItem.call(this,k,v);};
      });
      const cargar = async () => {
        await page.goto(base+prefijo+ruta);
        await page.locator('.ruta-retos-nav').first().waitFor();
        await page.locator('.nav-global').waitFor();
        await page.evaluate(()=>document.fonts.ready);
      };
      await cargar();
      const panel = () => page.locator('.ruta-panel:visible');
      const reto = () => panel().locator('form.ruta-reto:visible');
      const elegir = async id => {await page.locator(`.ruta-paso[data-ir="${id}"]`).click();};
      const captura = async (nombre,width) => {
        if (!process.env.QA_IMAGES || prefijo) return;
        fs.mkdirSync(process.env.QA_IMAGES,{recursive:true});
        await page.screenshot({path:path.join(process.env.QA_IMAGES,`${nombre}-${width}.png`),fullPage:true});
      };
      for (const width of (prefijo ? [390] : [320,390,768,1024,1440])) {
        await page.setViewportSize({width,height:1000});
        for (const [id,claves] of [['operaciones',['43','57']],['numeros',['63.390']],['problemas',['21','101']]]) {
          await elegir(id);
          assert.equal(await panel().count(),1);
          assert.equal(await panel().getAttribute('data-panel'),id);
          assert.equal(await page.locator(':focus').getAttribute('id'),({operaciones:'tituloOperaciones',numeros:'tituloNumeros',problemas:'tituloProblemas'})[id]);
          // Regresar al primer reto conserva las respuestas de la visita.
          const anterior=panel().getByRole('button',{name:'← Reto anterior',exact:true});
          if (claves.length===2 && await anterior.isEnabled()) await anterior.click();
          for (let i=0;i<claves.length;i++) {
            assert.equal(await reto().count(),1);
            const campo=reto().locator('input');
            // La ayuda nunca se asocia a la entrada como descripción oculta.
            assert.match(await campo.getAttribute('aria-describedby'),/^feedback/);
            await campo.fill(''); await campo.press('Enter');
            assert.match(await reto().locator('[role=status]').innerText(),/número entero/);
            await campo.fill('999'); await campo.press('Enter');
            assert.match(await reto().locator('[role=status]').innerText(),/Todavía no coincide/);
            await reto().getByText('💡 Una pista',{exact:true}).click();
            assert.equal(await reto().locator('details').first().getAttribute('open'),'');
            await reto().getByText('💡 Una pista',{exact:true}).click();
            assert.equal(await reto().locator('details').nth(1).getAttribute('open'),null);
            await campo.fill(claves[i]); await campo.press('Enter');
            assert.match(await reto().locator('[role=status]').innerText(),/número coincide/);
            // Acertar no abre la solución ni marca una parada automáticamente.
            assert.equal(await reto().locator('details').nth(1).getAttribute('open'),null);
            await reto().getByText('🧩 Ver cómo se resuelve',{exact:true}).click();
            assert.equal(await reto().locator('details').nth(1).getAttribute('open'),'');
            assert.ok(await reto().locator('details').nth(1).locator('p').isVisible());
            await reto().getByText('🧩 Ver cómo se resuelve',{exact:true}).click();
            // Lector real compartido + motor de voz controlado: no lee otras respuestas.
            const voz=panel().locator('[data-escuchar]');
            await voz.click();
            assert.equal(await voz.innerText(),'■ Parar lectura');
            const lectura=await page.evaluate(()=>({texto:qaAudio.at(-1).text,lang:qaAudio.at(-1).lang,rate:qaAudio.at(-1).rate}));
            assert.equal(lectura.lang,'es-ES'); assert.equal(lectura.rate,.84);
            assert.match(lectura.texto, /¿/); assert.doesNotMatch(lectura.texto,/Compruebo:|El número coincide|101 sobres|57 cajas|63\.480/);
            await voz.click(); assert.match(await voz.innerText(),/Escuchar este reto/);
            // Fin/error asíncronos restablecen el control; un callback viejo no cancela otro reto.
            await voz.click();
            await page.evaluate(()=>qaAudio.at(-1).dispatchEvent(new Event('end')));
            assert.match(await voz.innerText(),/Escuchar este reto/);
            if (i===0) await captura(id,width);
            if (process.env.QA_AXE && width===390 && i===0) {
              if (!(await page.evaluate(()=>typeof window.axe==='object'))) await page.addScriptTag({path:process.env.QA_AXE});
              const audit=await page.evaluate(async()=>axe.run(document.querySelector('main'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}}));
              assert.deepEqual(audit.violations.map(v=>({id:v.id,nodos:v.nodes.map(n=>n.target)})),[],`axe ${id}`);
            }
            const dimensiones=await page.evaluate(()=>({ancho:innerWidth,contenido:document.documentElement.scrollWidth}));
            assert.ok(dimensiones.contenido<=dimensiones.ancho,`${id} desbordamiento ${width}`);
            for (const boton of await panel().locator('button:visible, summary:visible, input:visible').all()) {
              const caja=await boton.boundingBox(); assert.ok(caja.height>=43, `Objetivo táctil ${width}: ${await boton.textContent()}`);
            }
            if (i<claves.length-1) {
              await voz.click();
              await panel().getByRole('button',{name:'Siguiente reto →',exact:true}).click();
              assert.match(await voz.innerText(),/Escuchar este reto/);
              assert.equal(await page.locator(':focus').evaluate(n=>n.tagName),'H3');
              if (id==='operaciones') assert.match(await reto().locator('h3').innerText(),/cajas/);
            }
          }
        }
      }
      assert.match(await page.locator('#rutaConteo').innerText(),/^0 de 3/);
      for (const id of ['operaciones','numeros','problemas']) {await elegir(id);await panel().locator('[data-marcar]').click();}
      assert.equal(await page.locator('#rutaProgreso').getAttribute('aria-valuenow'),'3');
      await panel().locator('[data-marcar]').click();
      assert.equal(await page.locator('#rutaProgreso').getAttribute('aria-valuenow'),'2');
      // Entrada mal agrupada no se acepta; un error tardío de una lectura anterior
      // no detiene la nueva. Eventos de ciclo de vida comprobados con señal controlada.
      await elegir('operaciones');
      const anteriorReto=panel().getByRole('button',{name:'← Reto anterior',exact:true});
      if(await anteriorReto.isEnabled()) await anteriorReto.click();
      await reto().locator('input').fill('4.3');await reto().locator('input').press('Enter');
      assert.match(await reto().locator('[role=status]').innerText(),/número entero/);
      await panel().locator('[data-escuchar]').click();
      const vieja=await page.evaluate(()=>qaAudio.length-1);
      await panel().getByRole('button',{name:'Siguiente reto →',exact:true}).click();
      await panel().locator('[data-escuchar]').click();
      await page.evaluate(i=>qaAudio[i].dispatchEvent(new Event('error')),vieja);
      assert.equal(await panel().locator('[data-escuchar]').innerText(),'■ Parar lectura');
      await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));delete document.hidden;});
      assert.match(await panel().locator('[data-escuchar]').innerText(),/Escuchar este reto/);
      await panel().locator('[data-escuchar]').click();
      await page.evaluate(()=>window.dispatchEvent(new Event('pagehide')));
      assert.match(await panel().locator('[data-escuchar]').innerText(),/Escuchar este reto/);
      await elegir('problemas');
      // CTA siempre conduce a operaciones, incluso tras visitar problemas.
      await page.locator('.ruta-hero__cta').click();
      assert.equal(await panel().getAttribute('data-panel'),'operaciones');
      await panel().locator('[data-mapa]').click();
      assert.equal(await page.locator(':focus').getAttribute('id'),'rutaTitulo');
      // Teclado nativo: tab desde mapa, activar parada, responder y abrir pista con Espacio.
      await page.keyboard.press('Tab'); assert.equal(await page.locator(':focus').getAttribute('data-ir'),'operaciones');
      await page.keyboard.press('Tab'); await page.keyboard.press('Enter');
      assert.equal(await panel().getAttribute('data-panel'),'numeros');
      await reto().locator('summary').first().focus();await page.keyboard.press('Space');
      assert.equal(await reto().locator('details').first().getAttribute('open'),'');
      await page.keyboard.press('Space');
      await panel().getByRole('button',{name:'← Anterior: operaciones',exact:true}).click();
      assert.equal(await panel().getAttribute('data-panel'),'operaciones');
      // Foco visible y reduced-motion en CSS calculado, no solo búsqueda de texto.
      await panel().locator('input:visible').focus();
      assert.notEqual(await page.locator(':focus').evaluate(n=>getComputedStyle(n).outlineStyle),'none');
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await page.locator('#rutaProgresoFill').evaluate(n=>getComputedStyle(n).transitionDuration),'0s');
      assert.equal(await page.locator('html').evaluate(n=>getComputedStyle(n).scrollBehavior),'auto');
      // Los cinco destinos existen en ambos montajes. Nueva pestaña reutilizable no recarga la ruta.
      const enlaces=page.locator('a[target="academia-ruta-matematica"]');
      assert.equal(await enlaces.count(),5);
      for (const href of await enlaces.evaluateAll(ns=>ns.map(n=>n.href))) {const r=await page.request.get(href);assert.equal(r.status(),200,href);}
      const destino=await enlaces.first().getAttribute('href');
      const urlDestino=new URL(destino,page.url()).href;
      await context.route(urlDestino,r=>r.fulfill({contentType:'text/html',body:'<title>Destino verificado</title>'}));
      await panel().locator('[data-escuchar]').click();
      const nueva=context.waitForEvent('page');await enlaces.first().click();const popup=await nueva;
      await popup.waitForURL(urlDestino);
      assert.match(await panel().locator('[data-escuchar]').innerText(),/Escuchar este reto/);
      assert.equal(await page.locator('#rutaProgreso').getAttribute('aria-valuenow'),'2');
      await popup.close();
      await cargar();assert.equal(await page.locator('#rutaProgreso').getAttribute('aria-valuenow'),'0');
      assert.equal(await panel().getAttribute('data-panel'),'operaciones');
      assert.equal(await reto().locator('input').inputValue(),'');
      assert.deepEqual(peticionesDatos,[]);
      assert.deepEqual(await page.evaluate(()=>qaEscrituras.filter(k=>!k.startsWith('academia.navegacion.'))),[]);
      assert.deepEqual(errores,[]);
      if (process.env.QA_AXE) {
        await page.addScriptTag({path:process.env.QA_AXE});
        const resultado=await page.evaluate(async()=>axe.run(document.querySelector('main'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}}));
        assert.deepEqual(resultado.violations.map(v=>({id:v.id,nodos:v.nodes.map(n=>n.target)})),[]);
      }
      // Ausencia del motor de voz: botones ocultos, ejercicios utilizables.
      await page.addInitScript(()=>Object.defineProperty(window,'speechSynthesis',{configurable:true,value:undefined}));
      await cargar();assert.equal(await page.locator('[data-escuchar]:visible').count(),0);
      await reto().locator('input').fill('43');await reto().locator('input').press('Enter');
      assert.match(await reto().locator('[role=status]').innerText(),/número coincide/);
      console.log(`OK navegador ${prefijo||'local'}: retos, ayudas, voz controlada, teclado, enlaces, progreso temporal y responsive`);
      await context.close();
    }
  } finally {await browser.close();}
})().then(()=>server.close()).catch(e=>{console.error(e);server.close();process.exitCode=1;});
