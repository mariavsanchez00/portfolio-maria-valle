import { test } from "node:test";
import assert from "node:assert/strict";
import { leerDist, leerLegacy, normalizeBody } from "./helpers/html.mjs";

export const paginas = [
  "index", "trabajo", "sobre-mi",
  "kroma-living", "yugo-la-cartuja", "arraygo", "la-nucia-one", "melendo", "marca-en-papel",
  "residencial-gregal", "ride-the-wave", "residencial-bora", "helia", "blink-web", "blink-malaga",
  "redes-consultora-inmobiliaria", "lavidda", "valldaura-66", "unio-madrid",
];

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const titulo = (h) => decode(h.match(/<title>([\s\S]*?)<\/title>/)[1]).trim();
const descripcion = (h) => decode(h.match(/<meta name="description" content="([^"]*)"/)[1]);
const scriptsEnLinea = (h) =>
  [...h.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1].replace(/\s+/g, " ").trim()).filter(Boolean);

for (const pagina of paginas) {
  test(`${pagina}: el cuerpo es idéntico al de la web actual`, () => {
    assert.equal(normalizeBody(leerDist(pagina)), normalizeBody(leerLegacy(pagina)));
  });
  test(`${pagina}: mismo título y descripción`, () => {
    assert.equal(titulo(leerDist(pagina)), titulo(leerLegacy(pagina)));
    assert.equal(descripcion(leerDist(pagina)), descripcion(leerLegacy(pagina)));
  });
  test(`${pagina}: mismos scripts en línea`, () => {
    assert.deepEqual(scriptsEnLinea(leerDist(pagina)), scriptsEnLinea(leerLegacy(pagina)));
  });
}
