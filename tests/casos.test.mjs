import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { raiz } from "./helpers/html.mjs";
import { contraste } from "./helpers/contraste.mjs";
import { CASOS, destacados, archivo, siguiente, colorTexto, FASES } from "../src/data/casos.js";

const existe = (src) => existsSync(join(raiz, "public", src.replace(/^\//, "")));
const bilingue = (t, donde) => {
  assert.ok(t && typeof t.es === "string" && t.es.trim(), `${donde}: falta el texto en español`);
  assert.ok(typeof t.en === "string" && t.en.trim(), `${donde}: falta el texto en inglés`);
};

test("los seis destacados, en su orden", () => {
  assert.deepEqual(destacados().map((c) => c.slug), ["kroma-living", "residencial-bora", "blink-malaga", "arraygo", "melendo", "consultora-inmobiliaria"]);
});

test("los nueve del archivo, en su orden", () => {
  assert.deepEqual(archivo().map((c) => c.slug), ["en-papel", "yugo-la-cartuja", "residencial-gregal", "valldaura-66", "unio-madrid", "lavidda", "la-nucia-one", "helia", "ride-the-wave"]);
});

test("el siguiente caso recorre su propio grupo en bucle", () => {
  assert.equal(siguiente("kroma-living").slug, "residencial-bora");
  assert.equal(siguiente("consultora-inmobiliaria").slug, "kroma-living");
  assert.equal(siguiente("yugo-la-cartuja").slug, "residencial-gregal");
  assert.equal(siguiente("ride-the-wave").slug, "en-papel");
  assert.equal(siguiente("en-papel").slug, "yugo-la-cartuja");
});

test("toda imagen de los datos existe en public/", () => {
  for (const c of CASOS) {
    assert.ok(existe(c.portada.src), `${c.slug}: no existe ${c.portada.src}`);
    if (c.portadaHover) assert.ok(existe(c.portadaHover.src), `${c.slug}: no existe ${c.portadaHover.src}`);
    if (c.logo) assert.ok(existe(c.logo.src), `${c.slug}: no existe ${c.logo.src}`);
  }
});

test("cada texto de los datos está en español y en inglés", () => {
  for (const c of CASOS) {
    bilingue(c.portada.alt, `${c.slug} portada.alt`);
    if (c.portadaHover) bilingue(c.portadaHover.alt, `${c.slug} portadaHover.alt`);
    bilingue(c.disciplinas, `${c.slug} disciplinas`);
    bilingue(c.rol, `${c.slug} rol`);
    if (c.sector) bilingue(c.sector, `${c.slug} sector`);
    if (typeof c.nombre !== "string") bilingue(c.nombre, `${c.slug} nombre`);
  }
  for (const f of FASES) {
    bilingue(f.nombre, `fase ${f.id}`);
    bilingue(f.frase, `fase ${f.id} frase`);
  }
});

test("el texto sobre el color de cada marca llega a 4,5:1", () => {
  for (const c of CASOS) {
    const r = contraste(colorTexto(c.colores.fondo), c.colores.fondo);
    assert.ok(r >= 4.5, `${c.slug}: ${r.toFixed(2)}:1 sobre ${c.colores.fondo}`);
  }
});

test("colorTexto elige papel sobre oscuro y tinta sobre claro", () => {
  assert.equal(colorTexto("#000000"), "#FAF8F3");
  assert.equal(colorTexto("#FFF9F2"), "#1A1535");
});

test("ningún dato nombra a la empresa empleadora", () => {
  assert.doesNotMatch(JSON.stringify(CASOS), /activum/i);
});

test("hay seis fases, en el orden de llevar una marca", () => {
  assert.deepEqual(FASES.map((f) => f.id), ["idea", "identidad", "papel", "espacio", "web", "redes"]);
});
