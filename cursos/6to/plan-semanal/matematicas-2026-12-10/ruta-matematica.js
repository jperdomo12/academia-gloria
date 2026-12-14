/* Plan Semanal Matemáticas: guía de esta visita, sin persistencia ni evaluación académica. */
import { disponible, escuchar, detener } from "../../../../compartido/js/lector-texto.js";

const orden = ["operaciones", "numeros", "problemas"];
const nombres = Object.freeze({ operaciones:"operaciones", numeros:"números", problemas:"problemas" });
const hechos = new Set();
const paneles = [...document.querySelectorAll("[data-panel]")];
const botonesRuta = [...document.querySelectorAll("[data-ir]")];
const botonesMarca = [...document.querySelectorAll("[data-marcar]")];
const barra = document.getElementById("rutaProgreso");
const relleno = document.getElementById("rutaProgresoFill");
const contador = document.getElementById("rutaConteo");
const mensaje = document.getElementById("rutaMensaje");
let botonLeyendo = null;
let lecturaActual = 0;

function pararLectura() {
  lecturaActual++;
  detener();
  if (botonLeyendo) {
    botonLeyendo.textContent = "🔊 Escuchar este reto";
    botonLeyendo = null;
  }
}

function mostrar(id, enfocar = false) {
  if (!orden.includes(id)) return;
  pararLectura();
  for (const panel of paneles) {
    panel.hidden = panel.dataset.panel !== id;
  }
  for (const boton of botonesRuta) {
    if (boton.dataset.ir === id && boton.classList.contains("ruta-paso")) {
      boton.setAttribute("aria-current", "step");
    } else {
      boton.removeAttribute("aria-current");
    }
  }
  if (enfocar) {
    const destino = paneles.find(panel => panel.dataset.panel === id);
    const titulo = destino?.querySelector("h2");
    if (titulo) {
      titulo.focus({ preventScroll:true });
      destino.scrollIntoView({ behavior:"auto", block:"start" });
    }
  }
}

function actualizarProgreso() {
  const total = hechos.size;
  contador.textContent = total + " de 3 paradas practicadas";
  barra.setAttribute("aria-valuenow", String(total));
  relleno.style.width = (total / 3 * 100) + "%";
  for (const id of orden) {
    const completado = hechos.has(id);
    const boton = botonesMarca.find(elemento => elemento.dataset.marcar === id);
    if (boton) {
      boton.setAttribute("aria-pressed", String(completado));
      boton.textContent = completado ? "✓ Ya la practiqué · Desmarcar" : "✓ Ya practiqué esta parada";
    }
    const indicador = document.querySelector('[data-indicador="' + id + '"]');
    if (indicador) indicador.textContent = completado ? "✓ Practicada" : "Por practicar";
    const tarjeta = document.querySelector('.ruta-paso[data-ir="' + id + '"]');
    if (tarjeta) tarjeta.dataset.hecho = String(completado);
  }
  mensaje.textContent = total === 3
    ? "¡Has practicado las tres paradas! Lo importante es pensar y explicar cómo lo resolviste."
    : total === 0
      ? "Puedo parar cuando lo necesite. Las marcas solo duran mientras esta página siga abierta."
      : "¡Bien! Ya has practicado " + total + " " + (total === 1 ? "parada" : "paradas") + ". Sigue cuando quieras.";
}

botonesRuta.forEach(boton => boton.addEventListener("click", evento => {
  evento.preventDefault();
  mostrar(boton.dataset.ir, true);
}));
document.querySelectorAll("[data-mapa]").forEach(boton => boton.addEventListener("click", () => {
  pararLectura();
  document.getElementById("rutaTitulo").focus();
}));
botonesMarca.forEach(boton => boton.addEventListener("click", () => {
  const id = boton.dataset.marcar;
  if (!orden.includes(id)) return;
  if (hechos.has(id)) hechos.delete(id);
  else hechos.add(id);
  actualizarProgreso();
}));

