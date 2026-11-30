import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { raiz } from "./helpers/html.mjs";
import { comprobarLegal, fechaLarga, pendientes, renderLegal } from "../src/lib/legal.js";

const datos = JSON.parse(readFileSync(join(raiz, "legal", "negocio.json"), "utf8"));
const limpios = { ...datos, nif: "12345678Z", domicilio: "Calle Falsa 1, Málaga", transferencias_garantia_es: "cláusulas contractuales tipo", transferencias_garantia_en: "standard contractual clauses" };
const conPendientes = { ...limpios, nif: "[PENDIENTE: NIF del titular]", domicilio: "[PENDIENTE: domicilio]" };

test("pendientes devuelve la ruta de cada campo con [PENDIENTE", () => {
  assert.deepEqual(pendientes({ nif: "[PENDIENTE: x]", a: { b: "[PENDIENTE: y]" }, c: "ok" }), ["nif", "a.b"]);
  assert.deepEqual(pendientes({ n: 3, v: null, c: "ok" }), []);
});

test("la política de cookies nombra mv-lang en los dos idiomas", () => {
  const { es, en } = renderLegal("cookies", datos);
  assert.match(es, /mv-lang/);
  assert.match(en, /mv-lang/);
});

test("la política de cookies nombra mv-motion y mv-intro, además de mv-lang, en los dos idiomas", () => {
  const { es, en } = renderLegal("cookies", datos);
  for (const texto of [es, en]) {
    for (const clave of ["mv-lang", "mv-motion", "mv-intro"]) assert.match(texto, new RegExp(clave), `falta ${clave}`);
    assert.doesNotMatch(texto, /una sola entrada|a single entry/, "ya no es una sola entrada");
  }
  assert.match(es, /sessionStorage|sesión/);
  assert.match(en, /sessionStorage|session/);
});

test("las tres páginas legales dan texto en español e inglés y se enlazan entre sí", () => {
  for (const pagina of ["aviso-legal", "privacidad", "cookies"]) {
    const { es, en } = renderLegal(pagina, datos);
    assert.ok(es.length > 200 && en.length > 200, `${pagina} sin texto`);
    assert.match(es, new RegExp(`Última actualización: ${fechaLarga(datos.fecha_actualizacion, "es-ES")}`));
    assert.match(en, new RegExp(`Last updated: ${fechaLarga(datos.fecha_actualizacion, "en-GB")}`));
  }
  assert.match(renderLegal("aviso-legal", datos).es, /href="privacidad.html"[\s\S]*href="cookies.html"/);
  assert.throws(() => renderLegal("otra", datos), /otra/);
});

test("renderLegal marca los datos pendientes y escapa el HTML de los datos", () => {
  const { es } = renderLegal("aviso-legal", { ...conPendientes, titular: "<b>Ana</b> & Co" });
  assert.match(es, /<mark class="todo">\[PENDIENTE: NIF del titular\]<\/mark>/);
  assert.match(es, /&lt;b&gt;Ana&lt;\/b&gt; &amp; Co/);
  assert.doesNotMatch(es, /<b>Ana/);
});

test("el aviso legal solo muestra NIF y domicilio si están en los datos", () => {
  const sin = { ...limpios };
  delete sin.nif;
  delete sin.domicilio;
  const { es, en } = renderLegal("aviso-legal", sin);
  assert.doesNotMatch(es, /NIF|Domicilio/);
  assert.doesNotMatch(en, /Tax ID|Address/);
  assert.match(renderLegal("aviso-legal", limpios).es, /<dt>NIF<\/dt><dd>12345678Z<\/dd>/);
});

test("fechaLarga formatea en español y en inglés sin depender de la zona horaria", () => {
  assert.equal(fechaLarga("2026-11-27", "es-ES"), "27 de noviembre de 2026");
  assert.equal(fechaLarga("2026-11-27", "en-GB"), "27 November 2026");
});

test("la guardia de producción falla con datos pendientes y deja pasar con datos completos", () => {
  assert.throws(() => comprobarLegal(conPendientes, { VERCEL_ENV: "production" }), /legal\/negocio\.json[\s\S]*nif[\s\S]*domicilio/);
  assert.doesNotThrow(() => comprobarLegal(limpios, { VERCEL_ENV: "production" }));
  assert.deepEqual(comprobarLegal(conPendientes, { VERCEL_ENV: "preview" }), ["nif", "domicilio"]);
  assert.deepEqual(comprobarLegal(conPendientes, {}), ["nif", "domicilio"]);
});

test("la privacidad explica la garantía de las transferencias en el idioma de cada página", () => {
  const { es, en } = renderLegal("privacidad", datos);
  assert.match(es, /La transferencia se apoya en: [^<]*cláusulas contractuales tipo/);
  assert.match(en, /The transfer relies on: [^<]*Standard Contractual Clauses/);
  assert.doesNotMatch(en, /cláusulas|Comisión/);
});

function compilar(env) {
  const salida = mkdtempSync(join(tmpdir(), "mv-legal-"));
  try {
    const r = spawnSync(process.execPath, ["node_modules/astro/bin/astro.mjs", "build", "--outDir", salida], {
      cwd: raiz,
      env: { ...process.env, VERCEL_ENV: env },
      encoding: "utf8",
    });
    return { codigo: r.status, texto: `${r.stdout}\n${r.stderr}` };
  } finally {
    rmSync(salida, { recursive: true, force: true });
  }
}

test("astro build con VERCEL_ENV=production falla mientras haya datos pendientes y compila cuando están todos", () => {
  const r = compilar("production");
  if (pendientes(datos).length) {
    assert.notEqual(r.codigo, 0, r.texto);
    assert.match(r.texto, /legal\/negocio\.json/);
  } else {
    assert.equal(r.codigo, 0, r.texto);
  }
});

test("astro build fuera de producción compila aunque haya datos pendientes", () => {
  const r = compilar("preview");
  assert.equal(r.codigo, 0, r.texto);
});

test("todas las páginas de dist enlazan el aviso legal, la privacidad y las cookies", () => {
  const dist = join(raiz, "dist");
  const paginas = readdirSync(dist).filter((n) => n.endsWith(".html"));
  assert.ok(paginas.length >= 20, `solo ${paginas.length} páginas`);
  for (const f of paginas) {
    const html = readFileSync(join(dist, f), "utf8");
    for (const e of ["aviso-legal.html", "privacidad.html", "cookies.html"]) {
      assert.ok(html.includes(`href="${e}"`), `${f} no enlaza a ${e}`);
    }
  }
});
