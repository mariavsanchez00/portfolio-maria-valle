import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { raiz } from "./html.mjs";

export const fichas = [
  "kroma-living", "yugo-la-cartuja", "arraygo", "la-nucia-one", "melendo", "marca-en-papel",
  "residencial-gregal", "ride-the-wave", "residencial-bora", "helia", "blink-web", "blink-malaga",
  "redes-consultora-inmobiliaria", "lavidda", "valldaura-66", "unio-madrid",
];
/** Las 19 páginas que existían antes de la migración (y tienen su copia en tests/legacy/). */
export const paginas = ["index", "trabajo", "sobre-mi", ...fichas];
export const legales = ["aviso-legal", "privacidad", "cookies"];
export const todas = [...paginas, ...legales];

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
