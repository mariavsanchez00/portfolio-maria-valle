import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { activeIndex, nextExample, ringPositions } from "../src/scripts/scenes/discipline-ring.js";
import { DISCIPLINAS } from "../src/data/disciplinas.js";
import { leerDist, leerLegacy, raiz } from "./helpers/html.mjs";
import { cssDeDist } from "./helpers/paginas.mjs";
import { reglas } from "./helpers/dom.mjs";

const cerca = (a, b, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} no está cerca de ${b}`);

test("ringPositions: el primer elemento arranca arriba y el último es el que queda a la izquierda", () => {
  const pos = ringPositions({ n: 5, progress: 0, cx: 0, cy: 0, r: 100 });
  assert.equal(pos.length, 5);
  cerca(pos[0].angle, (3 * Math.PI) / 2);
  cerca(pos[0].x, 0);
  cerca(pos[0].y, -100);
  assert.equal(activeIndex(pos), 4);
});

test("ringPositions: gira con el progreso (0,82 vueltas por defecto) y los ángulos quedan en [0, 2π)", () => {
  const pos = ringPositions({ n: 5, progress: 0.5, cx: 10, cy: 20, r: 50 });
  cerca(pos[0].angle, 0.32 * Math.PI);
  cerca(pos[0].x, 10 + 50 * Math.cos(0.32 * Math.PI));
  cerca(pos[0].y, 20 + 50 * Math.sin(0.32 * Math.PI));
  for (const p of [0, 0.3, 0.77, 1, 4]) {
    for (const { angle } of ringPositions({ n: 7, progress: p, cx: 0, cy: 0, r: 1, turns: 1.5 })) assert.ok(angle >= 0 && angle < 2 * Math.PI, `ángulo ${angle}`);
  }
});

test("activeIndex: manda el elemento más cercano al lado izquierdo (π) y recorre las cinco disciplinas", () => {
  // Con 5 elementos y 0,82 vueltas, el elemento 2 llega a la izquierda con este progreso.
  const p = (Math.PI + Math.PI / 2 - (2 / 5) * 2 * Math.PI) / (2 * Math.PI * 0.82);
  assert.equal(activeIndex(ringPositions({ n: 5, progress: p, cx: 0, cy: 0, r: 100 })), 2);
  const vistos = new Set();
  for (let i = 0; i <= 100; i++) vistos.add(activeIndex(ringPositions({ n: 5, progress: i / 100, cx: 0, cy: 0, r: 100 })));
  assert.equal(vistos.size, 5, "durante el recorrido se ilumina cada disciplina");
});

test("nextExample da la vuelta al llegar al último ejemplo", () => {
  assert.equal(nextExample(2, 3), 0);
  assert.equal(nextExample(0, 3), 1);
  assert.equal(nextExample(1, 2), 0);
  assert.equal(nextExample(0, 1), 0);
});

// ---- datos: tienen que coincidir con lo que muestra Trabajo, sin inventar nada
const decodificar = (s) => s.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const bilingue = (html) => {
  const es = html.match(/<span lang="es">([\s\S]*?)<\/span>/)?.[1];
  const en = html.match(/<span lang="en">([\s\S]*?)<\/span>/)?.[1];
  const plano = decodificar(html.replace(/<[^>]+>/g, ""));
  return { es: decodificar(es ?? plano), en: decodificar(en ?? plano) };
};
function tarjetasDeTrabajo() {
  const html = leerDist("trabajo");
  const mapa = new Map();
  for (const m of html.matchAll(/<a[^>]*class="card[\s"][^>]*href="([^"]+)"[^>]*data-cats="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)) {
    const [, href, cats, cuerpo] = m;
    mapa.set(href, {
      cats: cats.split(/\s+/),
      img: cuerpo.match(/<img[^>]*src="([^"]+)"/)?.[1],
      nombre: bilingue(cuerpo.match(/<h2 class="card__name">([\s\S]*?)<\/h2>/)[1]),
      linea: bilingue(cuerpo.match(/<p class="card__stat">([\s\S]*?)<\/p>/)[1]),
    });
  }
  return mapa;
}

test("DISCIPLINAS: las cinco de la portada, en su orden, con el número de proyectos de Trabajo", () => {
  assert.deepEqual(DISCIPLINAS.map((d) => d.slug), ["branding", "web", "campanas", "redes", "print"]);
  const tarjetas = tarjetasDeTrabajo();
  for (const d of DISCIPLINAS) {
    const n = [...tarjetas.values()].filter((t) => t.cats.includes(d.slug)).length;
    assert.equal(d.count, n, `${d.slug}: count ${d.count} frente a ${n} tarjetas`);
  }
  assert.deepEqual(DISCIPLINAS.map((d) => d.count), [5, 7, 5, 4, 2]);
});

test("DISCIPLINAS: cada ejemplo es un caso real de su disciplina, con el nombre, la línea de resultado y la imagen de su tarjeta", () => {
  const tarjetas = tarjetasDeTrabajo();
  for (const d of DISCIPLINAS) {
    assert.ok(d.examples.length >= 2 && d.examples.length <= 3, `${d.slug}: ${d.examples.length} ejemplos`);
    for (const e of d.examples) {
      const t = tarjetas.get(e.href);
      assert.ok(t, `${e.href} no es una tarjeta de Trabajo`);
      assert.ok(t.cats.includes(d.slug), `${e.href} no es de ${d.slug}`);
      assert.equal(e.es, t.nombre.es);
      assert.equal(e.en, t.nombre.en);
      assert.equal(e.lineEs, t.linea.es, `${e.href}: línea en español`);
      assert.equal(e.lineEn, t.linea.en, `${e.href}: línea en inglés`);
      assert.equal(e.img, t.img, `${e.href}: imagen`);
      assert.ok(existsSync(join(raiz, "public", e.img)), `falta public/${e.img}`);
    }
    assert.equal(new Set(d.examples.map((e) => e.href)).size, d.examples.length, `${d.slug}: ejemplos repetidos`);
    assert.ok(d.es && d.en && d.shortEs && d.shortEn, `${d.slug}: faltan nombres`);
  }
});

// ---- marcado de la portada
function categoriasAntiguas() {
  const html = leerLegacy("index");
  return [...html.matchAll(/<a class="cat reveal" href="([^"]+)">([\s\S]*?)<\/a>/g)].map((m) => ({
    href: m[1],
    nombre: bilingue(m[2].match(/<h3 class="cat__name">([\s\S]*?)<\/h3>/)[1]),
    cuenta: bilingue(m[2].match(/<span class="cat__count">([\s\S]*?)<\/span><\/a>?/)?.[1] ?? m[2].match(/<span class="cat__count">([\s\S]*)$/)[1]),
  }));
}

test("la sección «Por disciplina» de la portada es el anillo, en tono índigo, y conserva los nombres y los recuentos de siempre", () => {
  const html = leerDist("index");
  const anillo = html.match(/<section[^>]*class="[^"]*\bring\b[^"]*"[\s\S]*?<\/section>/)?.[0];
  assert.ok(anillo, "no hay sección .ring");
  assert.match(anillo.match(/<section[^>]*>/)[0], /data-tone="ink"/);
  const antiguas = categoriasAntiguas();
  assert.equal(antiguas.length, 5);
  const items = [...anillo.matchAll(/<a[^>]*class="ring__item"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
  assert.equal(items.length, 5);
  items.forEach((m, i) => {
    assert.equal(m[1], antiguas[i].href);
    const texto = m[2];
    assert.ok(texto.includes(antiguas[i].nombre.es) && texto.includes(antiguas[i].nombre.en.replace("&", "&amp;")) || texto.includes(antiguas[i].nombre.en), `nombre de ${m[1]}`);
    assert.ok(texto.includes(antiguas[i].cuenta.es) && texto.includes(antiguas[i].cuenta.en), `recuento de ${m[1]}`);
  });
  assert.doesNotMatch(html, /class="cats"/, "la fila antigua de categorías ya no existe");
});

test("«Sobre mí» de la portada vuelve a papel después del anillo", () => {
  const html = leerDist("index");
  assert.match(html, /<section[^>]*\bid="about"[^>]*data-tone="paper"|<section[^>]*data-tone="paper"[^>]*\bid="about"/);
});

test("sin JavaScript el anillo es una lista legible; con .is-ring pasa a anillo", () => {
  const lista = reglas(cssDeDist());
  const base = lista.find((r) => r.selectores.includes(".ring__list"));
  assert.ok(base, "falta el estilo de la lista");
  assert.notEqual(base.decl.position, "absolute", "por defecto la lista no puede ser un anillo posicionado");
  assert.ok(lista.some((r) => r.selectores.some((s) => /\.ring\.is-ring\s+\.ring__item/.test(s)) && r.decl.position === "absolute"), "con .is-ring los títulos se colocan en el anillo");
});
