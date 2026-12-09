import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { raiz } from "./html.mjs";

/** Las fichas que existían antes del rediseño de casos (tienen su copia en tests/legacy/). */
export const legado = [
  "kroma-living", "yugo-la-cartuja", "arraygo", "la-nucia-one", "melendo", "marca-en-papel",
  "residencial-gregal", "ride-the-wave", "residencial-bora", "helia", "blink-web", "blink-malaga",
  "redes-consultora-inmobiliaria", "lavidda", "valldaura-66", "unio-madrid",
];
/** Fichas que se unieron a otra: ya no existen y redirigen (vercel.json). */
export const fusionadas = ["blink-web", "marca-en-papel", "redes-consultora-inmobiliaria"];
/** Páginas rediseñadas: ya no se comparan con la web anterior (las prueban sus propios tests). */
export const rediseñadas = ["index", "trabajo", "kroma-living", "residencial-bora", "blink-malaga", "arraygo", "melendo", "consultora-inmobiliaria", "en-papel"];
/** Fichas del archivo con la galería rehecha: siguen siendo fichas, pero ya no se comparan con la web anterior. */
export const archivoRehecho = ["ride-the-wave", "yugo-la-cartuja", "residencial-gregal", "valldaura-66", "unio-madrid"];
/** Las fichas publicadas ahora. */
export const fichas = [...legado.filter((f) => !fusionadas.includes(f)), "consultora-inmobiliaria"];
export const paginas = ["index", "trabajo", "sobre-mi", ...fichas];
export const legales = ["aviso-legal", "privacidad", "cookies"];
export const todas = [...paginas, ...legales];
/** Páginas que se siguen comparando con su copia de tests/legacy/. */
export const conParidad = ["index", "trabajo", "sobre-mi", ...legado].filter((p) => !fusionadas.includes(p) && !rediseñadas.includes(p) && !archivoRehecho.includes(p));
/** Todo el CSS de dist/: hojas de `_astro/` y bloques `<style>` de las páginas. */
export function cssDeDist() {
  const dist = join(raiz, "dist");
  let css = "";
  const astro = join(dist, "_astro");
  for (const n of readdirSync(astro)) if (n.endsWith(".css") && statSync(join(astro, n)).isFile()) css += readFileSync(join(astro, n), "utf8") + "\n";
  for (const p of todas) {
    for (const m of readFileSync(join(dist, `${p}.html`), "utf8").matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) css += m[1] + "\n";
  }
  return css;
}
