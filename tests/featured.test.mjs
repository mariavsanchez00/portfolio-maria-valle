import { test } from "node:test";
import assert from "node:assert/strict";
import { leerDist } from "./helpers/html.mjs";
import { partirPorSlots } from "../src/lib/slots.js";
import { destacados } from "../src/data/casos.js";

test("partirPorSlots: corta el HTML por los marcadores, en orden", () => {
  const r = partirPorSlots("A<!-- slot:uno -->B<!-- slot:dos -->C", ["uno", "dos"]);
  assert.deepEqual(r, { antes: "A", slots: { uno: "B", dos: "C" } });
});

test("partirPorSlots: falla si falta un marcador o está repetido", () => {
  assert.throws(() => partirPorSlots("A<!-- slot:uno -->B", ["uno", "dos"]), /dos/);
  assert.throws(() => partirPorSlots("A<!-- slot:uno -->B<!-- slot:uno -->C", ["uno"]), /uno/);
});

test("ninguna página publicada deja un marcador de slot", () => {
  for (const p of ["index", "trabajo"]) assert.doesNotMatch(leerDist(p), /<!--\s*slot:/, p);
});

test("la portada lleva los seis destacados en tarjetas verticales, en su orden, con número, nombre, color y alt bilingüe", () => {
  const html = leerDist("index");
  const galeria = html.match(/<section[^>]*class="[^"]*\bwork\b[^"]*"[\s\S]*?<\/section>/)?.[0];
  assert.ok(galeria, "no hay sección .work");
  const tarjetas = [...galeria.matchAll(/<a\b[^>]*class="card card--v"[\s\S]*?<\/a>/g)].map((m) => m[0]);
  assert.equal(tarjetas.length, 6);
  destacados().forEach((caso, i) => {
    const t = tarjetas[i];
    assert.match(t, new RegExp(`href="${caso.slug}\\.html"`), `tarjeta ${i + 1}`);
    assert.match(t, new RegExp(`<span class="card__num"[^>]*>0${i + 1}</span>`));
    assert.match(t, new RegExp(`--c-bg:${caso.colores.fondo}`));
    const nombre = typeof caso.nombre === "string" ? caso.nombre : caso.nombre.es;
    assert.ok(t.includes(nombre), `${caso.slug}: sin nombre`);
    assert.match(t, new RegExp(`data-alt-es="${caso.portada.alt.es}"`));
    assert.match(t, /data-alt-en="[^"]+"/);
    if (caso.portadaHover) assert.match(t, new RegExp(`class="card__alt"[^>]*src="${caso.portadaHover.src}"|src="${caso.portadaHover.src}"[^>]*class="card__alt"`));
  });
  assert.match(galeria, /Marcas, de principio a fin/);
  assert.match(galeria, /Brands, start to finish/);
  assert.match(galeria, /<div[^>]*class="[^"]*work__meter[^"]*"[^>]*aria-hidden="true"[\s\S]*?01[\s\S]*?\/\s*06/);
});
