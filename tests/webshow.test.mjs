import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { raiz, leerDist } from "./helpers/html.mjs";
import { destacados } from "../src/data/casos.js";
import { medidas } from "../src/lib/medidas.js";
import { estadoWeb, progresoDePagina } from "../src/scripts/scenes/webshow.js";

test("estadoWeb: empieza arriba de la primera página y acaba abajo de la última", () => {
  assert.deepEqual(estadoWeb(0, 3), { pagina: 0, bajada: 0, movil: 0 });
  assert.deepEqual(estadoWeb(1, 3), { pagina: 2, bajada: 1, movil: 1 });
  assert.deepEqual(estadoWeb(-2, 3), estadoWeb(0, 3));
  assert.deepEqual(estadoWeb(4, 3), estadoWeb(1, 3));
});

test("estadoWeb: cada página se queda quieta arriba un momento antes de bajar, y abajo antes de cambiar", () => {
  assert.equal(estadoWeb(0.02, 3).bajada, 0);
  assert.equal(estadoWeb(1 / 3 - 0.02, 3).bajada, 1);
  assert.equal(estadoWeb(1 / 3 + 0.01, 3).pagina, 1);
  assert.equal(estadoWeb(1 / 3 + 0.01, 3).bajada, 0);
});

test("estadoWeb: las páginas van en orden y nunca suben al avanzar dentro de una página", () => {
  let antes = estadoWeb(0, 3);
  for (let p = 0; p <= 1.0001; p += 0.01) {
    const e = estadoWeb(p, 3);
    assert.ok(e.pagina >= antes.pagina, `en ${p.toFixed(2)} vuelve a una página anterior`);
    if (e.pagina === antes.pagina) assert.ok(e.bajada >= antes.bajada, `en ${p.toFixed(2)} la página sube`);
    assert.ok(e.movil >= antes.movil, `en ${p.toFixed(2)} el móvil sube`);
    antes = e;
  }
});

test("progresoDePagina: lleva al principio de cada página, ya dentro de su tramo", () => {
  for (let k = 0; k < 3; k++) {
    const e = estadoWeb(progresoDePagina(k, 3), 3);
    assert.equal(e.pagina, k);
    assert.equal(e.bajada, 0);
  }
});

const CON_WEB = ["kroma-living", "arraygo"];

test("la web tiene escena propia solo en Kroma y ArrayGo, entre «El sistema» y «Las piezas»", () => {
  for (const c of destacados()) {
    const html = leerDist(c.slug);
    const tiene = /class="webshow"/.test(html);
    assert.equal(tiene, CON_WEB.includes(c.slug), `${c.slug}: webshow ${tiene ? "sobra" : "falta"}`);
    if (!tiene) continue;
    const tramo = html.slice(html.indexOf('<section id="sistema"'), html.indexOf('<section id="piezas"'));
    assert.match(tramo, /class="webshow"/);
    assert.doesNotMatch(html, /assets\/webs\/[a-z]+-escritorio\.webp/, "queda la captura suelta en «Las piezas»");
  }
});

for (const slug of CON_WEB) {
  test(`${slug}: la escena enseña varias páginas enteras y el móvil, con cifras, pestañas y textos en los dos idiomas`, () => {
    const html = leerDist(slug);
    const bloque = html.match(/<div class="webshow"[\s\S]*?<!-- \/webshow -->/)?.[0];
    assert.ok(bloque, "no hay bloque webshow");
    assert.match(bloque, /<h3 class="webshow__title"><span lang="es">[^<]+<\/span><span lang="en">[^<]+<\/span><\/h3>/);
    assert.match(bloque, /<p class="webshow__text" lang="es">/);
    assert.match(bloque, /<p class="webshow__text" lang="en">/);
    const cifras = [...bloque.matchAll(/<span class="webshow__n"><span lang="es" data-reveal="count">\d+<\/span><span lang="en" data-reveal="count">\d+<\/span><\/span>/g)];
    assert.ok(cifras.length >= 2, `${cifras.length} cifras`);
    const paginas = [...bloque.matchAll(/<img class="webshow__img"[^>]*>/g)].map((m) => m[0]);
    assert.ok(paginas.length >= 3, `solo ${paginas.length} páginas`);
    const pestanas = [...bloque.matchAll(/<button type="button" class="webshow__tab" data-pag="(\d+)" aria-pressed="(true|false)">/g)];
    assert.equal(pestanas.length, paginas.length - 1, "una pestaña por página de escritorio");
    assert.equal(pestanas[0][2], "true");
    for (const img of paginas) {
      const src = img.match(/src="([^"]+)"/)[1];
      assert.ok(existsSync(join(raiz, "dist", src)), `no existe dist/${src}`);
      const m = medidas(src);
      assert.match(img, new RegExp(`width="${m.ancho}" height="${m.alto}"`), `${src}: sin su tamaño real`);
      assert.ok(m.alto > m.ancho * 1.5, `${src}: no es la página entera`);
      assert.match(img, /loading="lazy"/);
      assert.match(img, /data-alt-es="[^"]+" data-alt-en="[^"]+"/);
    }
    assert.match(bloque, /class="webshow__url"/);
    assert.match(bloque, /<a class="btn btn--solid webshow__link" href="https:\/\/[^"]+" target="_blank" rel="noopener"><span lang="es">Visitar la web<\/span><span lang="en">Visit the website<\/span>/);
    assert.match(bloque, /class="webshow__nota"><span lang="es">[^<]+<\/span><span lang="en">[^<]+<\/span>/);
  });
}

test("la escena se ancla con el scroll (suavizado), se maneja con pestañas con movimiento reducido y boot.js la monta", () => {
  const js = readFileSync(join(raiz, "src", "scripts", "scenes", "webshow.js"), "utf8");
  assert.match(js, /pin: true/);
  assert.match(js, /scrub: 0\.\d/);
  assert.match(js, /mv:motion/);
  const boot = readFileSync(join(raiz, "src", "scripts", "boot.js"), "utf8");
  assert.match(boot, /mount\(\(\) => initWebShow\(gsap, ScrollTrigger\)\)/);
  const css = readFileSync(join(raiz, "src", "styles", "case.css"), "utf8");
  assert.match(css, /\.webshow__screen\{[^}]*overflow-y:auto/, "sin JavaScript se puede bajar por la página dentro del marco");
});

test("la portada vuelve a tener la cinta de herramientas que pasa sola, como «Sobre mí»", () => {
  const html = leerDist("index");
  assert.match(html, /<section class="tools"[^>]*>[\s\S]*?<h2 lang="es">[^<]+<\/h2><h2 lang="en">[^<]+<\/h2>[\s\S]*?<div class="marquee" aria-hidden="true"><div class="marquee__track" id="tools-track"><\/div><\/div>/);
  assert.ok(html.indexOf('class="tools"') < html.indexOf('id="contacto"'), "antes del contacto");
});
