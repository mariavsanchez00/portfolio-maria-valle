import { recorrer } from "./dom.mjs";

/**
 * Lo que se quitó o añadió a propósito respecto a la web anterior. Cada entrada es una excepción explícita
 * del test de paridad: si algo más cambia en los textos, enlaces, imágenes o etiquetas de la web, el test falla.
 */
export const EXCEPCIONES = {
  // Solo existen en la web anterior (se quitan de tests/legacy/ antes de comparar).
  soloAntes: [
    // «Explora por categoría»: la fila de cinco tarjetas con miniaturas pasa a ser el anillo de disciplinas (los nombres y
    // recuentos se comprueban contra esta misma sección en ring.test.mjs).
    /<section class="sec"><div class="wrap"><div class="sec__head"><div>(?:<p class="eyebrow">[\s\S]*?<\/p>)?<h2 class="sec__title" lang="es">Explora por categoría[\s\S]*?<\/section>/g,
    // Eyebrows: textos pequeños en mayúsculas sobre los títulos. Decidido por María.
    /<p class="eyebrow[^"]*"[^>]*>[\s\S]*?<\/p>/g,
    /<span class="eyebrow[^"]*"[^>]*>(?:<span[^>]*>[^<]*<\/span>)+<\/span>/g,
    // Mini María, la mascota animada. Retirada de la interfaz (diseño aprobado, 5.2).
    /<div class="mascot[^"]*"[^>]*>[\s\S]*?<\/div>/g,
    // Fichas del archivo (casos y recorrido, tarea 8): la miga pasa a «Trabajo / Más trabajo» y anterior/siguiente
    // recorre solo el archivo (archive-pages.test.mjs lo comprueba).
    /<nav class="crumbs"[\s\S]*?<\/nav>/g,
    /<nav class="wrap pn"[\s\S]*?<\/nav>/g,
    // La Nucía ONE: el bloque «Resultados» sale porque sus cifras no están confirmadas (María, 23-12-2026).
    /<section class="bb-res bb-sec[^"]*"[\s\S]*?<\/section>/g,
  ],
  // Solo existen en la web nueva (se quitan de dist/ antes de comparar).
  soloAhora: [
    // El anillo de disciplinas (sustituye a la fila de categorías de arriba).
    /<section[^>]*class="[^"]*\bring\b[^"]*"[\s\S]*?<\/section>/g,
    // Enlace «saltar al contenido» (accesibilidad).
    /<a class="skip-link"[^>]*>[\s\S]*?<\/a>/g,
    // Contador y barra de la galería «Trabajo seleccionado» (decorativos, aria-hidden).
    /<div[^>]*class="[^"]*work__meter[^"]*"[^>]*>[\s\S]*?<\/div>/g,
    // Capa de la entrada de la portada (decorativa, aria-hidden).
    /<mv-intro[\s\S]*?<\/mv-intro>/g,
    // Interruptor «Pausar movimiento» del pie (accesibilidad, WCAG 2.2.2).
    /<button class="motion-toggle"[^>]*>[\s\S]*?<\/button>/g,
    // La miga y anterior/siguiente de las fichas del archivo (ver soloAntes).
    /<nav class="crumbs"[\s\S]*?<\/nav>/g,
    /<nav class="wrap pn"[\s\S]*?<\/nav>/g,
  ],
};

// Excepción: las fichas fusionadas (casos y recorrido, 28-11-2026) ya no existen y redirigen; en la web anterior
// sus enlaces se leen como si apuntaran ya a la ficha que las sustituye.
export const ENLACES_FUSIONADOS = {
  "blink-web.html": "blink-malaga.html",
  "marca-en-papel.html": "consultora-inmobiliaria.html",
  "redes-consultora-inmobiliaria.html": "consultora-inmobiliaria.html",
};

// Excepción: direcciones limpias (30-11-2026). Los enlaces a páginas de la web van sin «.html» («trabajo», «./» para la
// portada); en las dos versiones se comparan ya así.
const limpiaEnlace = (v) => v.replace(/^([a-z0-9-]+)\.html(#.*)?$/, (_, n, frag = "") => (n === "index" ? "./" : n) + frag);

// Excepción: el botón «CV» descarga el currículum de UX/UI (María, 23-12-2026).
const CV_ANTERIOR = "assets/CV-Maria-Valle-Diseno-y-Branding.pdf";
const CV_ACTUAL = "assets/CV-Maria-Valle-UX-UI.pdf";

const ATRIBUTOS = ["alt", "data-alt-es", "data-alt-en", "aria-label", "href", "src", "poster", "data-src", "lang", "title"];

// Excepción: los niveles de encabezado (h1–h6) se arreglaron a propósito; su orden lo vigila design-rules.test.mjs.
/** Texto visible (en orden) y atributos que importan (textos alternativos, enlaces, medios) de un documento. Los `<script>` se comparan aparte. */
export function firma(html, { legacy }) {
  let cuerpo = html.match(/<body[\s\S]*<\/body>/i)?.[0];
  if (!cuerpo) throw new Error("sin <body>");
  for (const re of legacy ? EXCEPCIONES.soloAntes : EXCEPCIONES.soloAhora) cuerpo = cuerpo.replace(re, "");
  const texto = [];
  const atributos = [];
  for (const t of recorrer(cuerpo)) {
    if (t.tipo === "texto") texto.push(t.texto);
    else if (t.tipo === "abre" && t.nombre !== "script") for (const a of ATRIBUTOS) {
        if (!(a in t.attrs)) continue;
        let valor = legacy && a === "href" ? (ENLACES_FUSIONADOS[t.attrs[a]] ?? t.attrs[a]) : t.attrs[a];
        if (legacy && valor === CV_ANTERIOR) valor = CV_ACTUAL;
        if (a === "href") valor = limpiaEnlace(valor);
        atributos.push(`${/^h[1-6]$/.test(t.nombre) ? "h" : t.nombre}[${a}]=${valor}`);
      }
  }
  return { texto: texto.join(" ").replace(/\s+/g, " ").trim(), atributos };
}
