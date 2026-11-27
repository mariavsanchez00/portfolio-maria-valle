// De un solo uso: descarga a public/fonts/ las tipografías (OFL) que las fichas de Kroma, La Nucía y Melendo
// cargaban desde Google Fonts, y genera src/styles/brand-fonts.css con sus @font-face apuntando a la propia web.
// Solo se guarda el subconjunto «latin» (cubre el español: acentos, ñ, ¿ y ¡).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const familias = [
  { nombre: "Outfit", archivo: "outfit", query: "family=Outfit:wght@200..500" },
  { nombre: "Montserrat", archivo: "montserrat", query: "family=Montserrat:wght@400..600" },
  { nombre: "MuseoModerno", archivo: "museomoderno", query: "family=MuseoModerno:wght@700" },
];
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

mkdirSync(join(raiz, "public", "fonts"), { recursive: true });
let css = "/* Tipografías de las fichas de Kroma, La Nucía y Melendo, alojadas en la propia web (licencia SIL OFL 1.1). */\n";
for (const f of familias) {
  const hoja = await (await fetch(`https://fonts.googleapis.com/css2?${f.query}&display=swap`, { headers: { "User-Agent": UA } })).text();
  const bloque = [...hoja.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*(@font-face\s*\{[^}]*\})/g)].find((m) => m[1] === "latin");
  if (!bloque) throw new Error(`sin subconjunto latin para ${f.nombre}`);
  const url = bloque[2].match(/url\(([^)]+)\)/)[1];
  const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
  const destino = `${f.archivo}-latin.woff2`;
  writeFileSync(join(raiz, "public", "fonts", destino), buf);
  css += "\n" + bloque[2].replace(/src:\s*url\([^)]+\)\s*format\('woff2'\)/, `src: url("/fonts/${destino}") format("woff2")`) + "\n";
  console.log(f.nombre, buf.length, "bytes");
}
writeFileSync(join(raiz, "src", "styles", "brand-fonts.css"), css, "utf8");
console.log("brand-fonts.css escrito");
