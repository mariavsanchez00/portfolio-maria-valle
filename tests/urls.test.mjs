import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(fileURLToPath(new URL("..", import.meta.url)), "dist");

import { fichas } from "./helpers/paginas.mjs";
const esperadas = ["index", "trabajo", "sobre-mi", ...fichas, "aviso-legal", "privacidad", "cookies"].map((n) => `${n}.html`);

function* archivos(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) yield* archivos(p);
    else yield p;
  }
}

test("dist contiene cada URL pública con su .html", () => {
  for (const f of esperadas) assert.ok(existsSync(join(dist, f)), `falta dist/${f}`);
});

test("ninguna página sale como carpeta/index.html salvo la portada", () => {
  const extra = [...archivos(dist)]
    .map((p) => relative(dist, p).replaceAll("\\", "/"))
    .filter((p) => p.endsWith("/index.html") && !p.startsWith("melendo-web/") && !p.startsWith("assets/"));
  assert.deepEqual(extra, []);
});

test("las fichas fusionadas ya no se publican (redirigen desde vercel.json)", async () => {
  const { fusionadas } = await import("./helpers/paginas.mjs");
  for (const f of fusionadas) assert.ok(!existsSync(join(dist, `${f}.html`)), `dist/${f}.html sigue existiendo`);
});
