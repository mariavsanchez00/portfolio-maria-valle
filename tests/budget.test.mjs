import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { raiz } from "./helpers/html.mjs";
import { todas } from "./helpers/paginas.mjs";

const dist = join(raiz, "dist");
const KB = 1024;

function* archivos(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) yield* archivos(p);
    else yield p;
  }
}

const jsDeLaWeb = () => [...archivos(join(dist, "_astro"))].filter((p) => p.endsWith(".js"));

test("presupuesto: el JavaScript de la web pesa menos de 150 KB comprimido", () => {
  const total = jsDeLaWeb().reduce((suma, p) => suma + gzipSync(readFileSync(p)).length, 0);
  assert.ok(total > 20 * KB, `¿se ha compilado el JavaScript? ${total} bytes`);
  assert.ok(total < 150 * KB, `JavaScript gzip: ${(total / KB).toFixed(1)} KB (máximo 150 KB)`);
});

test("presupuesto: la portada pesa menos de 120 KB y ninguna página llega a 200 KB", () => {
  const portada = statSync(join(dist, "index.html")).size;
  assert.ok(portada < 120 * KB, `dist/index.html: ${(portada / KB).toFixed(1)} KB (máximo 120 KB)`);
  for (const p of todas) {
    const peso = statSync(join(dist, `${p}.html`)).size;
    assert.ok(peso < 200 * KB, `${p}.html: ${(peso / KB).toFixed(1)} KB`);
  }
});

test("ningún JavaScript ni hoja de estilo de terceros se referencia en dist: todo se sirve desde la propia web", () => {
  const externo = /^(?:https?:)?\/\//i;
  for (const p of todas) {
    const html = readFileSync(join(dist, `${p}.html`), "utf8");
    for (const m of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/gi)) assert.ok(!externo.test(m[1]), `${p}: script externo ${m[1]}`);
    for (const m of html.matchAll(/<link\b[^>]*\brel="(?:stylesheet|preload|modulepreload)"[^>]*\bhref="([^"]+)"/gi)) assert.ok(!externo.test(m[1]), `${p}: recurso externo ${m[1]}`);
  }
  // En el JavaScript: ningún script, hoja de estilo o módulo se pide a otro origen (la analítica de Vercel es una ruta propia).
  for (const f of jsDeLaWeb()) {
    const js = readFileSync(f, "utf8");
    assert.doesNotMatch(js, /\.src\s*=\s*["']https?:/, `${f}: asigna un script externo`);
    assert.doesNotMatch(js, /import\(\s*["']https?:/, `${f}: importa un módulo externo`);
    assert.doesNotMatch(js, /fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr|unpkg\.com|cdnjs\.cloudflare/, `${f}: apunta a un CDN o a Google Fonts`);
  }
});

test("de GSAP solo entran el núcleo, ScrollTrigger, CustomEase y SplitText, y el resto del JavaScript es de la propia web", () => {
  const importados = new Set();
  for (const f of [...archivos(join(raiz, "src", "scripts"))].filter((p) => p.endsWith(".js"))) {
    for (const m of readFileSync(f, "utf8").matchAll(/from\s+["'](gsap(?:\/[\w]+)?|lenis)["']/g)) importados.add(m[1]);
  }
  assert.deepEqual([...importados].sort(), ["gsap", "gsap/CustomEase", "gsap/ScrollTrigger", "gsap/SplitText", "lenis"]);
});

test("el CSS de la web pesa menos de 80 KB comprimido", () => {
  const css = [...archivos(join(dist, "_astro"))].filter((p) => p.endsWith(".css")).reduce((suma, p) => suma + gzipSync(readFileSync(p)).length, 0);
  assert.ok(css < 80 * KB, `CSS gzip: ${(css / KB).toFixed(1)} KB`);
});
