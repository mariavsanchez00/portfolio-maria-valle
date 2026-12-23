import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { raiz, leerDist } from "./helpers/html.mjs";
import { encabezados } from "./helpers/dom.mjs";
import { destacados, siguiente } from "../src/data/casos.js";

const PARTES = ["encargo", "idea", "sistema", "piezas", "resultado"];

for (const [i, caso] of destacados().entries()) {
  const slug = caso.slug;

  test(`${slug}: un solo h1 con el nombre del caso y las cinco partes en orden`, () => {
    const html = leerDist(slug);
    const h1 = encabezados(html).filter((h) => h.nivel === 1);
    // Un h1 por idioma como mucho, y el mismo nombre (o su traducción).
    assert.ok(h1.length >= 1 && h1.length <= 2, `${h1.length} h1`);
    const nombres = typeof caso.nombre === "string" ? [caso.nombre] : [caso.nombre.es, caso.nombre.en];
    for (const h of h1) assert.ok(nombres.includes(h.texto.trim()), `h1 «${h.texto}»`);
    let pos = -1;
    for (const p of PARTES) {
      const m = html.indexOf(`<section id="${p}"`);
      assert.ok(m > pos, `falta o está fuera de orden la sección #${p}`);
      pos = m;
    }
  });

  test(`${slug}: el índice enlaza a las cinco partes, sin parte activa fija`, () => {
    const html = leerDist(slug);
    const indice = html.match(/<nav class="case-toc"[\s\S]*?<\/nav>/);
    assert.ok(indice, "no hay nav.case-toc");
    for (const p of PARTES) assert.match(indice[0], new RegExp(`href="#${p}"`), `el índice no enlaza a #${p}`);
    assert.doesNotMatch(indice[0], /aria-current/);
  });

  test(`${slug}: miga «0${i + 1} de 06» y «siguiente caso» a ${siguiente(slug).slug}`, () => {
    const html = leerDist(slug);
    assert.match(html, new RegExp(`0${i + 1} de 06`));
    assert.match(html, new RegExp(`0${i + 1} of 06`));
    assert.match(html, new RegExp(`<a class="case-next"[^>]*href="${siguiente(slug).slug}"`));
  });

  test(`${slug}: cada texto en español tiene su versión en inglés y cada imagen informativa su alt bilingüe`, () => {
    const html = leerDist(slug);
    const main = html.slice(html.indexOf("<main"), html.indexOf('<section class="wrap" id="contacto"'));
    const es = (main.match(/lang="es"/g) ?? []).length;
    const en = (main.match(/lang="en"/g) ?? []).length;
    assert.equal(es, en, `${es} bloques en español y ${en} en inglés`);
    for (const m of main.matchAll(/<img\b[^>]*>/g)) {
      const img = m[0];
      if (/alt=""/.test(img)) continue;
      assert.match(img, /data-alt-es="[^"]+"/, `img sin data-alt-es: ${img.slice(0, 120)}`);
      assert.match(img, /data-alt-en="[^"]+"/, `img sin data-alt-en: ${img.slice(0, 120)}`);
    }
  });

  test(`${slug}: lleva el bloque de contacto común y los enlaces legales`, () => {
    const html = leerDist(slug);
    assert.match(html, /<section class="wrap" id="contacto" data-tone="ink">/);
    for (const p of ["aviso-legal", "privacidad", "cookies"]) assert.match(html, new RegExp(`href="/?${p}"`));
  });
}

test("las URLs fusionadas y las antiguas redirigen en un solo salto a una página que existe", () => {
  const { redirects } = JSON.parse(readFileSync(join(raiz, "vercel.json"), "utf8"));
  const destino = Object.fromEntries(redirects.map((r) => [r.source, r.destination]));
  assert.equal(destino["/blink-web.html"], "/blink-malaga");
  assert.equal(destino["/marca-en-papel.html"], "/consultora-inmobiliaria");
  assert.equal(destino["/redes-consultora-inmobiliaria.html"], "/consultora-inmobiliaria");
  for (const s of ["/proyectos/activum-en-papel.html", "/proyectos/activum-redes.html", "/activum-en-papel.html", "/activum-redes.html"]) {
    assert.equal(destino[s], "/consultora-inmobiliaria", s);
  }
  const sources = new Set(redirects.map((r) => r.source));
  for (const r of redirects) {
    assert.ok(!sources.has(r.destination), `cadena: ${r.source} → ${r.destination} → …`);
    // Direcciones limpias (cleanUrls): «/kroma-living» se sirve desde dist/kroma-living.html. Un PDF, desde su propia ruta.
    const archivo = r.destination.replace(/^\//, "");
    assert.ok(existsSync(join(raiz, "dist", archivo.endsWith(".pdf") ? archivo : `${archivo}.html`)), `${r.source} lleva a ${r.destination}, que no existe`);
  }
});

test("las cifras con números de los casos completos cuentan al entrar", () => {
  for (const caso of destacados()) {
    const html = leerDist(caso.slug);
    const resultado = html.slice(html.indexOf('<section id="resultado"'));
    for (const m of resultado.matchAll(/<span class="res__n">([\s\S]*?)<\/span><span class="res__l">/g)) {
      for (const s of m[1].matchAll(/<span lang="(es|en)"([^>]*)>([^<]*)<\/span>/g)) {
        if (/\d/.test(s[3])) assert.match(s[2], /data-reveal="count"/, `${caso.slug}: «${s[3]}» no cuenta`);
      }
    }
  }
});

test("«Siguiente caso»: el texto pequeño toma el color del caso, no el gris global de <small>", async () => {
  const { reglas } = await import("./helpers/dom.mjs");
  const { cssDeDist } = await import("./helpers/paginas.mjs");
  const lista = reglas(cssDeDist());
  const regla = lista.find((r) => r.selectores.some((s) => /^\.case-next small$/.test(s.trim())) && r.decl.color);
  assert.ok(regla, "no hay color para .case-next small");
  assert.match(regla.decl.color, /inherit|var\(--n-fg\)/);
});

test("las muestras de color del sistema no llevan texto encima (el código va en la etiqueta)", () => {
  for (const caso of destacados()) {
    const html = leerDist(caso.slug);
    for (const m of html.matchAll(/<div class="case-system__swatch" style="[^"]*">([\s\S]*?)<\/div>/g)) {
      assert.equal(m[1].replace(/<[^>]*>/g, "").trim(), "", `${caso.slug}: texto sobre una muestra de color`);
    }
  }
});
