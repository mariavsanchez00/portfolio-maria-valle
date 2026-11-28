import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { raiz } from "./helpers/html.mjs";
import { destacados, FASES } from "../src/data/casos.js";

const existe = (src) => existsSync(join(raiz, "public", src));
const fases = new Set(FASES.map((f) => f.id));
const contenido = async (slug) => (await import(`../src/content/casos/${slug}.js`)).default;
const sinEspacios = (s) => s.replace(/\s+/g, "");
const textoLegacy = (nombre) =>
  sinEspacios(readFileSync(join(raiz, "tests", "legacy", `${nombre}.html`), "utf8").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " "));

function bilingue(t, donde) {
  assert.ok(t && typeof t.es === "string" && t.es.trim(), `${donde}: falta el español`);
  assert.ok(typeof t.en === "string" && t.en.trim(), `${donde}: falta el inglés`);
}

for (const caso of destacados()) {
  test(`${caso.slug}: textos en los dos idiomas`, async () => {
    const c = await contenido(caso.slug);
    for (const k of ["linea", "encargo", "idea"]) bilingue(c[k], `${caso.slug}.${k}`);
    c.sistema.forEach((m, i) => bilingue(m.etiqueta, `${caso.slug}.sistema[${i}]`));
    c.piezas.forEach((p, i) => {
      bilingue(p.alt, `${caso.slug}.piezas[${i}].alt`);
      bilingue(p.pie, `${caso.slug}.piezas[${i}].pie`);
    });
    c.resultado.forEach((r, i) => {
      bilingue(r.cifra, `${caso.slug}.resultado[${i}].cifra`);
      bilingue(r.etiqueta, `${caso.slug}.resultado[${i}].etiqueta`);
    });
  });

  test(`${caso.slug}: sistema de 3 a 4 muestras y al menos 4 piezas con su fase y su archivo`, async () => {
    const c = await contenido(caso.slug);
    assert.ok(c.sistema.length >= 3 && c.sistema.length <= 4, `${c.sistema.length} muestras`);
    for (const m of c.sistema) {
      assert.ok(m.imagen || /^#[0-9A-F]{6}$/i.test(m.color ?? ""), "cada muestra lleva imagen o color #RRGGBB");
      if (m.imagen) assert.ok(existe(m.imagen), `no existe ${m.imagen}`);
    }
    assert.ok(c.piezas.length >= 4, `${c.piezas.length} piezas`);
    for (const p of c.piezas) {
      assert.ok(fases.has(p.fase), `fase desconocida «${p.fase}»`);
      if (p.imagen) assert.ok(existe(p.imagen), `no existe ${p.imagen}`);
      else {
        for (const l of ["es", "en"]) {
          assert.ok(existe(p.video.src[l]), `no existe ${p.video.src[l]}`);
          assert.ok(existe(p.video.poster[l]), `no existe ${p.video.poster[l]}`);
        }
      }
    }
  });

  test(`${caso.slug}: ninguna cifra es nueva (todas están en sus fichas anteriores)`, async () => {
    const c = await contenido(caso.slug);
    assert.ok(c.resultado.length <= 3);
    assert.ok(c.origen.length >= 1);
    const fuentes = c.origen.map(textoLegacy).join(" ");
    for (const r of c.resultado) assert.ok(fuentes.includes(sinEspacios(r.cifra.es)), `«${r.cifra.es}» no aparece en ${c.origen.join(", ")}`);
  });
}

test("entre los seis casos, cada fase tiene al menos una pieza", async () => {
  const usadas = new Set();
  for (const caso of destacados()) (await contenido(caso.slug)).piezas.forEach((p) => usadas.add(p.fase));
  assert.deepEqual([...fases].filter((f) => !usadas.has(f)), []);
});

test("el contenido no nombra a la empresa empleadora", async () => {
  for (const caso of destacados()) assert.doesNotMatch(JSON.stringify(await contenido(caso.slug)), /activum/i);
});
