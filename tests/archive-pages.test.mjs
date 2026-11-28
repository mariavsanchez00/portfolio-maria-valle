import { test } from "node:test";
import assert from "node:assert/strict";
import { leerDist } from "./helpers/html.mjs";
import { fusionadas } from "./helpers/paginas.mjs";
import { archivo, siguiente, anterior } from "../src/data/casos.js";

for (const caso of archivo()) {
  test(`${caso.slug}: miga «Trabajo / Más trabajo» y anterior/siguiente dentro del archivo`, () => {
    const html = leerDist(caso.slug);
    const miga = html.match(/<nav class="crumbs"[\s\S]*?<\/nav>/)?.[0] ?? "";
    assert.match(miga, /Más trabajo/);
    assert.match(miga, /More work/);
    assert.match(miga, /href="trabajo\.html#mas-trabajo"/);
    const pn = html.match(/<nav class="wrap pn"[\s\S]*?<\/nav>/)?.[0] ?? "";
    assert.match(pn, new RegExp(`<a class="prev" href="${anterior(caso.slug).slug}\\.html"`));
    assert.match(pn, new RegExp(`<a class="next" href="${siguiente(caso.slug).slug}\\.html"`));
    assert.equal((pn.match(/<a[^>]*data-reveal="fade"/g) ?? []).length, 2);
    for (const f of fusionadas) assert.doesNotMatch(html, new RegExp(`href="${f}\\.html"`), `${caso.slug} enlaza a ${f}`);
  });
}
