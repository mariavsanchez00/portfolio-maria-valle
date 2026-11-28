import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { raiz, leerDist } from "./helpers/html.mjs";
import { seccionActiva } from "../src/scripts/scenes/case-page.js";

test("seccionActiva: la última sección cuyo borde superior ya pasó la línea de lectura", () => {
  assert.equal(seccionActiva([0, 800, 1600], 0, 120), 0);
  assert.equal(seccionActiva([0, 800, 1600], 700, 120), 1);
  assert.equal(seccionActiva([0, 800, 1600], 5000, 120), 2);
  assert.equal(seccionActiva([400, 800], 0, 120), 0);
  assert.equal(seccionActiva([], 300, 120), 0);
});

test("el índice de un caso sale sin parte activa: la marca el script", () => {
  const indice = leerDist("kroma-living").match(/<nav class="case-toc"[\s\S]*?<\/nav>/)[0];
  assert.doesNotMatch(indice, /aria-current|is-on/);
});

test("boot.js monta la escena del caso", () => {
  const boot = readFileSync(join(raiz, "src", "scripts", "boot.js"), "utf8");
  assert.match(boot, /import \{ initCasePage \} from "\.\/scenes\/case-page\.js"/);
  assert.match(boot, /mount\(\(\) => initCasePage\(gsap, ScrollTrigger\)\)/);
});

test("las piezas solo se anclan con pantalla ancha y alta, puntero fino y movimiento completo", () => {
  const js = readFileSync(join(raiz, "src", "scripts", "scenes", "case-page.js"), "utf8");
  assert.match(js, /\(min-width: 820px\) and \(min-height: 640px\) and \(pointer: fine\)/);
  assert.match(js, /mv:motion/);
});
