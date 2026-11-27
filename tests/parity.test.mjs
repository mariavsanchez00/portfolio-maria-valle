import { test } from "node:test";
import assert from "node:assert/strict";
import { leerDist, leerLegacy } from "./helpers/html.mjs";
import { firma } from "./helpers/paridad.mjs";
import { paginas } from "./helpers/paginas.mjs";

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const titulo = (h) => decode(h.match(/<title>([\s\S]*?)<\/title>/)[1]).trim();
const descripcion = (h) => decode(h.match(/<meta name="description" content="([^"]*)"/)[1]);
// Excepción de paridad: las iniciales de Lovable y Claude en «Sobre mí» cambian de color (contraste 3,1:1 → más de 5:1),
// así que se comparan los scripts sin los colores de primer plano (`fg`) de las herramientas.
const scriptsEnLinea = (h) =>
  [...h.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => m[1].replace(/\bfg: "#[0-9A-Fa-f]{6}"/g, 'fg: "#"').replace(/\s+/g, " ").trim())
    .filter(Boolean);

for (const pagina of paginas) {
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
