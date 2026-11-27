import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { shouldPlayIntro } from "../src/scripts/intro.js";
import { introGuard } from "../src/scripts/intro-guard.js";
import { dockTransform } from "../src/scripts/header-logo.js";
import { leerDist } from "./helpers/html.mjs";
import { todas } from "./helpers/paginas.mjs";

test("shouldPlayIntro: solo en la portada, la primera vez de la visita y con movimiento completo", () => {
  assert.equal(shouldPlayIntro({ pathname: "/", seen: false, mode: "full" }), true);
  assert.equal(shouldPlayIntro({ pathname: "/index.html", seen: false, mode: "full" }), true);
});

test("shouldPlayIntro: no se repite en la misma visita", () => {
  assert.equal(shouldPlayIntro({ pathname: "/", seen: true, mode: "full" }), false);
});

test("shouldPlayIntro: un enlace directo a una ficha o a otra página no tiene entrada", () => {
  assert.equal(shouldPlayIntro({ pathname: "/kroma-living.html", seen: false, mode: "full" }), false);
  assert.equal(shouldPlayIntro({ pathname: "/trabajo.html", seen: false, mode: "full" }), false);
  assert.equal(shouldPlayIntro({ pathname: "/sobre-mi.html", seen: false, mode: "full" }), false);
});

test("shouldPlayIntro: con movimiento reducido o sin JavaScript no hay entrada", () => {
  assert.equal(shouldPlayIntro({ pathname: "/", seen: false, mode: "reduced" }), false);
  assert.equal(shouldPlayIntro({ pathname: "/", seen: false, mode: "full", jsEnabled: false }), false);
  assert.equal(shouldPlayIntro({ pathname: "/", seen: false, mode: "full", jsEnabled: true }), true);
});

// El script en línea de la cabecera (se ejecuta antes de pintar) repite esa regla: aquí se comprueba que no se desvía.
function ejecutarGuardia({ pathname, visto, sistemaReduce, mvMotion, almacenamientoBloqueado = false }) {
  const clases = new Set();
  const temporizadores = [];
  const guardado = (valor) => ({ getItem: () => { if (almacenamientoBloqueado) throw new Error("bloqueado"); return valor; } });
  const entorno = {
    document: { documentElement: { classList: { add: (c) => clases.add(c), remove: (c) => clases.delete(c) } } },
    location: { pathname },
    sessionStorage: guardado(visto ? "1" : null),
    localStorage: guardado(mvMotion ?? null),
    matchMedia: () => ({ matches: sistemaReduce }),
    setTimeout: (fn, ms) => temporizadores.push({ fn, ms }),
  };
  vm.runInNewContext(introGuard, entorno);
  return { activa: clases.has("mv-intro"), clases, temporizadores };
}

test("la guardia de la cabecera coincide con shouldPlayIntro en todas las combinaciones", () => {
  for (const pathname of ["/", "/index.html", "/kroma-living.html", "/trabajo.html"]) {
    for (const visto of [false, true]) {
      for (const sistemaReduce of [false, true]) {
        for (const mvMotion of [null, "pause", "play"]) {
          const mode = sistemaReduce || mvMotion === "pause" ? "reduced" : "full";
          const esperado = shouldPlayIntro({ pathname, seen: visto, mode });
          const { activa } = ejecutarGuardia({ pathname, visto, sistemaReduce, mvMotion });
          assert.equal(activa, esperado, JSON.stringify({ pathname, visto, sistemaReduce, mvMotion }));
        }
      }
    }
  }
});

test("la guardia no rompe la página si el almacenamiento está bloqueado y suelta la clase pase lo que pase", () => {
  const bloqueado = ejecutarGuardia({ pathname: "/", visto: false, sistemaReduce: false, almacenamientoBloqueado: true });
  assert.equal(bloqueado.activa, false);
  const normal = ejecutarGuardia({ pathname: "/", visto: false, sistemaReduce: false });
  assert.equal(normal.activa, true);
  assert.equal(normal.temporizadores.length, 1, "falta el temporizador de seguridad");
  assert.ok(normal.temporizadores[0].ms >= 6000 && normal.temporizadores[0].ms <= 12000);
  normal.temporizadores[0].fn();
  assert.equal(normal.clases.has("mv-intro"), false, "el temporizador de seguridad debe quitar la clase");
});

test("dockTransform: el wordmark se encoge hasta el tamaño del logo de la cabecera y se alinea con él", () => {
  const portada = { left: 48, width: 500 };
  const cabecera = { left: 52, width: 100 };
  assert.deepEqual(dockTransform({ progress: 0, hero: portada, header: cabecera }), { x: 0, scale: 1 });
  assert.deepEqual(dockTransform({ progress: 1, hero: portada, header: cabecera }), { x: 4, scale: 0.2 });
  const mitad = dockTransform({ progress: 0.5, hero: portada, header: cabecera });
  assert.equal(mitad.x, 2);
  assert.equal(mitad.scale, 0.6);
});

test("dockTransform: el progreso se limita a 0..1", () => {
  const portada = { left: 48, width: 500 };
  const cabecera = { left: 52, width: 100 };
  assert.deepEqual(dockTransform({ progress: -1, hero: portada, header: cabecera }), { x: 0, scale: 1 });
  assert.deepEqual(dockTransform({ progress: 3, hero: portada, header: cabecera }), { x: 4, scale: 0.2 });
});

test("la capa y la guardia de la entrada están solo en la portada, y la guardia va en la cabecera antes de la hoja de estilos", () => {
  const portada = leerDist("index");
  assert.match(portada, /<mv-intro[^>]*\bid="intro"[^>]*\baria-hidden="true"/);
  assert.ok(portada.includes('sessionStorage.getItem("mv-intro")'), "falta la guardia");
  assert.ok(portada.indexOf('sessionStorage.getItem("mv-intro")') < portada.indexOf("</head>"), "la guardia va en <head>");
  assert.ok(portada.indexOf('sessionStorage.getItem("mv-intro")') < portada.indexOf('rel="stylesheet"'), "la guardia va antes de las hojas de estilo");
  for (const p of todas.filter((n) => n !== "index")) {
    assert.doesNotMatch(leerDist(p), /<mv-intro|mv-intro"/, `${p} no debe llevar la entrada`);
  }
});

test("sin JavaScript la capa de la entrada nunca se muestra: solo existe bajo html.mv-intro", async () => {
  const { cssDeDist } = await import("./helpers/paginas.mjs");
  const { reglas } = await import("./helpers/dom.mjs");
  const lista = reglas(cssDeDist());
  const base = lista.find((r) => r.selectores.includes("mv-intro"));
  assert.equal(base?.decl.display, "none", "mv-intro debe ocultarse por defecto");
  const visible = lista.filter((r) => r.selectores.some((s) => /html\.mv-intro\s+mv-intro/.test(s)) && r.decl.display === "block");
  assert.ok(visible.length > 0, "la capa solo se muestra con html.mv-intro");
});
