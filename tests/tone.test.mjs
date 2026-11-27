import { test } from "node:test";
import assert from "node:assert/strict";
import { TONES, blendAt, mixHex, toneVars } from "../src/scripts/tone.js";

test("mixHex mezcla canal a canal con redondeo", () => {
  assert.equal(mixHex("#FAF8F3", "#29204F", 0), "#FAF8F3");
  assert.equal(mixHex("#FAF8F3", "#29204F", 1), "#29204F");
  assert.equal(mixHex("#FAF8F3", "#29204F", 0.5), "#928CA1");
});

test("mixHex no se sale de los extremos aunque t se pase", () => {
  assert.equal(mixHex("#FAF8F3", "#29204F", -2), "#FAF8F3");
  assert.equal(mixHex("#FAF8F3", "#29204F", 7), "#29204F");
});

test("blendAt mide en el centro del viewport sobre el 25 % de su altura alrededor del límite", () => {
  assert.equal(blendAt({ scrollY: 600, boundaryY: 1000, viewportH: 800 }), 0.5);
  assert.equal(blendAt({ scrollY: 500, boundaryY: 1000, viewportH: 800 }), 0);
  assert.equal(blendAt({ scrollY: 700, boundaryY: 1000, viewportH: 800 }), 1);
});

test("blendAt vale 0 antes de la zona y 1 después, sin salirse de 0..1", () => {
  assert.equal(blendAt({ scrollY: 0, boundaryY: 1000, viewportH: 800 }), 0);
  assert.equal(blendAt({ scrollY: 5000, boundaryY: 1000, viewportH: 800 }), 1);
  assert.equal(blendAt({ scrollY: 550, boundaryY: 1000, viewportH: 800 }), 0.25);
});

test("toneVars devuelve las cinco variables del tono mezclado", () => {
  const papel = toneVars("paper", "ink", 0);
  assert.deepEqual(papel, {
    "--bg": "#FAF8F3",
    "--fg": "#29204F",
    "--muted": "#4A4358",
    "--accent": "#F1997B",
    "--line": "rgba(41,32,79,0.16)",
  });
  const tinta = toneVars("paper", "ink", 1);
  assert.deepEqual(tinta, {
    "--bg": "#29204F",
    "--fg": "#FAF8F3",
    "--muted": "#B5B3D6",
    "--accent": "#F1997B",
    "--line": "rgba(250,248,243,0.16)",
  });
});

test("toneVars: ir de tinta a papel es el camino inverso de ir de papel a tinta", () => {
  assert.deepEqual(toneVars("ink", "paper", 0.3), toneVars("paper", "ink", 0.7));
});

test("los tonos son los del diseño y su texto llega a 4,5:1 sobre su fondo", async () => {
  const { contraste } = await import("./helpers/contraste.mjs");
  assert.equal(TONES.paper.bg, "#FAF8F3");
  assert.equal(TONES.ink.bg, "#29204F");
  for (const [nombre, t] of Object.entries(TONES)) {
    assert.ok(contraste(t.fg, t.bg) >= 4.5, `${nombre}: fg ${contraste(t.fg, t.bg).toFixed(2)}`);
    assert.ok(contraste(t.muted, t.bg) >= 4.5, `${nombre}: muted ${contraste(t.muted, t.bg).toFixed(2)}`);
  }
});

test("durante el cambio el texto no se queda ilegible: menos del 15 % del recorrido baja de 3:1", async () => {
  const { contraste } = await import("./helpers/contraste.mjs");
  for (const [de, a] of [["paper", "ink"], ["ink", "paper"]]) {
    let malos = 0;
    const pasos = 200;
    for (let i = 0; i <= pasos; i++) {
      const v = toneVars(de, a, i / pasos);
      if (contraste(v["--fg"], v["--bg"]) < 3) malos++;
    }
    assert.ok(malos / pasos < 0.15, `${de}→${a}: ${((malos / pasos) * 100).toFixed(0)} % del recorrido por debajo de 3:1`);
  }
});
