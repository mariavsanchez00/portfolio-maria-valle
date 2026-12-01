import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { raiz, leerDist } from "./helpers/html.mjs";
import { CASOS, archivo } from "../src/data/casos.js";
import { medidas } from "../src/lib/medidas.js";

const caso = (slug) => CASOS.find((c) => c.slug === slug);

test("las imágenes al pasar el ratón por las tarjetas son las elegidas (1 de diciembre de 2026)", () => {
  assert.equal(caso("residencial-bora").portadaHover.src, "assets/bora/ad-alquiler.webp");
  assert.equal(caso("blink-malaga").portadaHover.src, "assets/rrss/blink-sky.webp");
  assert.equal(caso("melendo").portadaHover.src, "assets/melendo/fondo.webp");
  assert.equal(caso("consultora-inmobiliaria").portadaHover.src, "assets/packaging/caja-cerrada.webp");
  for (const c of CASOS.filter((x) => x.destacado)) {
    assert.ok(c.portadaHover, `${c.slug} sin imagen al pasar el ratón`);
    assert.ok(existsSync(join(raiz, "public", c.portadaHover.src)), c.portadaHover.src);
  }
});

test("la miniatura de «Más trabajo» de cada ficha existe y la de La Nucía es horizontal", () => {
  for (const c of archivo()) {
    assert.ok(c.peek, `${c.slug} sin miniatura`);
    assert.ok(existsSync(join(raiz, "public", c.peek)), c.peek);
  }
  const n = medidas(caso("la-nucia-one").peek);
  assert.ok(n.ancho > n.alto, "La Nucía debería ir en horizontal");
  assert.equal(caso("helia").peek, "assets/cadena/helia-logo.webp");
  assert.equal(caso("lavidda").peek, "assets/rrss/lavidda-b.webp");
});

test("las miniaturas de «Más trabajo» llevan la proporción real de su imagen: no se recortan", () => {
  const html = leerDist("index");
  const imgs = [...html.matchAll(/<img class="archive__peek"[^>]*>/g)].map((m) => m[0]);
  assert.equal(imgs.length, archivo().length);
  for (const img of imgs) {
    const src = img.match(/src="([^"]+)"/)[1];
    const m = medidas(src);
    assert.match(img, new RegExp(`--pr:${m.ancho}/${m.alto}`), src);
  }
  const css = readFileSync(join(raiz, "src", "styles", "scenes.css"), "utf8");
  assert.match(css, /\.archive__list\.has-peek \.archive__peek\{[^}]*aspect-ratio:var\(--pr\)/);
});
