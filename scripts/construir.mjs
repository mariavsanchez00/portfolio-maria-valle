// Prepara la carpeta dist/ que publica Vercel.
//
// Copia solo lo que forma parte de la web (páginas, estilos, script, fuentes, assets y la demo de Melendo) y
// deja fuera las notas del proyecto (CLAUDE.md, PRODUCT.md, DESIGN.md, LICENCIAS.md), los scripts, los datos
// legales en bruto y las carpetas de herramientas (.claude, .impeccable). Después comprueba que todo archivo
// al que enlaza una página o una hoja de estilos existe en dist/.
//
//   node scripts/construir.mjs

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(raiz, "dist");

const ficherosRaiz = new Set([".html", ".css"]);
const ficherosSueltos = new Set(["site.js"]);
const carpetas = ["assets", "fonts", "melendo-web"];

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

for (const nombre of readdirSync(raiz)) {
  const ruta = join(raiz, nombre);
  if (!statSync(ruta).isFile()) continue;
  if (ficherosRaiz.has(extname(nombre).toLowerCase()) || ficherosSueltos.has(nombre)) cpSync(ruta, join(dist, nombre));
}
for (const c of carpetas) {
  const origen = join(raiz, c);
  if (existsSync(origen)) cpSync(origen, join(dist, c), { recursive: true });
  else console.warn(`AVISO: no existe la carpeta ${c}/`);
}

function* archivos(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) yield* archivos(p);
    else yield p;
  }
}

const faltan = []; // existen en el origen pero se han quedado fuera de dist/: es un error
const rotas = []; // ya no existían en el origen: errores previos de la web, solo se avisa
const comprobar = (desde, destino) => {
  let ref = destino.trim();
  if (!ref || /^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(ref)) return; // https:, mailto:, data:, #ancla…
  if (ref.startsWith("/_vercel/")) return; // lo añade Vercel al servir
  if (ref.includes("{{")) return; // marcador de plantilla, no una ruta
  ref = ref.split("#")[0].split("?")[0];
  if (!ref) return;
  ref = decodeURIComponent(ref);
  const objetivo = ref.startsWith("/") ? join(dist, ref) : resolve(dirname(desde), ref);
  if (existsSync(objetivo) || existsSync(objetivo + ".html")) return;
  const enOrigen = join(raiz, relative(dist, objetivo));
  (existsSync(enOrigen) || existsSync(enOrigen + ".html") ? faltan : rotas).push(`${relative(dist, desde)} → ${destino}`);
};

for (const f of archivos(dist)) {
  const ext = extname(f).toLowerCase();
  if (ext === ".html") {
    const html = readFileSync(f, "utf8");
    for (const m of html.matchAll(/\b(?:href|src|poster|data-src)="([^"]*)"/g)) comprobar(f, m[1]);
    for (const m of html.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) comprobar(f, m[1]);
  } else if (ext === ".css") {
    const css = readFileSync(f, "utf8");
    for (const m of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) comprobar(f, m[1]);
  }
}

if (rotas.length) {
  console.warn(`AVISO: ${new Set(rotas).size} referencias apuntan a archivos que tampoco existen en el proyecto (ya estaban rotas):`);
  for (const x of [...new Set(rotas)].slice(0, 40)) console.warn("  " + x);
}
if (faltan.length) {
  console.error(`ERROR: ${new Set(faltan).size} referencias apuntan a archivos del proyecto que han quedado fuera de dist/:`);
  for (const x of [...new Set(faltan)].slice(0, 40)) console.error("  " + x);
  process.exit(1);
}
const total = [...archivos(dist)].length;
console.log(`dist/ listo: ${total} archivos, ninguna referencia queda fuera.`);
