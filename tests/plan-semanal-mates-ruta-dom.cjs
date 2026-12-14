/* DOM simulado del recorrido semanal: no abre navegador ni autentica usuarios. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const src = fs.readFileSync(path.join(__dirname, "../cursos/6to/plan-semanal/matematicas-2026-12-10/ruta-matematica.js"), "utf8")
  .replace(/import\s+\{[^}]+\}\s+from\s+["'][^"']+["'];/, "");
const ejecutar = new Function("document", "window", "disponible", "escuchar", "detener", src);

class Nodo {
  constructor({ clases = [], dataset = {}, texto = "" } = {}) {
    this.dataset = { ...dataset }; this.textContent = texto;
    this.hidden = false; this.value = ""; this.style = {}; this.attrs = {};
    this.listeners = {}; this.children = []; this.disabled = false;
    this.classList = { contains: valor => clases.includes(valor) };
  }
  setAttribute(nombre, valor) { this.attrs[nombre] = valor; }
  removeAttribute(nombre) { delete this.attrs[nombre]; }
  addEventListener(tipo, fn) { this.listeners[tipo] = fn; }
  disparar(tipo) { assert.ok(this.listeners[tipo], "Falta listener " + tipo); this.listeners[tipo]({ preventDefault() {} }); }
  append(...elementos) { this.children.push(...elementos); }
  after(nodo) { this.afterElement = nodo; }
  focus() {}
  scrollIntoView() {}
  querySelector(selector) { return this.lookup?.[selector] || null; }
  querySelectorAll(selector) { return this.listLookup?.[selector] || []; }
}

function entorno() {
  const ids = ["operaciones", "numeros", "problemas"];
  const indicadores = Object.fromEntries(ids.map(id => [id, new Nodo()]));
  const pasos = ids.map(id => new Nodo({ clases: ["ruta-paso"], dataset: { ir:id } }));
  const siguientes = ids.map((id, i) => new Nodo({ clases: ["ruta-siguiente"], dataset: { ir:ids[(i + 1) % 3] } }));
  const marcas = ids.map(id => new Nodo({ dataset: { marcar:id } }));
  const voces = ids.map(id => new Nodo({ dataset: { escuchar:id } }));
  const ejercicios = [43, 57, 63390, 21, 101].map(valor => {
    const form = new Nodo({ clases: ["ruta-reto"], dataset: { respuesta:String(valor) } });
    form.entrada = new Nodo(); form.salida = new Nodo();
    form.lookup = {
      input:form.entrada, ".ruta-reto__feedback":form.salida,
      label:new Nodo({ texto:"Tu respuesta" }), h3:new Nodo({ texto:"Reto" })
    };
    return form;
  });
  const grupos = [[ejercicios[0], ejercicios[1]], [ejercicios[2]], [ejercicios[3], ejercicios[4]]]
    .map(items => { const n = new Nodo(); n.listLookup = { "form.ruta-reto":items }; return n; });
  const paneles = ids.map(id => {
    const n = new Nodo({ dataset: { panel:id } });
    n.lookup = { h2:new Nodo({ texto:id }) };
    n.listLookup = { ".ruta-reto:not([hidden]) h3, .ruta-reto:not([hidden]) .ruta-enunciado":[] };
    return n;
  });
  const elementos = Object.fromEntries(["rutaProgreso","rutaProgresoFill","rutaConteo","rutaMensaje"]
    .map(id => [id,new Nodo()]));
  const document = {
    querySelectorAll(selector) {
      return ({
        "[data-panel]":paneles, "[data-ir]":[...pasos,...siguientes],
        "[data-marcar]":marcas, "form.ruta-reto":ejercicios,
        ".ruta-retos":grupos, "[data-escuchar]":voces
      })[selector] || [];
    },
    querySelector(selector) {
      const match = selector.match(/^\[data-indicador="(.+)"\]$/);
      if (match) return indicadores[match[1]];
      const paso = selector.match(/^\.ruta-paso\[data-ir="(.+)"\]$/);
      return paso ? pasos.find(n => n.dataset.ir === paso[1]) : null;
    },
    getElementById(id) { return elementos[id] || null; },
    addEventListener() {},
    createElement() { return new Nodo(); }
  };
  ejecutar(document, {addEventListener() {}}, () => false, () => false, () => {});
  return { paneles, pasos, marcas, voces, ejercicios, grupos, elementos };
}

test("un panel y un reto visible por vez, con navegación entre paradas y retos", () => {
  const ui = entorno();
  assert.equal(ui.paneles[0].hidden, false);
  assert.equal(ui.paneles[1].hidden, true);
  assert.equal(ui.ejercicios[0].hidden, false);
  assert.equal(ui.ejercicios[1].hidden, true);
  ui.grupos[0].afterElement.children[2].disparar("click");
  assert.equal(ui.ejercicios[0].hidden, true);
  assert.equal(ui.ejercicios[1].hidden, false);
  ui.pasos[2].disparar("click");
  assert.equal(ui.paneles[0].hidden, true);
  assert.equal(ui.paneles[2].hidden, false);
  assert.equal(ui.ejercicios[3].hidden, false);
  assert.equal(ui.ejercicios[4].hidden, true);
  ui.grupos[2].afterElement.children[2].disparar("click");
  assert.equal(ui.ejercicios[3].hidden, true);
  assert.equal(ui.ejercicios[4].hidden, false);
});

test("feedback, marcación manual y audio opcional sin guardado", () => {
  const ui = entorno();
  const primer = ui.ejercicios[0];
  primer.entrada.value = "43";
  primer.disparar("submit");
  assert.match(primer.salida.textContent, /coincide/);
  const segundo = ui.ejercicios[1];
  segundo.entrada.value = "60";
  segundo.disparar("submit");
  assert.match(segundo.salida.textContent, /Todavía no coincide/);
  ui.marcas[0].disparar("click");
  assert.equal(ui.elementos.rutaProgreso.attrs["aria-valuenow"], "1");
  assert.equal(ui.pasos[0].dataset.hecho, "true");
  ui.marcas[2].disparar("click");
  assert.equal(ui.elementos.rutaProgreso.attrs["aria-valuenow"], "2");
  assert.ok(ui.voces.every(n => n.hidden), "Ocultar audio cuando no hay síntesis de voz");
});


test("la comprobación no confunde separadores mal escritos con enteros", () => {
  const ui = entorno();
  const primer = ui.ejercicios[0];
  for (const valor of ["4.3", "43.", "4 3", "-43", "43,0", "", "cuarenta"]) {
    primer.entrada.value = valor;
    primer.disparar("submit");
    assert.match(primer.salida.textContent, /Escribe un número entero/, valor);
  }
  const salto = ui.ejercicios[2];
  for (const valor of ["63390", "63.390", "63 390", "63\u00a0390"]) {
    salto.entrada.value = valor;
    salto.disparar("submit");
    assert.equal(salto.salida.dataset.estado, "correcto", valor);
  }
  salto.entrada.value = "6.3.390";
  salto.disparar("submit");
  assert.match(salto.salida.textContent, /Escribe un número entero/);
});
