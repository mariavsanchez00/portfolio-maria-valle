import { test } from "node:test";
import assert from "node:assert/strict";
import { DUR, EASE, motionMode, readMotionMode, registerEases } from "../src/scripts/motion.js";

test("motionMode: movimiento completo salvo que el sistema o la visitante pidan reducirlo", () => {
  assert.equal(motionMode({ prefersReduced: false, stored: null }), "full");
  assert.equal(motionMode({ prefersReduced: false, stored: "play" }), "full");
  assert.equal(motionMode({ prefersReduced: true, stored: null }), "reduced");
  assert.equal(motionMode({ prefersReduced: false, stored: "pause" }), "reduced");
});

test("motionMode: «play» no anula la preferencia del sistema", () => {
  assert.equal(motionMode({ prefersReduced: true, stored: "play" }), "reduced");
});

test("los tokens de movimiento respetan el marco del plan", () => {
  assert.deepEqual(EASE, { enter: ".22,1,.36,1", state: ".65,0,.35,1" });
  assert.ok(DUR.enter >= 0.6 && DUR.enter <= 0.9, "entradas de 0,6 a 0,9 s");
  assert.ok(DUR.state >= 0.25 && DUR.state <= 0.4, "estados de 0,25 a 0,4 s");
  assert.equal(DUR.stagger, 0.06);
});

test("registerEases crea mvEnter y mvState con las curvas del marco", () => {
  const llamadas = [];
  const CustomEase = { create: (nombre, curva) => llamadas.push([nombre, curva]) };
  const gsap = { registerPlugin: (...p) => llamadas.push(["plugin", p[0] === CustomEase]) };
  registerEases(gsap, CustomEase);
  assert.deepEqual(llamadas, [["plugin", true], ["mvEnter", EASE.enter], ["mvState", EASE.state]]);
});

function conEntorno({ reduce, guardado, localStorageRoto = false }, fn) {
  const previo = { matchMedia: globalThis.matchMedia, localStorage: globalThis.localStorage };
  globalThis.matchMedia = (q) => ({ matches: q.includes("prefers-reduced-motion") && reduce });
  globalThis.localStorage = localStorageRoto
    ? { getItem() { throw new Error("bloqueado"); } }
    : { getItem: (k) => (k === "mv-motion" ? guardado : null) };
  try {
    return fn();
  } finally {
    globalThis.matchMedia = previo.matchMedia;
    globalThis.localStorage = previo.localStorage;
  }
}

test("readMotionMode lee matchMedia y localStorage[mv-motion]", () => {
  assert.equal(conEntorno({ reduce: false, guardado: null }, readMotionMode), "full");
  assert.equal(conEntorno({ reduce: true, guardado: null }, readMotionMode), "reduced");
  assert.equal(conEntorno({ reduce: false, guardado: "pause" }, readMotionMode), "reduced");
  assert.equal(conEntorno({ reduce: true, guardado: "play" }, readMotionMode), "reduced");
});

test("readMotionMode no se rompe si localStorage está bloqueado o un valor no es válido", () => {
  assert.equal(conEntorno({ reduce: false, localStorageRoto: true }, readMotionMode), "full");
  assert.equal(conEntorno({ reduce: false, guardado: "otra-cosa" }, readMotionMode), "full");
});
