import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { circleRadius } from "../src/scripts/transitions.js";
import { leerDist, raiz } from "./helpers/html.mjs";
import { cssDeDist, todas } from "./helpers/paginas.mjs";
import { reglas } from "./helpers/dom.mjs";

test("circleRadius: el radio con el que el círculo cubre la pantalla desde un punto", () => {
  assert.equal(circleRadius({ x: 0, y: 0, width: 1000, height: 800 }), Math.hypot(1000, 800));
  assert.equal(circleRadius({ x: 500, y: 400, width: 1000, height: 800 }), Math.hypot(500, 400));
  assert.equal(circleRadius({ x: 1000, y: 800, width: 1000, height: 800 }), Math.hypot(1000, 800));
  assert.equal(circleRadius({ x: 200, y: 100, width: 1000, height: 800 }), Math.hypot(800, 700));
});

test("todas las páginas usan ClientRouter y mantienen la cabecera, la lente, la capa de color y el velo entre páginas", () => {
  for (const p of todas) {
    const html = leerDist(p);
    assert.match(html, /name="astro-view-transitions-enabled"/, `${p} sin ClientRouter`);
    for (const id of ["tone-bg", "lens", "veil"]) {
      const etiqueta = html.match(new RegExp(`<div[^>]*\\bid="${id}"[^>]*>`))?.[0] ?? "";
      assert.match(etiqueta, /data-astro-transition-persist=/, `${p}: #${id} no persiste`);
    }
    assert.match(html, /<header[^>]*data-astro-transition-persist=/, `${p}: la cabecera no persiste`);
  }
});

test("los nombres de persistencia son iguales en todas las páginas (si no, Astro no puede emparejarlos)", () => {
  const nombres = (p) => [...leerDist(p).matchAll(/data-astro-transition-persist="([^"]+)"/g)].map((m) => m[1]).sort().join("|");
  const base = nombres("index");
  assert.ok(base.length > 0);
  for (const p of todas) assert.equal(nombres(p), base, `${p}`);
});

test("las páginas ya no llevan scripts en línea en su contenido: todo vive en módulos con ciclo de vida", () => {
  for (const p of todas) {
    const main = leerDist(p).match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
    assert.doesNotMatch(main, /<script/, `${p}: script en línea dentro del <main>`);
  }
  for (const f of ["lang", "filters", "videos", "fit-figures", "carousels", "tools-marquee", "live-frames", "legacy-reveal", "header", "lifecycle", "transitions"]) {
    assert.ok(existsSync(join(raiz, "src", "scripts", `${f}.js`)), `falta src/scripts/${f}.js`);
  }
});

test("public/site.js solo conserva el arranque temprano (clase mvjs, red de seguridad, modo e idioma antes de pintar)", () => {
  const js = readFileSync(join(raiz, "public", "site.js"), "utf8");
  assert.ok(js.split("\n").length < 40, `site.js tiene ${js.split("\n").length} líneas`);
  for (const portado of ["filters", "lazyVideos", "playInView", "fitFigures", "applyVideoMode", "heroPattern", "parallax", "reveal("]) {
    assert.ok(!js.includes(portado), `site.js todavía contiene ${portado}`);
  }
  assert.match(js, /mvjs/);
  assert.match(js, /mv-failed/);
});

test("el velo es un círculo recortable que no atrapa el ratón, y la animación por defecto del navegador se apaga", () => {
  const lista = reglas(cssDeDist());
  const velo = lista.filter((r) => r.selectores.includes("#veil"));
  assert.ok(velo.some((r) => r.decl["pointer-events"] === "none"), "el velo no puede capturar el ratón");
  assert.ok(velo.some((r) => /circle\(/.test(r.decl["clip-path"] ?? "")), "el velo empieza como un círculo de radio 0");
  assert.ok(velo.some((r) => /^\d+$/.test(r.decl["z-index"] ?? "") && Number(r.decl["z-index"]) < 9999), "el velo va por debajo de la lente");
  const fundido = lista.filter((r) => r.selectores.some((s) => /::view-transition-(old|new)\(root\)/.test(s)));
  assert.ok(fundido.some((r) => r.decl.animation === "none"), "el fundido por defecto de la transición de vista debe apagarse");
});

test("la analítica de Vercel se carga una sola vez desde boot.js, no con una etiqueta fija que el router volvería a pedir", () => {
  for (const p of todas) assert.doesNotMatch(leerDist(p), /<script[^>]*_vercel\/insights/, `${p}: etiqueta fija de analítica`);
  assert.match(readFileSync(join(raiz, "src", "scripts", "boot.js"), "utf8"), /_vercel\/insights\/script\.js/);
  assert.match(readFileSync(join(raiz, "src", "scripts", "lifecycle.js"), "utf8"), /pageview/);
});
