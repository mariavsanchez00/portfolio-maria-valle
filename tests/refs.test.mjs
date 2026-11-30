import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { raiz } from "./helpers/html.mjs";

const dist = join(raiz, "dist");

function* archivos(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) yield* archivos(p);
    else yield p;
  }
}

const ignorada = (ref) => /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(ref) || ref.startsWith("/_vercel/") || ref.includes("{{");

/** Rutas rotas desde antes de la migración: se avisan, no fallan. */
const conocida = (origen, destino) => destino.endsWith("fonts/tan-pearl.otf") || origen.startsWith("melendo-web/");

function referencias(texto, tipo) {
  const re = tipo === "html" ? /\b(?:href|src|poster|data-src)="([^"]+)"|url\(\s*["']?([^"')]+?)["']?\s*\)/gi : /url\(\s*["']?([^"')]+?)["']?\s*\)/gi;
  return [...texto.matchAll(re)].map((m) => (m[1] ?? m[2]).trim()).filter((r) => r && !ignorada(r));
}

test("todo lo que enlazan las páginas y las hojas de estilo de dist existe en dist", (t) => {
  const rotas = [];
  const avisos = [];
  let comprobadas = 0;
  for (const archivo of archivos(dist)) {
    const ext = archivo.slice(archivo.lastIndexOf(".")).toLowerCase();
    if (ext !== ".html" && ext !== ".css") continue;
    const origen = relative(dist, archivo).replaceAll("\\", "/");
    for (const ref of referencias(readFileSync(archivo, "utf8"), ext === ".html" ? "html" : "css")) {
      const limpia = decodeURIComponent(ref.split(/[?#]/)[0]);
      if (!limpia) continue;
      const destino = limpia.startsWith("/") ? join(dist, limpia) : resolve(dirname(archivo), limpia);
      comprobadas++;
      // Direcciones limpias (cleanUrls de Vercel): «trabajo» es dist/trabajo.html y «./» es dist/index.html.
      const candidatos = [destino, `${destino}.html`, join(destino, "index.html")];
      if (candidatos.some((c) => existsSync(c) && !statSync(c).isDirectory())) continue;
      const nombre = relative(dist, destino).replaceAll("\\", "/");
      (conocida(origen, nombre) ? avisos : rotas).push(`${origen} → ${ref}`);
    }
  }
  for (const a of avisos) t.diagnostic(`AVISO (ya estaba rota): ${a}`);
  assert.ok(comprobadas > 500, `solo se comprobaron ${comprobadas} referencias`);
  assert.deepEqual(rotas, []);
});
