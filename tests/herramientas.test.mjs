import { test } from "node:test";
import assert from "node:assert/strict";
import { leerDist } from "./helpers/html.mjs";
import { destacados } from "../src/data/casos.js";

// Las herramientas de cada caso, recuperadas de sus fichas anteriores (tests/legacy/). Melendo no las tenía.
// Figma en Kroma y ArrayGo: las webs las diseñó María en Figma (2 de diciembre de 2026).
const ESPERADAS = {
  "kroma-living": "Illustrator · InDesign · Figma · Claude · Vercel · GitHub",
  "residencial-bora": "Illustrator · InDesign · Canva · WordPress",
  "blink-malaga": "Figma · WordPress · Canva · Illustrator · Metricool",
  arraygo: "Illustrator · InDesign · Figma · Canva · Claude · Vercel · GitHub",
  "consultora-inmobiliaria": "InDesign · Illustrator · Canva · Claude · Metricool",
};

for (const caso of destacados()) {
  test(`${caso.slug}: la portada del caso dice con qué herramientas se hizo`, () => {
    const esperada = ESPERADAS[caso.slug];
    assert.equal(caso.herramientas ?? undefined, esperada);
    const facts = leerDist(caso.slug).match(/<dl class="case-facts"[\s\S]*?<\/dl>/)[0];
    if (esperada) {
      assert.match(facts, /<dt><span lang="es">Herramientas<\/span><span lang="en">Tools<\/span><\/dt>/);
      assert.ok(facts.includes(`<dd>${esperada}</dd>`), facts);
    } else assert.doesNotMatch(facts, /Herramientas/);
  });
}
