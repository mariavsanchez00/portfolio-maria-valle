import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { raiz, leerDist } from "./helpers/html.mjs";
import { clases, encabezados, nombraClase, reglas, resolver, variablesRaiz } from "./helpers/dom.mjs";
import { cssDeDist, todas } from "./helpers/paginas.mjs";
import { contraste, mezclar } from "./helpers/contraste.mjs";

const css = cssDeDist();
const lista = reglas(css);
const vars = variablesRaiz(lista);

test("ninguna página lleva eyebrows ni la mascota, y su CSS y JS ya no existen", () => {
  for (const p of todas) {
    const usadas = [...clases(leerDist(p))].filter((c) => c === "eyebrow" || c.startsWith("eyebrow") || c.startsWith("hero__eyebrow") || c.startsWith("mascot"));
    assert.deepEqual(usadas, [], `${p} todavía usa ${usadas.join(", ")}`);
  }
  assert.ok(!/\.eyebrow|\.mascot/.test(css), "el CSS todavía declara .eyebrow o .mascot");
  assert.ok(!/mascot/i.test(readFileSync(join(raiz, "public", "site.js"), "utf8")), "site.js todavía habla de la mascota");
});

test("esquinas de 4 px como máximo en botones, chips, selector de idioma, tarjetas, medios y resultados", () => {
  const objetivos = ["btn", "chip", "lang-switch", "card__media", "m", "res"];
  // Solo cuentan las longitudes con unidad (px, rem, em); los porcentajes (círculos) y los vw no son esquinas.
  const radiosEnPx = (valor) => [...resolver(valor, vars).matchAll(/(-?\d*\.?\d+)(px|rem|em)\b/g)].map((m) => parseFloat(m[1]) * (m[2] === "px" ? 1 : 16));
  const fallos = [];
  for (const regla of lista) {
    const valor = regla.decl["border-radius"];
    if (!valor) continue;
    for (const clase of objetivos.filter((c) => nombraClase(regla.selectores, c))) {
      if (radiosEnPx(valor).some((px) => px > 4)) fallos.push(`.${clase}: ${regla.selectores.join(", ")} { border-radius: ${valor} }`);
    }
  }
  assert.deepEqual([...new Set(fallos)], []);
});

test("un solo h1 visible por idioma, empezando en h1 y sin saltos de nivel", () => {
  const problemas = [];
  for (const p of todas) {
    const hs = encabezados(leerDist(p));
    for (const lang of ["es", "en"]) {
      const visibles = hs.filter((h) => h.lang === null || h.lang === lang);
      const h1 = visibles.filter((h) => h.nivel === 1);
      if (h1.length !== 1) problemas.push(`${p} (${lang}): ${h1.length} h1`);
      let previo = 0;
      for (const h of visibles) {
        if (h.nivel > previo + 1) problemas.push(`${p} (${lang}): salto de h${previo || "-"} a h${h.nivel} en «${h.texto.slice(0, 40)}»`);
        previo = h.nivel;
      }
    }
  }
  assert.deepEqual(problemas, []);
});

test("cada página tiene «saltar al contenido» y un main con id=main", () => {
  for (const p of todas) {
    const html = leerDist(p);
    assert.match(html, /<a[^>]*\bhref="#main"/, `${p} sin enlace a #main`);
    assert.match(html, /<main[^>]*\bid="main"/, `${p} sin main id=main`);
    assert.ok(html.indexOf('href="#main"') < html.indexOf("<header"), `${p}: el enlace de saltar va antes de la cabecera`);
  }
});

