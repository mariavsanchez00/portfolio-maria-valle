import { test } from "node:test";
import assert from "node:assert/strict";
import { leerDist, leerLegacy } from "./helpers/html.mjs";
import { firma } from "./helpers/paridad.mjs";
import { conParidad } from "./helpers/paginas.mjs";

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const titulo = (h) => decode(h.match(/<title>([\s\S]*?)<\/title>/)[1]).trim();
const descripcion = (h) => decode(h.match(/<meta name="description" content="([^"]*)"/)[1]);
// Excepciones de paridad en los scripts en línea:
//  - las iniciales de Lovable y Claude en «Sobre mí» cambian de color (contraste 3,1:1 → más de 5:1): se comparan sin los `fg`;
//  - la portada lleva ahora la guardia de la entrada (intro-guard.js, probada en intro.test.mjs): no existía en la web anterior;
//  - los scripts en línea de las fichas de redes (carrusel) y de «Sobre mí» (cinta de herramientas) pasaron a módulos con
//    ciclo de vida (carousels.js, tools-marquee.js): ya no van en el HTML, porque con ClientRouter no se volverían a ejecutar.
const scriptsEnLinea = (h) =>
  [...h.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => m[1].replace(/\bfg: "#[0-9A-Fa-f]{6}"/g, 'fg: "#"').replace(/\s+/g, " ").trim())
    .filter((s) => s && !s.includes('sessionStorage.getItem("mv-intro")') && !s.includes("so__carwrap") && !s.includes('getElementById("tools-track")'));

for (const pagina of conParidad) {
  test(`${pagina}: mismos textos, textos alternativos, enlaces y medios que la web actual (salvo las excepciones de paridad.mjs)`, () => {
    const ahora = firma(leerDist(pagina), { legacy: false });
    const antes = firma(leerLegacy(pagina), { legacy: true });
    assert.equal(ahora.texto, antes.texto);
    assert.deepEqual(ahora.atributos, antes.atributos);
  });
  test(`${pagina}: mismo título y descripción`, () => {
    assert.equal(titulo(leerDist(pagina)), titulo(leerLegacy(pagina)));
    assert.equal(descripcion(leerDist(pagina)), descripcion(leerLegacy(pagina)));
  });
  test(`${pagina}: mismos scripts en línea`, () => {
    assert.deepEqual(scriptsEnLinea(leerDist(pagina)), scriptsEnLinea(leerLegacy(pagina)));
  });
}
