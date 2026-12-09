import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { raiz, leerDist } from "./helpers/html.mjs";
import { medidas } from "../src/lib/medidas.js";
import { archivo, siguiente, anterior } from "../src/data/casos.js";

// «En papel»: las piezas impresas de todo el portfolio en una escena horizontal como las campañas, para que una
// imprenta (o quien busque diseño para papel) lo vea de un vistazo.

test("En papel: es la primera ficha del archivo, con su nombre en los dos idiomas", () => {
  assert.equal(archivo()[0].slug, "en-papel");
  assert.deepEqual(archivo()[0].nombre, { es: "En papel", en: "In print" });
  assert.equal(anterior("yugo-la-cartuja").slug, "en-papel");
  assert.equal(siguiente("ride-the-wave").slug, "en-papel");
  const trabajo = leerDist("trabajo");
  assert.match(trabajo, /<a class="archive__row" href="en-papel"[^>]*><h3 class="archive__name"><span lang="es">En papel<\/span><span lang="en">In print<\/span><\/h3>/);
  assert.doesNotMatch(trabajo, /\[object Object\]/);
});

test("En papel: escena horizontal con título en los dos idiomas, datos, frases, cifras y piezas descolocadas", () => {
  const html = leerDist("en-papel");
  const escena = html.match(/<section class="camp"[\s\S]*?<\/section>/)?.[0];
  assert.ok(escena, "no hay escena horizontal");
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert.match(escena, /<h1 class="camp__title" id="camp-titulo"><span lang="es" data-reveal="lines">En papel<\/span><span lang="en" data-reveal="lines">In print<\/span><\/h1>/);
  assert.match(escena, /<dl class="facts">/);
  const textos = [...escena.matchAll(/<p class="camp__item camp__texto"><span lang="es">[^<]+<\/span><span lang="en">[^<]+<\/span><\/p>/g)];
  assert.ok(textos.length >= 2, `${textos.length} frases`);
  const cifras = [...escena.matchAll(/<span class="camp__n"><span lang="es">\d+<\/span><span lang="en">\d+<\/span><\/span>/g)];
  assert.ok(cifras.length >= 2, `${cifras.length} cifras`);
  const piezas = [...escena.matchAll(/<figure class="camp__item camp__media" style="--r:(\d+)\/(\d+);--y:(-?\d+)vh;--s:([\d.]+);--a:([\d.]+)">([\s\S]*?)<\/figure>/g)];
  assert.ok(piezas.length >= 12, `${piezas.length} piezas`);
  const alturas = new Set(piezas.map((p) => p[4]));
  const desvios = new Set(piezas.map((p) => p[3]));
  assert.ok(alturas.size >= 4 && desvios.size >= 5, "las piezas no van todas iguales ni alineadas al centro");
  for (const [, w, h, , , a, dentro] of piezas) {
    const src = dentro.match(/<img src="(assets\/[^"]+\.webp)"/)[1];
    assert.ok(existsSync(join(raiz, "public", src)), src);
    const m = medidas(src);
    assert.equal(`${w}/${h}`, `${m.ancho}/${m.alto}`, src);
    assert.ok(Math.abs(Number(a) - m.ancho / m.alto) < 0.001, `${src}: proporción ${a}, no la suya; en móvil se recortaría`);
    assert.match(dentro, /data-alt-es="[^"]+" data-alt-en="[^"]+"/, src);
  }
  for (const nuevo of ["iberhogar-rollup", "iberhogar-tarjetas", "ridethewave-carteles", "bora-valldaura-carteles", "consultora-carpeta", "kroma-manual", "iberhogar-lona", "ambra-lona", "skypark-flyer", "lavidda-valldaura-flyers", "blink-flyer-triptico", "blink-triptico-tarjetas"])
    assert.match(escena, new RegExp(`assets/impresos/${nuevo}\\.webp`), `falta el mockup ${nuevo}`);
  assert.doesNotMatch(escena, /logofolio\/array-/, "la papelería de ArrayGo no se imprimió: no va aquí");
  assert.match(escena, /<span class="camp__n"><span lang="es">10<\/span><span lang="en">10<\/span><\/span>\s*<span class="camp__l"><span lang="es">marcas/);
  assert.match(escena, /<span class="camp__n"><span lang="es">11<\/span><span lang="en">11<\/span><\/span>\s*<span class="camp__l"><span lang="es">formatos/);
  assert.match(escena, /class="case__links"/);
});

test("En papel: no nombra a la empresa empleadora en sus textos", () => {
  assert.doesNotMatch(leerDist("en-papel"), /activum/i, "ni en los textos ni en los alt");
});