document.querySelectorAll("form.ruta-reto").forEach(formulario => {
  const entrada = formulario.querySelector("input");
  const respuesta = Number(formulario.dataset.respuesta);
  const salida = formulario.querySelector(".ruta-reto__feedback");
  const etiqueta = formulario.querySelector("label")?.textContent.trim() || "respuesta";
  entrada.addEventListener("input", () => {
    salida.textContent = "";
    delete salida.dataset.estado;
  });
  formulario.addEventListener("submit", evento => {
    evento.preventDefault();
    const texto = entrada.value.trim();
    // Enteros, con agrupaciones de miles completas. «4.3» no puede convertirse en 43.
    const formatoValido = /^(?:\d{1,8}|\d{1,3}(?:\.\d{3}){1,2}|\d{1,3}(?:[ \u00a0\u202f]\d{3}){1,2})$/.test(texto);
    if (!formatoValido) {
      salida.textContent = "Escribe un número entero. Para los miles puedes usar 1234 o 1.234.";
      salida.dataset.estado = "revisar";
      entrada.focus();
      return;
    }
    if (Number(texto.replace(/[\s.]/g, "")) === respuesta) {
      salida.textContent = "¡El número coincide! Cuenta cómo llegaste y comprueba tus pasos.";
      salida.dataset.estado = "correcto";
    } else {
      salida.textContent = "Todavía no coincide. Revisa qué te preguntan y prueba otra vez. Puedes abrir una pista.";
      salida.dataset.estado = "revisar";
    }
  });
  entrada.setAttribute("aria-label", etiqueta);
});

/* En las paradas con dos ejercicios, mostramos uno cada vez para reducir distracciones. */
document.querySelectorAll(".ruta-retos").forEach(grupo => {
  const retos = [...grupo.querySelectorAll("form.ruta-reto")];
  if (retos.length < 2) return;
  let indice = 0;
  const navegacion = document.createElement("nav");
  navegacion.className = "ruta-retos-nav";
  navegacion.setAttribute("aria-label", "Navegación entre retos de esta parada");
  const posicion = document.createElement("p");
  posicion.className = "ruta-retos-nav__posicion";
  const anterior = document.createElement("button");
  anterior.type = "button";
  anterior.textContent = "← Reto anterior";
  const siguiente = document.createElement("button");
  siguiente.type = "button";
  siguiente.textContent = "Siguiente reto →";
  navegacion.append(posicion, anterior, siguiente);
  grupo.after(navegacion);
  function actualizar(enfocar = false) {
    if (enfocar) pararLectura();
    retos.forEach((reto, i) => { reto.hidden = i !== indice; });
    posicion.textContent = "Reto " + (indice + 1) + " de " + retos.length;
    anterior.disabled = indice === 0;
    siguiente.disabled = indice === retos.length - 1;
    if (enfocar) {
      const titulo = retos[indice].querySelector("h3");
      if (titulo) {
        titulo.tabIndex = -1;
        titulo.focus();
      }
    }
  }
  anterior.addEventListener("click", () => { if (indice > 0) { indice--; actualizar(true); } });
  siguiente.addEventListener("click", () => { if (indice < retos.length - 1) { indice++; actualizar(true); } });
  actualizar();
});

document.querySelectorAll("[data-escuchar]").forEach(boton => {
  if (!disponible()) {
    boton.hidden = true;
    return;
  }
  boton.addEventListener("click", () => {
    if (botonLeyendo === boton) {
      pararLectura();
      return;
    }
    pararLectura();
    const panel = paneles.find(elemento => elemento.dataset.panel === boton.dataset.escuchar);
    if (!panel) return;
    const lectura = [
      panel.querySelector("h2")?.textContent,
      panel.querySelector(".ruta-instruccion")?.textContent,
      ...[...panel.querySelectorAll(".ruta-reto:not([hidden]) h3, .ruta-reto:not([hidden]) .ruta-enunciado")].map(elemento => elemento.textContent)
    ].filter(Boolean).join(". ");
    const turno = lecturaActual;
    botonLeyendo = boton;
    boton.textContent = "■ Parar lectura";
    const restablecer = () => { if (turno === lecturaActual) pararLectura(); };
    // Elimina solo los separadores de miles para que la voz no lea un decimal.
    const textoOral = lectura.replace(/\b\d{1,3}(?:\.\d{3})+\b/g, numero => numero.replaceAll(".", ""));
    if (!escuchar(textoOral, { idioma:"es-ES", velocidad:0.84, alFinalizar:restablecer, alError:restablecer })) restablecer();
  });
});

document.addEventListener("visibilitychange", () => { if (document.hidden) pararLectura(); });
window.addEventListener("pagehide", pararLectura);
document.querySelectorAll('a[target="academia-ruta-matematica"]').forEach(enlace => enlace.addEventListener("click", pararLectura));

actualizarProgreso();
mostrar("operaciones");
