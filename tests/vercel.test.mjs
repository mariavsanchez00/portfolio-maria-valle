import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { raiz } from "./helpers/html.mjs";

test("vercel.json fija la compilación con Astro y publica dist/, sin depender de los ajustes del proyecto en Vercel", () => {
  const cfg = JSON.parse(readFileSync(join(raiz, "vercel.json"), "utf8"));
  assert.equal(cfg.framework, "astro");
  assert.equal(cfg.buildCommand, "npm run build");
  assert.equal(cfg.outputDirectory, "dist");
});

test("vercel.json usa direcciones limpias (sin .html) y las redirecciones antiguas llevan a ellas, con y sin .html", () => {
  const cfg = JSON.parse(readFileSync(join(raiz, "vercel.json"), "utf8"));
  assert.equal(cfg.cleanUrls, true);
  const fuentes = new Set(cfg.redirects.map((r) => r.source));
  for (const r of cfg.redirects) {
    assert.doesNotMatch(r.destination, /\.html$/, `${r.source} → ${r.destination}`);
    if (r.source.endsWith(".pdf")) continue; // un archivo no tiene versión con y sin .html
    const gemela = r.source.endsWith(".html") ? r.source.slice(0, -5) : `${r.source}.html`;
    assert.ok(fuentes.has(gemela), `falta la redirección gemela de ${r.source}`);
  }
});
