import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { raiz, leerDist } from "./helpers/html.mjs";
import { encabezados } from "./helpers/dom.mjs";
import { peekPosition } from "../src/scripts/scenes/archive-peek.js";
import { archivo, destacados } from "../src/data/casos.js";

test("peekPosition: la miniatura se centra en la fila y no se sale de la pantalla", () => {
  assert.equal(peekPosition({ rowTop: 400, rowHeight: 60, peekHeight: 200, viewportH: 900 }), 330);
  assert.equal(peekPosition({ rowTop: 10, rowHeight: 60, peekHeight: 200, viewportH: 900 }), 0);
  assert.equal(peekPosition({ rowTop: 850, rowHeight: 60, peekHeight: 200, viewportH: 900 }), 700);
});

const filas = (html) => [...html.matchAll(/<a class="archive__row"[^>]*href="([^"]+)\.html"/g)].map((m) => m[1]);

for (const p of ["index", "trabajo"]) {
  test(`${p}: «Más trabajo» lleva las ocho fichas del archivo en su orden, con miniatura decorativa`, () => {
    const html = leerDist(p);
    assert.deepEqual(filas(html), archivo().map((c) => c.slug));
    assert.match(html, /Más trabajo/);
    assert.match(html, /More work/);
    for (const m of html.matchAll(/<img class="archive__peek"[^>]*>/g)) assert.match(m[0], /alt=""/);
  });

  test(`${p}: los títulos siguen en orden (sin saltos de nivel)`, () => {
    for (const lang of ["es", "en"]) {
      const niveles = encabezados(leerDist(p)).filter((h) => h.lang === null || h.lang === lang).map((h) => h.nivel);
      niveles.forEach((n, i) => i && assert.ok(n <= niveles[i - 1] + 1, `${p} (${lang}): h${niveles[i - 1]} → h${n}`));
    }
  });
}

test("Trabajo lleva los seis destacados en rejilla de tarjetas verticales y ya no tiene filtros", () => {
  const html = leerDist("trabajo");
  const tarjetas = [...html.matchAll(/<a\b[^>]*class="card card--v"[^>]*href="([^"]+)\.html"/g)].map((m) => m[1]);
  assert.deepEqual(tarjetas, destacados().map((c) => c.slug));
  assert.doesNotMatch(html, /class="filters|class="chip/);
  assert.ok(!existsSync(join(raiz, "src", "scripts", "filters.js")));
  assert.doesNotMatch(readFileSync(join(raiz, "src", "scripts", "boot.js"), "utf8"), /initFilters/);
  assert.match(readFileSync(join(raiz, "src", "scripts", "boot.js"), "utf8"), /mount\(\(\) => initArchivePeek\(\)\)/);
});
