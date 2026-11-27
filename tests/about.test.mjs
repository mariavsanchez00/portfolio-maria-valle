import { test } from "node:test";
import assert from "node:assert/strict";
import { litWords } from "../src/scripts/scenes/about.js";
import { leerDist } from "./helpers/html.mjs";
import { cssDeDist, todas } from "./helpers/paginas.mjs";
import { reglas, resolver, variablesRaiz } from "./helpers/dom.mjs";
import { contraste } from "./helpers/contraste.mjs";

test("litWords: cuántas palabras están iluminadas según el progreso", () => {
  assert.equal(litWords(0.5, 10), 5);
  assert.equal(litWords(1.4, 10), 10);
  assert.equal(litWords(-1, 10), 0);
  assert.equal(litWords(0, 10), 0);
  assert.equal(litWords(1, 10), 10);
  assert.equal(litWords(0.26, 10), 3);
});

test("el titular de «Sobre mí» de la portada se ilumina palabra a palabra (uno por idioma) y las cifras cuentan", () => {
  const html = leerDist("index");
  const titulares = [...html.matchAll(/<h2[^>]*class="about__title[^"]*"[^>]*>/g)].map((m) => m[0]);
  assert.equal(titulares.length, 2);
  for (const t of titulares) assert.match(t, /data-lit="words"/);
  assert.equal((html.match(/data-reveal="count"/g) ?? []).length, 3);
});

test("el contacto de todas las páginas usa el sistema de apariciones y ya no la aparición antigua", () => {
  for (const p of todas) {
    const html = leerDist(p);
    const contacto = html.match(/<section[^>]*id="contacto"[\s\S]*?<\/section>/)?.[0];
    assert.ok(contacto, `${p} sin contacto`);
    assert.doesNotMatch(contacto, /class="contact reveal/, `${p}: el contacto sigue con la aparición antigua`);
    const titulos = [...contacto.matchAll(/<h2[^>]*class="contact__title"[^>]*>/g)].map((m) => m[0]);
    assert.equal(titulos.length, 2, `${p}: títulos del contacto`);
    for (const t of titulos) assert.match(t, /data-reveal="lines"/, `${p}: el título del contacto debe entrar con líneas`);
    assert.match(contacto, /class="contact__actions"[^>]*data-reveal="fade"|data-reveal="fade"[^>]*class="contact__actions"/, `${p}: los botones entran con fundido`);
    assert.match(contacto, /data-tone="ink"/, `${p}: el contacto va en índigo`);
  }
});

const css = cssDeDist();
const lista = reglas(css);
const vars = variablesRaiz(lista);

test("palabras sin iluminar y iluminadas se leen en papel (4,5:1 las dos) y el titular grande del contacto crece", () => {
  const sinLuz = lista.find((r) => r.selectores.some((s) => /\.about__title\.is-lit-ready\s+\.lit-word$/.test(s)));
  const conLuz = lista.find((r) => r.selectores.some((s) => /\.about__title\.is-lit-ready\s+\.lit-word\.is-lit$/.test(s)));
  assert.ok(sinLuz && conLuz, "faltan los estilos de las palabras");
  for (const r of [sinLuz, conLuz]) {
    const color = resolver(r.decl.color ?? "", vars);
    assert.match(color, /^#[0-9a-f]{6}$/i, `color ${color}`);
    assert.ok(contraste(color, "#FAF8F3") >= 4.5, `${color} sobre papel: ${contraste(color, "#FAF8F3").toFixed(2)}`);
  }
  assert.notEqual(resolver(sinLuz.decl.color, vars).toLowerCase(), resolver(conLuz.decl.color, vars).toLowerCase(), "iluminar debe cambiar el color");
  const titulo = lista.find((r) => r.selectores.includes(".contact__title"));
  assert.match(titulo?.decl["font-size"] ?? "", /clamp\(/);
});

test("el contacto no lleva el patrón de letras de fondo y sus botones son rectangulares", () => {
  const patron = lista.find((r) => r.selectores.includes(".contact__pattern"));
  assert.equal(patron?.decl.display, "none");
  const radios = [...resolver(lista.find((r) => r.selectores.includes(".btn"))?.decl["border-radius"] ?? "", vars).matchAll(/(\d+)px/g)].map((m) => Number(m[1]));
  assert.ok(radios.length && radios.every((n) => n <= 4), `radio de .btn: ${radios}`);
});
