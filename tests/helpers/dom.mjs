// Lectura mínima de HTML y CSS para las pruebas. Sin dependencias: el HTML de dist/ es el que genera Astro,
// así que basta con un lector de etiquetas y una pila de elementos abiertos.

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
const TEXTO_CRUDO = new Set(["script", "style"]);

const decodificar = (s) =>
  s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

export function atributos(texto) {
  const out = {};
  for (const m of texto.matchAll(/([^\s=\/>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    out[m[1].toLowerCase()] = decodificar(m[2] ?? m[3] ?? m[4] ?? "");
  }
  return out;
}

/** Recorre el HTML y devuelve una lista de `{ tipo: "abre" | "cierra" | "texto", nombre, attrs, texto }`. */
export function recorrer(html) {
  const sin = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<!doctype[^>]*>/gi, "");
  const re = /<(\/?)([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
  const salida = [];
  let ultimo = 0;
  let m;
  while ((m = re.exec(sin))) {
    if (m.index > ultimo) salida.push({ tipo: "texto", texto: decodificar(sin.slice(ultimo, m.index)) });
    const nombre = m[2].toLowerCase();
    const cierre = m[1] === "/";
    ultimo = re.lastIndex;
    if (!cierre && TEXTO_CRUDO.has(nombre)) {
      const fin = sin.toLowerCase().indexOf(`</${nombre}`, ultimo);
      const hasta = fin < 0 ? sin.length : fin;
      salida.push({ tipo: "abre", nombre, attrs: atributos(m[3]), texto: "" });
      salida.push({ tipo: "cierra", nombre });
      const cierreFin = sin.indexOf(">", hasta);
      ultimo = re.lastIndex = cierreFin < 0 ? sin.length : cierreFin + 1;
      continue;
    }
    salida.push({ tipo: cierre ? "cierra" : "abre", nombre, attrs: cierre ? {} : atributos(m[3]), autocierre: m[3].trimEnd().endsWith("/") || VOID.has(nombre) });
  }
  if (ultimo < sin.length) salida.push({ tipo: "texto", texto: decodificar(sin.slice(ultimo)) });
  return salida;
}

/** Encabezados `{ nivel, lang, texto }` del `<body>` en el orden del documento. `lang` es `es`, `en` o `null` (los dos). */
export function encabezados(html) {
  const cuerpo = html.match(/<body[\s\S]*<\/body>/i)?.[0] ?? html;
  const pila = [];
  const out = [];
  let abierto = null;
  for (const t of recorrer(cuerpo)) {
    if (t.tipo === "abre") {
      if (t.autocierre) continue;
      const lang = t.attrs.lang === "es" || t.attrs.lang === "en" ? t.attrs.lang : null;
      pila.push({ nombre: t.nombre, lang });
      if (/^h[1-6]$/.test(t.nombre)) {
        const efectivo = [...pila].reverse().find((p) => p.lang)?.lang ?? null;
        abierto = { nivel: Number(t.nombre[1]), lang: efectivo, texto: "" };
      }
    } else if (t.tipo === "cierra") {
      if (abierto && t.nombre === `h${abierto.nivel}`) {
        abierto.texto = abierto.texto.replace(/\s+/g, " ").trim();
        out.push(abierto);
        abierto = null;
      }
      const i = pila.map((p) => p.nombre).lastIndexOf(t.nombre);
      if (i >= 0) pila.length = i;
    } else if (abierto) abierto.texto += t.texto;
  }
  return out;
}

/** Clases usadas en el HTML (cada `class="a b"` aporta `a` y `b`). */
export function clases(html) {
  const set = new Set();
  for (const m of html.matchAll(/\bclass="([^"]*)"/g)) for (const c of m[1].split(/\s+/).filter(Boolean)) set.add(c);
  return set;
}

// ---- CSS

function declaraciones(cuerpo) {
  const out = {};
  let prof = 0;
  let actual = "";
  const cerrar = () => {
    const i = actual.indexOf(":");
    if (i > 0) out[actual.slice(0, i).trim().toLowerCase()] = actual.slice(i + 1).trim();
    actual = "";
  };
  for (const c of cuerpo) {
    if (c === "(") prof++;
    else if (c === ")") prof--;
    if (c === ";" && prof === 0) cerrar();
    else actual += c;
  }
  cerrar();
  return out;
}

/** Reglas `{ selectores, decl }` de una hoja de estilos (entra en `@media`, `@supports` y `@layer`; ignora el resto de `@`). */
export function reglas(css) {
  const limpio = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const out = [];
  (function recorrerCss(txt) {
    let i = 0;
    while (i < txt.length) {
      const a = txt.indexOf("{", i);
      if (a < 0) break;
      const cabecera = txt.slice(i, a).trim();
      let prof = 1;
      let j = a + 1;
      while (j < txt.length && prof) {
        if (txt[j] === "{") prof++;
        else if (txt[j] === "}") prof--;
        j++;
      }
      const cuerpo = txt.slice(a + 1, j - 1);
      if (/^@(media|supports|layer)/.test(cabecera)) recorrerCss(cuerpo);
      else if (!cabecera.startsWith("@")) out.push({ selectores: cabecera.split(",").map((s) => s.trim()), decl: declaraciones(cuerpo) });
      i = j;
    }
  })(limpio);
  return out;
}

/** Variables de `:root` de una lista de reglas. */
export function variablesRaiz(lista) {
  const v = {};
  for (const r of lista) if (r.selectores.includes(":root")) for (const [k, val] of Object.entries(r.decl)) if (k.startsWith("--")) v[k] = val;
  return v;
}

/** Sustituye `var(--x)` / `var(--x, respaldo)` por su valor en `vars` (varias pasadas por si se anidan). */
export function resolver(valor, vars) {
  let v = valor;
  for (let n = 0; n < 6 && /var\(/.test(v); n++) {
    v = v.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*))?\)/g, (_m, nombre, respaldo) => vars[nombre] ?? respaldo ?? "");
  }
  return v.trim();
}

/** ¿Algún selector de la lista nombra la clase `clase` (sin continuar como `.clase--otra` o `.clase__parte`)? */
export function nombraClase(selectores, clase) {
  const re = new RegExp(`(^|[^\\w-])\\.${clase.replace(/[-]/g, "\\-")}(?![\\w-])`);
  return selectores.some((s) => re.test(s));
}
