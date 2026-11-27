// Ciclo de vida de cada página. Con ClientRouter la página no se recarga: el <body> se cambia y los módulos de la
// web se ejecutan una sola vez. Por eso todo lo que depende del contenido de una página se registra con `mount`:
// se ejecuta cuando la página está lista (la primera carga y después de cada navegación) y su función de limpieza
// se llama antes de que el contenido se cambie, de modo que no quedan disparadores, temporizadores ni
// observadores de la página anterior.
//
// Además: conserva los atributos de <html> (clases, modo de movimiento, variables de tono), copia a la cabecera que
// persiste el menú activo de la página que llega, reaplica el idioma antes de pintar para que no parpadee,
// restaura la posición al volver con Atrás y notifica cada vista a Vercel Analytics.

import { swapFunctions } from "astro:transitions/client";
import { aplicarEstadoCabecera, leerEstadoCabecera } from "./header.js";
import { applyLang, storedLang } from "./lang.js";

const montajes = [];
const trasMontar = [];
let limpiezas = [];
let primeraCarga = true;
let montado = false;
let alVolver = false;
let estadoCabecera = null;

/** ¿Es la primera carga del documento (no una navegación dentro de la web)? Vale durante los `mount` de esa carga. */
export const esPrimeraCarga = () => primeraCarga;

/** Registra `fn`: se ejecuta cuando la página está lista y devuelve su limpieza (`() => void`) o nada. */
export function mount(fn) {
  montajes.push(fn);
}

/** Registra `fn` para después de que todos los `mount` de una página hayan corrido. */
export function onMounted(fn) {
  trasMontar.push(fn);
}

/** El elemento al que apunta el #ancla de la dirección, si existe (los filtros de Trabajo también viajan en el ancla). */
function destinoDelAncla() {
  try {
    return location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  } catch {
    return null;
  }
}

function montarTodo() {
  if (montado) return;
  montado = true;
  for (const fn of montajes) {
    try {
      const limpiar = fn();
      if (typeof limpiar === "function") limpiezas.push(limpiar);
    } catch (error) {
      console.error(error);
    }
  }
  for (const fn of trasMontar) fn();
  // Las escenas ancladas añaden altura a la página al montarse, así que el scroll que el navegador o el router
  // ya hicieron (a un #ancla, o a la posición guardada al volver con Atrás) queda desfasado: se repite al final.
  if (alVolver && !primeraCarga) {
    const y = history.state?.scrollY;
    if (typeof y === "number" && y > 0) requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "instant" }));
  } else {
    const destino = destinoDelAncla();
    if (destino) requestAnimationFrame(() => destino.scrollIntoView({ behavior: "instant", block: "start" }));
  }
  primeraCarga = false;
}

function desmontarTodo() {
  montado = false;
  while (limpiezas.length) {
    try {
      limpiezas.pop()();
    } catch (error) {
      console.error(error);
    }
  }
}

/** Cuenta una vista nueva (la primera la cuenta el propio script de analítica). */
function notificarVista() {
  window.va = window.va || function va() { (window.vaq = window.vaq || []).push(arguments); };
  window.va("pageview", { route: null, path: location.pathname });
}

document.addEventListener("astro:before-preparation", (e) => {
  alVolver = e.navigationType === "traverse";
});

document.addEventListener("astro:before-swap", (e) => {
  desmontarTodo();
  estadoCabecera = leerEstadoCabecera(e.newDocument);
  // El cambio de contenido de Astro, sin tocar los atributos de <html> (clases, data-motion y variables de tono).
  e.swap = () => {
    swapFunctions.deselectScripts(e.newDocument);
    swapFunctions.swapHeadElements(e.newDocument);
    const restaurarFoco = swapFunctions.saveFocus();
    swapFunctions.swapBodyElement(e.newDocument.body, document.body);
    restaurarFoco();
  };
});

document.addEventListener("astro:after-swap", () => {
  document.documentElement.classList.remove("mv-intro");
  applyLang(storedLang()); // antes de pintar: el idioma no parpadea
  if (estadoCabecera) aplicarEstadoCabecera(estadoCabecera);
});

let vistaInicial = true;
document.addEventListener("astro:page-load", () => {
  montarTodo();
  if (!vistaInicial) notificarVista();
  vistaInicial = false;
});

// La primera carga no espera al evento `load` (imágenes y vídeos): el DOM ya está completo cuando corre el módulo.
queueMicrotask(montarTodo);
