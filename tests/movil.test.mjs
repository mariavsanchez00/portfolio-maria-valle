import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { raiz, leerDist } from "./helpers/html.mjs";
import { destacados } from "../src/data/casos.js";
import { medidas } from "../src/lib/medidas.js";
import { estadoManual, progresoDeHoja, PASADA } from "../src/scripts/scenes/manual3d.js";

const css = (n) => readFileSync(join(raiz, "src", "styles", n), "utf8").replace(/\s+/g, " ");
const movil = (hoja) => {
  const i = hoja.indexOf("@media (max-width:820px)");
  assert.ok(i >= 0, "no hay bloque para móvil");
  return hoja.slice(i, hoja.indexOf("@media", i + 10) > 0 ? hoja.indexOf("@media", i + 10) : undefined);
};

test("en móvil la columna del caso no crece con el índice en una fila: la página no desborda", () => {
  const m = movil(css("case.css"));
  assert.match(m, /\.case-body\{grid-template-columns:minmax\(0,1fr\)\}/);
  assert.match(css("case.css"), /\.case-toc\{[^}]*min-width:0/);
});

test("los carruseles (portada, piezas y sistema) dejan margen a la izquierda al encajar cada elemento", () => {
  assert.match(css("scenes.css"), /\.work__viewport\{[^}]*scroll-padding-inline:/);
  assert.match(css("case.css"), /\.case-pieces__viewport\{[^}]*scroll-padding-inline:/);
  assert.match(movil(css("case.css")), /\.case-system\{[^}]*scroll-padding-inline:/);
});

test("en móvil «El sistema» es un carrusel horizontal con snap, como «Las piezas»", () => {
  const m = movil(css("case.css"));
  assert.match(m, /\.case-system\{[^}]*display:flex[^}]*overflow-x:auto[^}]*scroll-snap-type:x mandatory/);
  assert.match(m, /\.case-system__item\{[^}]*flex:0 0 [^;]+;[^}]*scroll-snap-align:start/);
});

for (const caso of destacados()) {
  test(`${caso.slug}: ninguna imagen de pieza o del sistema se estira por encima de su tamaño real`, () => {
    const html = leerDist(caso.slug);
    for (const [li, w, h] of html.matchAll(/<li class="piece[^"]*" style="--r:(\d+)\/(\d+)[^"]*"[\s\S]*?<\/li>/g)) {
      const src = li.match(/(?:poster|src)="(assets\/[^"]+\.(?:webp|png))"/)[1];
      const m = medidas(src);
      if (m.alto < 600) assert.match(li, /class="piece is-small"/, `${src} (${m.ancho}×${m.alto}) debería ir en pequeño`);
      if (li.includes("is-small")) {
        assert.match(li, new RegExp(`--nat-w:${m.ancho}px;--nat-h:${m.alto}px`), src);
      } else {
        assert.equal(`${w}/${h}`, `${m.ancho}/${m.alto}`, src);
      }
    }
    for (const [img, src] of html.matchAll(/<div class="case-system__swatch"><img src="([^"]+)"[^>]*>/g)) {
      if (src.endsWith(".svg")) continue; // vectorial: no se pixela
      const m = medidas(src);
      assert.match(img, new RegExp(`--nat-w:${m.ancho}px;--nat-h:${m.alto}px`), src);
    }
  });

  test(`${caso.slug}: cada vídeo de las piezas tiene un botón para verlo en grande, en los dos idiomas`, () => {
    const html = leerDist(caso.slug);
    for (const [li] of html.matchAll(/<li class="piece[^"]*"[^>]*>[\s\S]*?<\/li>/g)) {
      if (!/<video/.test(li)) continue;
      const boton = li.match(/<button class="piece__zoom"[^>]*>[\s\S]*?<\/button>/)?.[0];
      assert.ok(boton, "falta el botón de ampliar");
      assert.match(boton, /type="button"/);
      assert.match(boton, /data-src-es="assets\/[^"]+\.mp4"/);
      assert.match(boton, /data-src-en="assets\/[^"]+\.mp4"/);
      assert.match(boton, /lang="es"[\s\S]*lang="en"/);
    }
  });
}

test("las piezas marcadas como logo (el isotipo de Kroma) van en la casilla pequeña aunque la imagen sea grande", () => {
  const html = leerDist("kroma-living");
  assert.match(html, /<li class="piece is-small" style="--r:4\/5;--nat-w:\d+px;--nat-h:\d+px">[\s\S]*?kroma-iso\.webp/);
  assert.ok(medidas("assets/logofolio/kroma-iso.webp").ancho >= 1000, "el isotipo de Kroma debe estar en alta");
});

test("todas las piezas tienen la misma altura y nada se recorta: la imagen o el vídeo caben enteros", () => {
  const c = css("case.css");
  assert.match(c, /\.piece__media\{[^}]*height:var\(--ph\)/);
  assert.match(c, /\.piece__media img,\.piece__media video\{[^}]*object-fit:contain/);
});

test("en móvil la caja se queda en pantalla mientras gira y se abre (se ancla el escenario)", () => {
  const js = readFileSync(join(raiz, "src", "scripts", "scenes", "box3d.js"), "utf8");
  assert.match(js, /trigger: escenario, start: "center center"[^)]*pin: true/);
});

test("boot.js monta el visor de vídeos, que usa un diálogo con controles y sonido", () => {
  const boot = readFileSync(join(raiz, "src", "scripts", "boot.js"), "utf8");
  assert.match(boot, /mount\(\(\) => initLightbox\(\)\)/);
  const js = readFileSync(join(raiz, "src", "scripts", "lightbox.js"), "utf8");
  assert.match(js, /showModal\(\)/);
  assert.match(js, /controls = true/);
  assert.match(js, /muted = false/);
});

test("progresoDeHoja deja a la vista exactamente la hoja pedida", () => {
  for (let k = 0; k < 7; k++) {
    const a = estadoManual(progresoDeHoja(k, 7), 7);
    assert.equal(a.filter((g) => g === PASADA).length, k, `hoja ${k}`);
    assert.ok(a.every((g) => g === 0 || g === PASADA), `hoja ${k}: alguna a medias`);
  }
});

test("en móvil y con movimiento reducido el manual se pasa con botones, no con el scroll", () => {
  const html = leerDist("kroma-living");
  const nav = html.match(/<div class="man3d__nav">[\s\S]*?<\/div>/)?.[0];
  assert.ok(nav, "faltan los botones del manual");
  assert.equal((nav.match(/<button type="button"/g) ?? []).length, 2);
  assert.match(nav, /lang="es"[\s\S]*lang="en"/);
  const js = readFileSync(join(raiz, "src", "scripts", "scenes", "manual3d.js"), "utf8");
  assert.match(js, /is-tap/);
  assert.match(js, /touchend|pointerup/);
});
