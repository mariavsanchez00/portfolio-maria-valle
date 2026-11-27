import { test } from "node:test";
import assert from "node:assert/strict";
import { lensKindFrom, lensSize } from "../src/scripts/cursor.js";

test("lensSize: 22 px por defecto, 96 sobre casos y 46 sobre enlaces y botones", () => {
  assert.equal(lensSize("default"), 22);
  assert.equal(lensSize("card"), 96);
  assert.equal(lensSize("link"), 46);
});

test("lensSize: un tipo desconocido cae en el tamaño por defecto", () => {
  assert.equal(lensSize("otro"), 22);
  assert.equal(lensSize(undefined), 22);
});

test("lensKindFrom lee data-lens y nunca devuelve algo que no sea un tipo conocido", () => {
  assert.equal(lensKindFrom({ dataset: { lens: "card" } }), "card");
  assert.equal(lensKindFrom({ dataset: { lens: "link" } }), "link");
  assert.equal(lensKindFrom({ dataset: {} }), "default");
  assert.equal(lensKindFrom({ dataset: { lens: "otra-cosa" } }), "default");
  assert.equal(lensKindFrom(null), "default");
});
