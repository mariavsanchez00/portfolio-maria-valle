import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { raiz, leerDist } from "./helpers/html.mjs";
import { medidas } from "../src/lib/medidas.js";

const html = () => leerDist("ride-the-wave");

test("Ride the Wave: la portada es la tarjeta del evento a todo lo ancho, no los dos carteles iguales", () => {
  const portada = html().match(/<div[^>]*class="case__cover"[\s\S]*?<\/figure><\/div>/)?.[0];
  assert.ok(portada, "no hay portada");
  assert.doesNotMatch(portada, /m--posts|poster-rojo|poster-azul/);
  assert.match(portada, /assets\/ridethewave\/cover-clausura\.webp/);
  assert.match(portada, /data-alt-en="[^"]+"/);
});

test("Ride the Wave: las piezas van en el carrusel de los casos, todas a la misma altura y sin recortar", () => {
  const h = html();
  assert.doesNotMatch(h, /class="gal"/, "la galería antigua de tamaños dispares ya no está");
  const seccion = h.match(/<section[^>]*>(?:(?!<\/section>)[\s\S])*class="case-pieces"[\s\S]*?<\/section>/)?.[0];
  assert.ok(seccion, "no hay sección con el carrusel de piezas");
  const piezas = [...seccion.matchAll(/<li class="piece" style="--r:(\d+)\/(\d+)">[\s\S]*?<\/li>/g)];
  assert.equal(piezas.length, 4);
  for (const [li, w, h2] of piezas) {
    const src = li.match(/src="(assets\/ridethewave\/[^"]+)"/)[1];
    const m = medidas(src);
    assert.equal(`${w}/${h2}`, `${m.ancho}/${m.alto}`, src);
    assert.match(li, /data-alt-en="[^"]+"/);
    assert.match(li, /<p class="piece__cap"><span lang="es">[^<]+<\/span><span lang="en">[^<]+<\/span><\/p>/);
  }
});

test("anclado, el carrusel deja libre el alto de la cabecera y las piezas caben en pantallas bajas", () => {
  const css = readFileSync(join(raiz, "src", "styles", "case.css"), "utf8").replace(/\s+/g, " ");
  assert.match(css, /\.rtw-piezas\{[^}]*padding-top:calc\(var\(--hdr-h, 64px\)/);
  assert.match(css, /\.case-pieces\.is-pinned\{--ph:min\(62vh,calc\(100vh - var\(--hdr-h, 64px\)/);
});

test("el carrusel de piezas se ancla también en las fichas sin índice lateral", () => {
  const js = readFileSync(join(raiz, "src", "scripts", "scenes", "case-page.js"), "utf8");
  assert.doesNotMatch(js, /if \(!indice\) return/);
});
