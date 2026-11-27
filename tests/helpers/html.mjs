import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const raiz = fileURLToPath(new URL("../..", import.meta.url));

/**
 * Deja solo lo que se compara entre la web actual y la de Astro: el `<body>` sin `<script>`,
 * con los espacios colapsados y las entidades `&amp;` como `&`. Con `{ withMain: false }`
 * vacía además el contenido de `<main>`.
 */
export function normalizeBody(html, { withMain = true } = {}) {
  const m = html.match(/<body[\s\S]*<\/body>/i);
  if (!m) throw new Error("sin <body>");
  let b = m[0].replace(/<script\b[\s\S]*?<\/script>/gi, "");
  if (!withMain) b = b.replace(/<main\b[^>]*>[\s\S]*?<\/main>/i, "<main></main>");
  return b
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .replace(/> </g, "><")
    .trim();
}

export const leerDist = (nombre) => readFileSync(join(raiz, "dist", `${nombre}.html`), "utf8");
export const leerLegacy = (nombre) => readFileSync(join(raiz, "tests", "legacy", `${nombre}.html`), "utf8");