test("el foco visible usa un anillo de 3 px lavanda separado 2 px", () => {
  const foco = lista.filter((r) => r.selectores.some((s) => s.includes(":focus-visible")));
  assert.ok(foco.length > 0, "no hay regla :focus-visible");
  const salida = foco.map((r) => `${resolver(r.decl.outline ?? "", vars)} / ${resolver(r.decl["outline-offset"] ?? "", vars)}`);
  assert.ok(salida.some((s) => /3px/.test(s) && /#7775b5/i.test(s) && /\/ 2px/.test(s)), `anillos: ${salida.join(" | ")}`);
});

test("los resultados (.res) son cajas de línea fina, sin relleno", () => {
  const rellenos = [];
  for (const r of lista) {
    if (!nombraClase(r.selectores, "res")) continue;
    for (const k of ["background", "background-color"]) {
      const v = r.decl[k] && resolver(r.decl[k], vars);
      if (v && !/^(none|transparent)$/i.test(v)) rellenos.push(`${r.selectores.join(", ")} { ${k}: ${r.decl[k]} }`);
    }
  }
  assert.deepEqual(rellenos, []);
  const caja = lista.find((r) => r.selectores.includes(".res"));
  assert.match(resolver(caja?.decl.border ?? "", vars), /^1px solid/);
});

test("--muted-text llega a 4,5:1 sobre papel, blanco, lila y niebla", () => {
  const muted = vars["--muted-text"];
  assert.match(muted ?? "", /^#[0-9a-f]{6}$/i, "falta --muted-text");
  for (const [nombre, fondo] of [["papel", "#FAF8F3"], ["blanco", "#FFFFFF"], ["lila", "#EEEDF6"], ["niebla", "#F2EFEA"]]) {
    assert.ok(contraste(muted, fondo) >= 4.5, `--muted-text sobre ${nombre}: ${contraste(muted, fondo).toFixed(2)}`);
  }
});

test("el lavanda de marca no se usa como color de texto: para eso está --muted-text", () => {
  const permitidos = new Set();
  const usos = [];
  for (const r of lista) {
    const v = r.decl.color && resolver(r.decl.color, vars);
    if (!v || v.toLowerCase() !== "#7775b5") continue;
    if (r.selectores.every((s) => permitidos.has(s))) continue;
    usos.push(r.selectores.join(", "));
  }
  assert.deepEqual(usos, []);
});

test("el color de acento de cada caso, mezclado con su tinta como en el CSS (45 / 55), llega a 4,5:1 como texto", () => {
  const malos = [];
  let casos = 0;
  for (const p of todas) {
    const m = leerDist(p).match(/<article class="case (bb|so)"[^>]*style="([^"]*)"/);
    if (!m) continue;
    const v = Object.fromEntries([...m[2].matchAll(/(--[\w-]+):\s*(#[0-9a-fA-F]{6})/g)].map((x) => [x[1], x[2]]));
    const [acento, tinta] = m[1] === "bb" ? [v["--b-sage"] ?? v["--b-acc"], v["--b-ink"]] : [v["--so-acc"], v["--so-ink"]];
    const acentos = m[1] === "bb" ? [v["--b-acc"], acento] : [acento];
    for (const a of acentos) {
      const texto = mezclar(a, tinta, 0.55);
      for (const [nombre, fondo] of [["papel", "#FAF8F3"], ["blanco", "#FFFFFF"]]) {
        if (contraste(texto, fondo) < 4.5) malos.push(`${p}: ${a} sobre ${nombre} → ${contraste(texto, fondo).toFixed(2)}`);
      }
    }
    casos++;
  }
  // Las fichas de tablero de marca y de redes que quedan (Hëlia, La Nucía ONE, Lavidda); los casos completos usan
  // colorTexto (casos.test.mjs) y el acento solo como línea.
  assert.ok(casos >= 3, `solo ${casos} casos con acento`);
  assert.deepEqual(malos, []);
});

test("cada página tiene el interruptor «Pausar movimiento» en el pie, bilingüe y con aria-pressed", () => {
  for (const p of todas) {
    const html = leerDist(p);
    const m = html.match(/<button[^>]*class="motion-toggle"[^>]*>([\s\S]*?)<\/button>/);
    assert.ok(m, `${p} sin interruptor`);
    assert.match(m[0], /type="button"/);
    assert.match(m[0], /aria-pressed="false"/);
    assert.match(m[1], /<span lang="es">Pausar movimiento<\/span><span lang="en">Pause motion<\/span>/);
    assert.ok(html.indexOf('class="motion-toggle"') > html.indexOf("<footer"), `${p}: el interruptor va en el pie`);
  }
});

test("data-motion=reduced apaga animaciones y transiciones y deja todo visible", () => {
  const reducido = lista.filter((r) => r.selectores.some((s) => /\[data-motion=["']?reduced["']?\]/.test(s)));
  assert.ok(reducido.length > 0, "no hay reglas para data-motion=reduced");
  const declara = (propiedad, valor) => reducido.some((r) => new RegExp(valor, "i").test(r.decl[propiedad] ?? ""));
  assert.ok(declara("animation", "^none"), "sin animation:none");
  assert.ok(declara("transition", "^none"), "sin transition:none");
  assert.ok(reducido.some((r) => r.selectores.some((s) => /\[data-reveal\]/.test(s)) && /^1/.test(r.decl.opacity ?? "")), "los [data-reveal] deben quedar visibles");
});

test("cada página tiene #lens (oculto a lectores de pantalla) y las tarjetas y portadas de caso lo marcan como «card»", () => {
  for (const p of todas) {
    const html = leerDist(p);
    assert.match(html, /<div[^>]*\bid="lens"[^>]*\baria-hidden="true"/, `${p} sin #lens`);
    for (const m of html.matchAll(/<a[^>]*\bclass="card[\s"][^>]*>/g)) assert.match(m[0], /data-lens="card"/, `${p}: tarjeta sin data-lens`);
    for (const m of html.matchAll(/<div[^>]*\bclass="case__cover[\s"][^>]*>/g)) assert.match(m[0], /data-lens="card"/, `${p}: portada sin data-lens`);
  }
});

test("la lente es un círculo con mix-blend-mode: difference y no existe en pantallas táctiles", () => {
  const lente = lista.filter((r) => r.selectores.includes("#lens"));
  assert.ok(lente.some((r) => /difference/.test(r.decl["mix-blend-mode"] ?? "")), "falta mix-blend-mode: difference");
  assert.ok(lente.some((r) => r.decl["border-radius"] === "50%"), "la lente debe ser un círculo");
  assert.ok(lente.some((r) => r.decl["pointer-events"] === "none"), "la lente no puede capturar el ratón");
  const tactil = lista.find((r) => r.selectores.includes("#lens") && r.decl.display === "none");
  assert.ok(tactil, "sin regla que oculte la lente con puntero táctil");
});

test("el cursor del sistema solo se oculta con la lente activa y sigue en campos y vídeos con controles", () => {
  const oculta = lista.filter((r) => r.selectores.some((s) => /\.has-lens/.test(s)) && r.decl.cursor === "none");
  assert.ok(oculta.length > 0, "sin regla .has-lens { cursor: none }");
  const visible = lista.filter((r) => r.selectores.some((s) => /\.has-lens/.test(s) && /input/.test(s)) && r.decl.cursor === "auto");
  assert.ok(visible.length > 0, "campos de texto sin cursor del sistema");
});

test("la etiqueta que seguía al ratón sobre las tarjetas («ver caso») ya no existe: la lente ocupa su lugar", () => {
  assert.ok(!/\.hover-tag/.test(css), "el CSS todavía declara .hover-tag");
  assert.ok(!/hover-tag|hoverTag/.test(readFileSync(join(raiz, "public", "site.js"), "utf8")), "site.js todavía crea la etiqueta");
});

test("el brillo del patrón que seguía al ratón en la portada ya no existe: la lente lo sustituye", () => {
  assert.ok(!/pattern--glow|is-hovering/.test(css), "el CSS todavía declara el brillo del patrón");
  assert.doesNotMatch(leerDist("index"), /pattern--glow/);
});

// ---- lenguaje común de aparición en fichas, Trabajo, Sobre mí y páginas legales
import { fichas, legales, rediseñadas } from "./helpers/paginas.mjs";

const tagsConReveal = (html, tipo) => [...html.matchAll(/<(\w+)\b[^>]*\bdata-reveal="([^"]*)"[^>]*>/g)].filter((m) => !tipo || m[2] === tipo);

test("la aparición antigua (.reveal) ya no existe en ninguna página: una sola forma de aparecer", () => {
  for (const p of todas) assert.doesNotMatch(leerDist(p), /class="[^"]*\breveal\b/, `${p} todavía usa la clase reveal`);
  assert.ok(!/\.reveal\b/.test(css), "el CSS todavía declara .reveal");
  assert.ok(!existsSync(join(raiz, "src", "scripts", "legacy-reveal.js")), "legacy-reveal.js debería haberse retirado");
});

test("cada ficha: título con máscara o destapado, medios que se destapan, cifras que cuentan y «anterior/siguiente» que entran", () => {
  let fichasConCifras = 0;
  // Los casos completos no llevan «anterior/siguiente» sino «siguiente caso» (case-page.test.mjs).
  // Las campañas en escena horizontal entran con su propio sistema (campana.test.mjs).
  const campanas = ["yugo-la-cartuja", "residencial-gregal", "valldaura-66", "unio-madrid", "en-papel"];
  for (const p of fichas.filter((f) => !rediseñadas.includes(f) && !campanas.includes(f))) {
    const html = leerDist(p);
    const titulo = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0] ?? "";
    assert.match(titulo, /data-reveal="(lines|clip)"/, `${p}: el título no entra con el sistema común`);
    assert.ok(tagsConReveal(html, "clip").length >= 2, `${p}: pocas imágenes que se destapan`);
    const pn = html.match(/<nav[^>]*class="[^"]*\bpn\b[^"]*"[\s\S]*?<\/nav>/)?.[0] ?? "";
    assert.equal((pn.match(/<a[^>]*data-reveal="fade"/g) ?? []).length, 2, `${p}: anterior/siguiente sin aparición`);
    if (/class="results\b/.test(html)) {
      for (const m of html.matchAll(/<span class="res__n( is-text)?"[^>]*>([\s\S]*?)<\/span>(?=<span class="res__l")/g)) {
        if (m[1] || !/\d/.test(m[2])) continue;
        assert.match(m[0], /data-reveal="count"/, `${p}: una cifra de resultado no cuenta`);
      }
      if (/res__n[^>]*data-reveal="count"|res__n[^>]*><span[^>]*data-reveal="count"/.test(html)) fichasConCifras++;
    }
  }
  // Las cifras de las campañas cuentan dentro de su escena (campana.test.mjs).
  // Eran tres: La Nucía ONE ya no lleva resultados (sin confirmar, 23-12-2026).
  assert.ok(fichasConCifras >= 2, `solo ${fichasConCifras} fichas con cifras que cuentan`);
});

test("Trabajo: título con máscara, y las 6 tarjetas y las 9 filas del archivo entran sin la aparición antigua", () => {
  const html = leerDist("trabajo");
  assert.equal((html.match(/<h1[^>]*data-reveal="lines"/g) ?? []).length, 2);
  const tarjetas = [...html.matchAll(/<a[^>]*class="(?:card[\s"]|archive__row")[^>]*>/g)].map((m) => m[0]);
  assert.equal(tarjetas.length, 15);
  for (const t of tarjetas) assert.match(t, /data-reveal="fade"/);
});

test("Sobre mí: título y entradilla con máscara, foto que se destapa y textos del cuerpo con máscara", () => {
  const html = leerDist("sobre-mi");
  assert.equal((html.match(/<h1[^>]*data-reveal="lines"/g) ?? []).length, 2);
  assert.match(html, /<img[^>]*src="assets\/about\/foto-maria\.webp"[^>]*data-reveal="clip"/);
  const bio = html.match(/<div class="bio__text">[\s\S]*?<\/div>/)?.[0] ?? "";
  assert.ok((bio.match(/<p[^>]*data-reveal="lines"/g) ?? []).length >= 4, "los párrafos de la biografía deben entrar con máscara");
});

test("páginas legales: solo el título entra con máscara, el texto legal queda quieto", () => {
  for (const p of legales) {
    const html = leerDist(p);
    assert.equal((html.match(/<h1[^>]*data-reveal="lines"/g) ?? []).length, 2, `${p}: título`);
    const legal = html.match(/<div class="legal"[\s\S]*?<\/div>/)?.[0] ?? "";
    assert.doesNotMatch(legal, /data-reveal/, `${p}: el texto legal no debe animarse`);
  }
});

test("los títulos con idiomas dentro (so__title) llevan la máscara en cada idioma, nunca en el h1", () => {
  const html = leerDist("lavidda");
  assert.doesNotMatch(html, /<h1 class="so__title"[^>]*data-reveal/);
  assert.match(html, /<h1 class="so__title"><span lang="es" data-reveal="lines">[^<]*<\/span><span lang="en" data-reveal="lines">/);
});

test("«anterior/siguiente» (.pn) conserva el margen lateral de .wrap: no lo pisa con un padding abreviado", () => {
  const regla = lista.find((r) => r.selectores.includes(".pn"));
  assert.ok(regla, "falta la regla .pn");
  assert.equal(regla.decl.padding, undefined, "padding abreviado: deja el margen lateral a cero y el bloque toca el borde");
  assert.ok(regla.decl["padding-block"], "el espacio de arriba y abajo va en padding-block");
});

test("sin JavaScript el logo de la cabecera de la portada se ve (la regla de <noscript> gana a la de la hoja de estilos)", () => {
  const noscript = leerDist("index").match(/<noscript>\s*<style[^>]*>([\s\S]*?)<\/style>\s*<\/noscript>/)?.[1] ?? "";
  assert.match(noscript, /^html \.hdr\.is-logo-hidden \.hdr__logo\{opacity:1/, "la regla de noscript debe ser más específica que .hdr.is-logo-hidden .hdr__logo");
});
