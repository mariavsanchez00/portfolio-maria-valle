import { test } from "node:test";
import assert from "node:assert/strict";
import { galleryIndex, galleryShift } from "../src/scripts/scenes/work-gallery.js";
import { leerDist } from "./helpers/html.mjs";
import { cssDeDist } from "./helpers/paginas.mjs";
import { reglas } from "./helpers/dom.mjs";

test("galleryShift: la pista se desplaza hacia la izquierda según el progreso", () => {
  assert.equal(galleryShift({ progress: 0.5, trackWidth: 2400, viewportWidth: 1000, padding: 50 }), -725);
  assert.equal(galleryShift({ progress: 0, trackWidth: 2400, viewportWidth: 1000, padding: 50 }), 0);
  assert.equal(galleryShift({ progress: 1, trackWidth: 2400, viewportWidth: 1000, padding: 50 }), -1450);
});

test("galleryShift: el progreso se limita a 0..1", () => {
  assert.equal(galleryShift({ progress: 2, trackWidth: 2400, viewportWidth: 1000, padding: 50 }), -1450);
  assert.equal(galleryShift({ progress: -1, trackWidth: 2400, viewportWidth: 1000, padding: 50 }), 0);
});

test("galleryShift: si la pista cabe en el viewport no se mueve", () => {
  assert.equal(galleryShift({ progress: 1, trackWidth: 800, viewportWidth: 1000, padding: 50 }), 0);
  assert.equal(galleryShift({ progress: 0.5, trackWidth: 1000, viewportWidth: 1000, padding: 0 }), 0);
});

test("galleryIndex: de 1 a n según el progreso", () => {
  assert.equal(galleryIndex(0, 6), 1);
  assert.equal(galleryIndex(1, 6), 6);
  assert.equal(galleryIndex(0.5, 6), 4);
  assert.equal(galleryIndex(-3, 6), 1);
  assert.equal(galleryIndex(9, 6), 6);
  assert.equal(galleryIndex(0.5, 1), 1);
});

const CASOS = ["kroma-living", "residencial-bora", "blink-malaga", "arraygo", "melendo", "consultora-inmobiliaria"];

test("la portada lleva los 6 casos destacados, en su orden de siempre, dentro de la galería", () => {
  const html = leerDist("index");
  const galeria = html.match(/<section[^>]*class="[^"]*\bwork\b[^"]*"[\s\S]*?<\/section>/)?.[0];
  assert.ok(galeria, "no hay sección .work");
  const enlaces = [...galeria.matchAll(/<a[^>]*class="card[\s"][^>]*href="([^"]+)\.html"/g)].map((m) => m[1]);
  assert.deepEqual(enlaces, CASOS);
  assert.match(galeria, /<div class="work__track"/);
  assert.match(galeria, /<div class="work__viewport"/);
  assert.match(galeria, /<div[^>]*class="[^"]*work__meter[^"]*"[^>]*aria-hidden="true"[\s\S]*?01[\s\S]*?\/\s*06/);
  assert.doesNotMatch(galeria, /class="card reveal/, "las tarjetas de la galería no llevan la aparición antigua");
});

test("sin JavaScript la galería es una fila con scroll horizontal y snap; anclada solo con .is-pinned", () => {
  const lista = reglas(cssDeDist());
  const vista = lista.find((r) => r.selectores.includes(".work__viewport"));
  // El minificador puede juntar overflow-x y overflow-y en `overflow: auto hidden`.
  assert.ok(vista?.decl["overflow-x"] === "auto" || /^auto(\s|$)/.test(vista?.decl.overflow ?? ""), "la vista debe tener scroll horizontal");
  assert.match(vista?.decl["scroll-snap-type"] ?? "", /x mandatory/);
  const anclada = lista.filter((r) => r.selectores.some((s) => /\.work\.is-pinned\s+\.work__viewport/.test(s)));
  assert.ok(anclada.some((r) => r.decl.overflow === "hidden"), "con .is-pinned la vista recorta (la pista se mueve con transform)");
});
