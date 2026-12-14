import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(repo, "cursos/6to/plan-semanal");
const catalogo = fs.readFileSync(path.join(dir, "materiales.js"), "utf8");
const index = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const js = fs.readFileSync(path.join(dir, "plan-semanal.js"), "utf8");
const rutaFicha = path.join(dir, "matematicas-2026-12-10/index.html");
const ficha = fs.readFileSync(rutaFicha, "utf8");

test("la ficha semanal se cataloga una vez y usa fecha documental sin inventar entrega", () => {
  assert.equal((catalogo.match(/mates-operaciones-numeracion-problemas-2026-12-10/g) || []).length, 1);
  assert.match(catalogo, /inicio: "2026-12-07", fin: "2026-12-13"/);
  assert.match(catalogo, /ruta: "\.\/matematicas-2026-12-10\/"/);
  assert.match(catalogo, /COLEGIO\.pdf/);
  assert.doesNotMatch(catalogo, /entrega: "2026-12-10"/);
  assert.match(index, /plan-semanal\.js\?v=5/);
  assert.match(js, /materiales\.js\?v=4/);
  assert.match(ficha, /10 de diciembre de 2026/);
  assert.match(ficha, /no es una fecha oficial de entrega/);
});

test("la orientación reutiliza recursos auténticos y no duplica el Tema", () => {
  for (const enlace of [
    "../../zonas/matezonas/dale-al-coco-zonas-1/",
    "../../../../herramientas/matematicas/sentido-operaciones/",
    "../../mates/numeros-hasta-100000/",
    "../../mates/preparacion-problemas/",
    "../../mates/piloto-problemas.html"
  ]) {
    assert.ok(ficha.includes('href="' + enlace + '"'), "Falta vínculo " + enlace);
    const destino = path.resolve(path.dirname(rutaFicha), enlace);
    const existe = fs.existsSync(destino);
    assert.ok(existe, "El destino no existe: " + enlace);
    if (fs.statSync(destino).isDirectory()) assert.ok(fs.existsSync(path.join(destino, "index.html")));
  }
  assert.match(ficha, /Mi ficha de Gaudem.*otra ficha anterior/s);
  assert.match(ficha, /Paso 3 tiene 10 problemas, en dos bloques de cinco/);
  assert.match(ficha, /no guardan sesiones, notas ni resultados/);
});

test("cinco microejercicios originales con soluciones ocultas y claves verificadas", () => {
  assert.equal((ficha.match(/<summary>💡 Una pista<\/summary>/g) || []).length, 5);
  assert.equal((ficha.match(/<summary>🧩 Ver cómo se resuelve<\/summary>/g) || []).length, 5);
  assert.equal((ficha.match(/<form class="ruta-reto"/g) || []).length, 5);
  assert.equal(63480 + 10 - 100, 63390);
  assert.equal(429 - 386, 43);
  assert.equal(456 / 8, 57);
  assert.equal(3 * 7, 21);
  assert.equal(6 * 9 + 47, 101);
  assert.match(ficha, /63\.390/);
  assert.match(ficha, /43 asientos/);
  assert.match(ficha, /57 cajas/);
  assert.match(ficha, /21 libros/);
  assert.match(ficha, /101 sobres/);
  assert.doesNotMatch(ficha, /<img[^>]+(?:COLEGIO\.pdf|escanead|respuesta-manuscrita)/i);
});


test("recorrido accesible: tres paradas y un reto visible por vez, con ayuda opcional", () => {
  const script = fs.readFileSync(path.join(dir, "matematicas-2026-12-10/ruta-matematica.js"), "utf8");
  const estilos = fs.readFileSync(path.join(dir, "matematicas-2026-12-10/ruta-matematica.css"), "utf8");
  assert.equal((ficha.match(/data-panel="/g) || []).length, 3);
  assert.equal((ficha.match(/data-marcar="/g) || []).length, 3);
  assert.deepEqual([...ficha.matchAll(/data-respuesta="(\d+)"/g)].map(x => Number(x[1])), [43, 57, 63390, 21, 101]);
  assert.match(script, /form\.ruta-reto/);
  assert.match(script, /reto\.hidden = i !== indice/);
  assert.match(script, /panel\.hidden = panel\.dataset\.panel !== id/);
  assert.match(script, /aria-valuenow/);
  assert.match(script, /aria-pressed/);
  assert.match(script, /lector-texto\.js/);
  assert.match(ficha, /aria-live="polite"/);
  assert.match(estilos, /\.ruta-mates \[hidden\]\{display:none!important\}/);
  assert.match(estilos, /prefers-reduced-motion/);
  assert.match(estilos, /max-width:650px/);
  assert.doesNotMatch(script, /localStorage|sessionStorage|Firestore|guardarSesionAcademica/);
  const sinImport = script.replace(/import\s+\{[^}]+\}\s+from\s+["'][^"']+["'];/, "");
  assert.doesNotThrow(() => new Function(sinImport));
});
