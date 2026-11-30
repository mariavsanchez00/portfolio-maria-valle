import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { raiz, leerDist } from "./helpers/html.mjs";
import { chainState, piezasDeLaCadena } from "../src/scripts/scenes/brand-chain.js";
import { destacados, FASES, CASOS } from "../src/data/casos.js";
import { ELEGIDAS_CADENA } from "../src/data/cadena.js";
import { medidas } from "../src/lib/medidas.js";

const contenidos = async () => {
  const mapa = {};
  for (const c of destacados()) mapa[c.slug] = (await import(`../src/content/casos/${c.slug}.js`)).default;
  return mapa;
};

test("chainState: la fase activa y el giro según el progreso", () => {
  assert.deepEqual(chainState(0, 6), { fase: 0, giro: 0 });
  assert.equal(chainState(1, 6).fase, 5);
  assert.equal(chainState(0.5, 6).fase, 3);
  assert.equal(chainState(0.16, 6).fase, 0);
  assert.equal(chainState(1, 6).giro, -300);
  assert.equal(chainState(-1, 6).fase, 0);
  assert.equal(chainState(2, 6).fase, 5);
});

test("piezasDeLaCadena: las fases elegidas a mano usan esas piezas y las demás se eligen solas", async () => {
  const elegidas = { idea: [{ fase: "idea", slug: "la-nucia-one", imagen: "assets/cadena/nucia-movil.webp", alt: { es: "a", en: "b" } }] };
  const piezas = piezasDeLaCadena(destacados(), await contenidos(), FASES, elegidas);
  assert.deepEqual(piezas.filter((p) => p.fase === "idea"), elegidas.idea);
  assert.ok(piezas.some((p) => p.fase === "identidad"), "las fases sin elección siguen saliendo");
});

test("la rueda de la portada: lo que pidió María (fases 01, 02, 03 y 05) sin Blink ni el manual de Bora, con La Nucía en la web", async () => {
  const piezas = piezasDeLaCadena(destacados(), await contenidos(), FASES, ELEGIDAS_CADENA);
  const de = (f) => piezas.filter((p) => p.fase === f);
  assert.ok(!de("idea").some((p) => p.slug === "blink-malaga"), "01 sin Blink");
  assert.ok(!de("identidad").some((p) => p.slug === "blink-malaga"), "02 sin el Figma de Blink");
  assert.ok(de("identidad").some((p) => p.imagen === "assets/cadena/kroma-iso.webp"), "02 con el isotipo de Kroma sobre fondo");
  assert.ok(!de("papel").some((p) => p.imagen.includes("bora-manual")), "03 sin el manual de Bora");
  assert.ok(de("web").some((p) => p.slug === "la-nucia-one"), "05 con La Nucía");
  assert.ok(!de("web").some((p) => p.slug === "blink-malaga"), "05 sin Blink");
  // Las imágenes hechas para la rueda tienen la proporción de la casilla (3:4): no se corta nada.
  for (const p of piezas.filter((x) => x.imagen.startsWith("assets/cadena/"))) {
    const m = medidas(p.imagen);
    assert.equal(m.ancho * 4, m.alto * 3, `${p.imagen} no es 3:4`);
  }
});

test("piezasDeLaCadena: de una a dos piezas por fase, todas de un caso que existe y con imagen", async () => {
  const piezas = piezasDeLaCadena(destacados(), await contenidos(), FASES, ELEGIDAS_CADENA);
  assert.ok(piezas.length >= 6 && piezas.length <= 12, `${piezas.length} piezas`);
  const slugs = new Set(CASOS.map((c) => c.slug));
  for (const f of FASES) {
    const deLaFase = piezas.filter((p) => p.fase === f.id);
    assert.ok(deLaFase.length >= 1 && deLaFase.length <= 2, `${f.id}: ${deLaFase.length}`);
  }
  for (const p of piezas) {
    assert.ok(slugs.has(p.slug), p.slug);
    assert.ok(existsSync(join(raiz, "public", p.imagen)), p.imagen);
    assert.ok(p.alt.es && p.alt.en);
  }
  // En el orden de las fases.
  const orden = piezas.map((p) => FASES.findIndex((f) => f.id === p.fase));
  assert.deepEqual(orden, [...orden].sort((a, b) => a - b));
});

test("la portada lleva «Así llevo una marca» sobre índigo, con las seis fases visibles sin JavaScript", () => {
  const html = leerDist("index");
  const seccion = html.match(/<section[^>]*class="[^"]*\bchain\b[^"]*"[\s\S]*?<\/section>/)?.[0];
  assert.ok(seccion, "no hay sección .chain");
  assert.match(seccion, /data-tone="ink"/);
  assert.match(seccion, /Así llevo una marca/);
  const lista = seccion.match(/<ol class="chain__list"[\s\S]*?<\/ol>/)?.[0];
  assert.ok(lista, "no hay lista de fases");
  const fases = [...lista.matchAll(/<li class="chain__phase"[\s\S]*?<\/ul><\/li>/g)].map((m) => m[0]);
  assert.equal(fases.length, 6);
  FASES.forEach((f, i) => {
    for (const l of ["es", "en"]) {
      assert.ok(fases[i].includes(f.nombre[l]), `${f.id}: falta el nombre en ${l}`);
      assert.ok(fases[i].includes(f.frase[l]), `${f.id}: falta la frase en ${l}`);
    }
    const enlaces = [...fases[i].matchAll(/<a[^>]*href="([^"]+)\.html"/g)].map((m) => m[1]);
    assert.ok(enlaces.length >= 1, `${f.id}: sin miniaturas`);
    for (const e of enlaces) assert.ok(CASOS.some((c) => c.slug === e), `${f.id}: ${e} no es un caso`);
  });
  assert.doesNotMatch(html, /por-disciplina|ring__/);
});

test("la rueda vieja y sus datos ya no existen, y boot.js monta la cadena", () => {
  assert.ok(!existsSync(join(raiz, "src", "scripts", "scenes", "discipline-ring.js")));
  assert.ok(!existsSync(join(raiz, "src", "data", "disciplinas.js")));
  const boot = readFileSync(join(raiz, "src", "scripts", "boot.js"), "utf8");
  assert.match(boot, /mount\(\(\) => initBrandChain\(gsap, ScrollTrigger\)\)/);
  assert.doesNotMatch(boot, /initDisciplineRing/);
});
