import { test } from "node:test";
import assert from "node:assert/strict";
import { countText, countValue } from "../src/scripts/reveal.js";
import { leerDist } from "./helpers/html.mjs";
import { cssDeDist, todas } from "./helpers/paginas.mjs";
import { nombraClase, reglas } from "./helpers/dom.mjs";

test("countValue: de 0 al objetivo según el progreso, redondeado", () => {
  assert.equal(countValue(450, 0.5), 225);
  assert.equal(countValue(15, 1), 15);
  assert.equal(countValue(4.9, 1, 1), 4.9);
  assert.equal(countValue(4.9, 0.5, 1), 2.5);
  assert.equal(countValue(15, 0), 0);
});

test("countValue: el progreso se limita a 0..1", () => {
  assert.equal(countValue(450, -1), 0);
  assert.equal(countValue(450, 3), 450);
});

test("countText: cuenta cada número del texto y deja intacto el resto", () => {
  assert.equal(countText("+15", 1, "es"), "+15");
  assert.equal(countText("+15", 0, "es"), "+0");
  assert.equal(countText("4 + 1", 0.5, "es"), "2 + 1");
  assert.equal(countText("5–10", 0.5, "es"), "3–5");
  assert.equal(countText("5–10", 1, "es"), "5–10");
});

test("countText respeta los separadores de cada idioma (miles y decimales)", () => {
  assert.equal(countText("+4.000 km", 1, "es"), "+4.000 km");
  assert.equal(countText("+4.000 km", 0.5, "es"), "+2.000 km");
  assert.equal(countText("4,9 / 5", 1, "es"), "4,9 / 5");
  assert.equal(countText("4,9 / 5", 0, "es"), "0,0 / 0");
  assert.equal(countText("4,000 km", 0.5, "en"), "2,000 km");
  assert.equal(countText("4.9 / 5", 1, "en"), "4.9 / 5");
  assert.equal(countText("1.250.000", 0.5, "es"), "625.000");
});

test("countText: si el texto no tiene números lo devuelve igual", () => {
  assert.equal(countText("sin cifras", 0.5, "es"), "sin cifras");
});

const VALORES = ["lines", "clip", "count", "fade"];

test("data-reveal solo toma valores conocidos y los textos «lines» no llevan idiomas dentro", () => {
  for (const p of todas) {
    const html = leerDist(p);
    for (const m of html.matchAll(/data-reveal="([^"]*)"/g)) assert.ok(VALORES.includes(m[1]), `${p}: data-reveal="${m[1]}"`);
    for (const m of html.matchAll(/<(\w+)\b[^>]*data-reveal="lines"[^>]*>([\s\S]*?)<\/\1>/g)) {
      assert.doesNotMatch(m[2], /\blang="/, `${p}: un «lines» (${m[1]}) contiene elementos con lang`);
    }
  }
});

test("la portada usa el sistema de apariciones: líneas, wordmark que se destapa y tres cifras que cuentan", () => {
  const portada = leerDist("index");
  const cuenta = (valor) => (portada.match(new RegExp(`data-reveal="${valor}"`, "g")) ?? []).length;
  assert.ok(cuenta("lines") >= 7, `líneas: ${cuenta("lines")}`);
  assert.match(portada, /<img[^>]*class="hero__wordmark[^"]*"[^>]*data-reveal="clip"|<img[^>]*data-reveal="clip"[^>]*class="hero__wordmark/);
  assert.equal(cuenta("count"), 3);
  for (const clase of ["hero__sub", "hero__tag", "hero__role", "hero__wordmark"]) {
    assert.doesNotMatch(portada, new RegExp(`class="[^"]*\\b${clase}\\b[^"]*\\breveal\\b`), `${clase} no debe seguir con la clase reveal antigua`);
  }
});

test("el CSS esconde lo que aún no ha entrado solo con JavaScript y lo deja todo visible en modo reducido o si falla el script", () => {
  const lista = reglas(cssDeDist());
  const oculta = lista.filter((r) => r.selectores.some((s) => /\.mvjs\s+\[data-reveal/.test(s)));
  assert.ok(oculta.some((r) => r.decl.opacity === "0"), "sin estado inicial opacity:0 bajo .mvjs");
  assert.ok(oculta.some((r) => /inset/.test(r.decl["clip-path"] ?? "")), "sin estado inicial de clip-path bajo .mvjs");
  const visible = (patron) => lista.filter((r) => r.selectores.some((s) => patron.test(s)) && /^1/.test(r.decl.opacity ?? ""));
  assert.ok(visible(/\[data-motion=["']?reduced["']?\]\s+\[data-reveal\]/).length > 0, "modo reducido sin [data-reveal] visible");
  assert.ok(visible(/html\.mv-failed\s+\[data-reveal\]/).length > 0, "sin red de seguridad html.mv-failed");
  assert.ok(visible(/\[data-reveal\]\[data-revealed\]/).length > 0, "sin estado final [data-revealed]");
  assert.ok(!nombraClase(oculta.flatMap((r) => r.selectores), "reveal"), "el estado inicial no debe tocar la clase reveal antigua");
});
