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
