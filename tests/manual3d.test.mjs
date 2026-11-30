import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { raiz, leerDist } from "./helpers/html.mjs";
import { destacados } from "../src/data/casos.js";
import { estadoManual, hojaActual, PASADA } from "../src/scripts/scenes/manual3d.js";

test("estadoManual: al empezar no hay hojas pasadas y al final se han pasado todas menos la última", () => {
  assert.deepEqual(estadoManual(0, 7), [0, 0, 0, 0, 0, 0, 0]);
  assert.deepEqual(estadoManual(1, 7), [PASADA, PASADA, PASADA, PASADA, PASADA, PASADA, 0]);
});

test("estadoManual: al llegar hay una pausa antes de que se mueva la primera hoja", () => {
  assert.deepEqual(estadoManual(0.08, 7), [0, 0, 0, 0, 0, 0, 0]);
  assert.ok(estadoManual(0.2, 7)[0] > 0, "a un quinto del recorrido la portada ya debería moverse");
});

test("hojaActual: 1 al empezar, n al final y sube al terminar de pasar cada hoja", () => {
  assert.equal(hojaActual(estadoManual(0, 7)), 1);
  assert.equal(hojaActual(estadoManual(1, 7)), 7);
  assert.equal(hojaActual([PASADA, PASADA / 2, 0]), 2);
});

test("el paso de hojas es largo (por hoja) y suavizado, para que un scroll rápido no se las salte", () => {
  const js = readFileSync(join(raiz, "src", "scripts", "scenes", "manual3d.js"), "utf8");
  assert.match(js, /\(hojas\.length - 1\) \* 70/);
  assert.match(js, /scrub: 0\.\d/);
  assert.doesNotMatch(js, /scrub: true/);
});

test("el manual muestra un contador de hojas «01 / 07»", () => {
  const html = leerDist("kroma-living");
  assert.match(html, /<span class="man3d__count">01 \/ 07<\/span>/);
});

test("estadoManual: las hojas pasan de una en una, en orden, y nunca vuelven atrás al avanzar", () => {
  let antes = estadoManual(0, 5);
  for (let p = 0; p <= 1.0001; p += 0.02) {
    const a = estadoManual(p, 5);
    for (let i = 1; i < a.length; i++) assert.ok(a[i - 1] >= a[i], `en ${p.toFixed(2)} la hoja ${i} va por delante de la ${i - 1}`);
    for (let i = 0; i < a.length; i++) assert.ok(a[i] >= antes[i], `en ${p.toFixed(2)} la hoja ${i} vuelve atrás`);
    // como mucho una hoja a medio pasar
    assert.ok(a.filter((g) => g > 0 && g < PASADA).length <= 1, `en ${p.toFixed(2)} hay dos hojas en el aire`);
    antes = a;
  }
  assert.deepEqual(estadoManual(-1, 5), estadoManual(0, 5));
  assert.deepEqual(estadoManual(3, 5), estadoManual(1, 5));
});

const CON_MANUAL = ["kroma-living", "arraygo"];

test("el manual en 3D sale solo en Kroma y ArrayGo, entre «Las piezas» y «El resultado»", () => {
  for (const c of destacados()) {
    const html = leerDist(c.slug);
    const tiene = /class="man3d"/.test(html);
    assert.equal(tiene, CON_MANUAL.includes(c.slug), `${c.slug}: man3d ${tiene ? "sobra" : "falta"}`);
    if (!tiene) continue;
    const tramo = html.slice(html.indexOf('<section id="piezas"'), html.indexOf('<section id="resultado"'));
    assert.match(tramo, /class="man3d"/);
  }
});

for (const slug of CON_MANUAL) {
  test(`${slug}: el manual tiene sus páginas en dist, cargadas en diferido, título y texto en los dos idiomas`, () => {
    const html = leerDist(slug);
    const bloque = html.match(/<div class="man3d"[\s\S]*?<!-- \/man3d -->/)?.[0];
    assert.ok(bloque, "no hay bloque man3d");
    assert.match(bloque, /<div class="man3d__stage" aria-hidden="true"/);
    const imgs = [...bloque.matchAll(/<img class="man3d__img"[^>]*>/g)].map((m) => m[0]);
    assert.ok(imgs.length >= 5, `solo ${imgs.length} páginas`);
    for (const img of imgs) {
      const src = img.match(/src="([^"]+)"/)[1];
      assert.ok(existsSync(join(raiz, "dist", src)), `no existe dist/${src}`);
      assert.match(img, /loading="lazy"/);
      assert.match(img, /alt=""/);
    }
    assert.match(bloque, /<h3[^>]*>[\s\S]*lang="es"[\s\S]*lang="en"[\s\S]*<\/h3>/);
    assert.match(bloque, /<p class="man3d__text" lang="es">/);
    assert.match(bloque, /<p class="man3d__text" lang="en">/);
  });
}

test("boot.js monta el manual y con movimiento reducido se queda quieto", () => {
  const boot = readFileSync(join(raiz, "src", "scripts", "boot.js"), "utf8");
  assert.match(boot, /mount\(\(\) => initManual3D\(gsap, ScrollTrigger\)\)/);
  const js = readFileSync(join(raiz, "src", "scripts", "scenes", "manual3d.js"), "utf8");
  assert.match(js, /mv:motion/);
  const css = readFileSync(join(raiz, "src", "styles", "case.css"), "utf8");
  assert.match(css, /html\[data-motion="reduced"\] \.man3d:not\(\.is-tap\) \.man3d__page/);
});
