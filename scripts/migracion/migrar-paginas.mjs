// De un solo uso: convierte las 19 páginas HTML de tests/legacy/ en páginas de Astro.
// Cada página guarda su <main> en bruto en src/content/pages/<nombre>.html y su .astro lo inyecta con set:html
// dentro del layout común, de modo que el cuerpo sea idéntico al de la web actual.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const paginas = [
  "index", "trabajo", "sobre-mi",
  "kroma-living", "yugo-la-cartuja", "arraygo", "la-nucia-one", "melendo", "marca-en-papel",
  "residencial-gregal", "ride-the-wave", "residencial-bora", "helia", "blink-web", "blink-malaga",
  "redes-consultora-inmobiliaria", "lavidda", "valldaura-66", "unio-madrid",
];
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const meta = (h, re) => { const m = h.match(re); return m && m[1] !== undefined ? decode(m[1]) : undefined; };

mkdirSync(join(raiz, "src", "content", "pages"), { recursive: true });

for (const n of paginas) {
  const t = readFileSync(join(raiz, "tests", "legacy", `${n}.html`), "utf8");
  const head = t.slice(t.indexOf("<head>") + 6, t.indexOf("</head>"));
  const iMain = t.indexOf("<main>");
  const iFin = t.indexOf("</main>");
  if (iMain < 0 || iFin < 0) throw new Error(`${n}: <main> sin atributos no encontrado`);
  const main = t.slice(iMain + "<main>".length, iFin);

  const title = meta(head, /<title>([\s\S]*?)<\/title>/);
  const description = meta(head, /<meta name="description" content="([^"]*)"/);
  const canonical = meta(head, /<link rel="canonical" href="([^"]*)"/);
  const ogTitle = meta(head, /<meta property="og:title" content="([^"]*)"/);
  const bodyClass = meta(t, /<body data-lang="es"(?: class="([^"]*)")?>/);
  const header = t.slice(t.indexOf("<header"), t.indexOf("</header>"));
  const home = /<header class="hdr is-logo-hidden">/.test(header);
  const headerActive = /<a href="trabajo.html" class="is-active">/.test(header) ? "trabajo" : /<a href="sobre-mi.html" class="is-active">/.test(header) ? "sobre-mi" : "";

  const imports = [];
  if (/href="brandboard\.css/.test(head)) imports.push('import "../styles/brandboard.css";');
  if (/href="social\.css/.test(head)) imports.push('import "../styles/social.css";');
  if (/fonts\.googleapis\.com\/css2/.test(head)) imports.push('import "../styles/brand-fonts.css";');

  const estilos = [...head.matchAll(/<style>([\s\S]*?)<\/style>/g)].filter((m) => !/is-logo-hidden/.test(m[1])).map((m) => m[1]);
  let extra = "";
  if (estilos.length) {
    writeFileSync(join(raiz, "src", "content", "pages", `${n}.head.css`), estilos.join("\n"), "utf8");
    imports.push(`import cabecera from "../content/pages/${n}.head.css?raw";`);
    extra = `  <style is:inline slot="head" set:html={cabecera}></style>\n`;
  }

  const datos = { title, description, canonical, ...(ogTitle && ogTitle !== title ? { ogTitle } : {}), ...(bodyClass ? { bodyClass } : {}), headerActive, home };
  writeFileSync(join(raiz, "src", "content", "pages", `${n}.html`), main, "utf8");
  writeFileSync(
    join(raiz, "src", "pages", `${n}.astro`),
    `---\nimport Base from "../layouts/Base.astro";\nimport contenido from "../content/pages/${n}.html?raw";\n${imports.join("\n")}${imports.length ? "\n" : ""}const meta = ${JSON.stringify(datos, null, 2)};\n---\n<Base {...meta}>\n${extra}  <Fragment set:html={contenido} />\n</Base>\n`,
    "utf8",
  );
  console.log("ok", n, headerActive || "-", home ? "home" : "", imports.length ? imports.length + " imports" : "");
}
