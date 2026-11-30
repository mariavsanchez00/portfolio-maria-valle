import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { raiz, leerDist } from "./helpers/html.mjs";
import { destacados } from "../src/data/casos.js";
import { estadoCaja, brillo, GIRO_INICIAL } from "../src/scripts/scenes/box3d.js";

const casi = (a, b, msg) => assert.ok(Math.abs(a - b) < 0.5, `${msg}: ${a} ≠ ${b}`);

test("estadoCaja: empieza cerrada en tres cuartos, da una vuelta entera y al final abre las puertas", () => {
  const ini = estadoCaja(0);
  casi(ini.giro, GIRO_INICIAL, "giro inicial");
  assert.equal(ini.apertura, 0);
  const vuelta = estadoCaja(0.6);
  casi(vuelta.giro, GIRO_INICIAL + 360, "tras la vuelta");
  assert.equal(vuelta.apertura, 0);
  const fin = estadoCaja(1);
  assert.equal(fin.apertura, 1);
  assert.ok(fin.giro > GIRO_INICIAL + 360 && fin.giro <= 360, `de frente al abrir: ${fin.giro}`);
});

test("estadoCaja: la apertura solo crece y se limita a [0, 1] fuera del recorrido", () => {
  let antes = -1;
  for (let p = 0; p <= 1.0001; p += 0.05) {
    const { apertura } = estadoCaja(p);
    assert.ok(apertura >= antes, `la apertura baja en ${p}`);
    antes = apertura;
  }
  assert.deepEqual(estadoCaja(-1), estadoCaja(0));
  assert.deepEqual(estadoCaja(2), estadoCaja(1));
});

test("brillo: la cara de frente a la luz es la más clara y ninguna queda negra", () => {
  assert.equal(brillo(0, 0), 1);
  assert.ok(brillo(180, 0) >= 0.7);
  assert.ok(brillo(90, 0) < brillo(0, 0));
  assert.equal(brillo(370, 0), brillo(10, 0));
});

const caso = "consultora-inmobiliaria";

test("la caja en 3D sale solo en el caso de la consultora, dentro de «Las piezas»", () => {
  for (const c of destacados()) {
    const html = leerDist(c.slug);
    const tiene = /class="box3d"/.test(html);
    assert.equal(tiene, c.slug === caso, `${c.slug}: box3d ${tiene ? "sobra" : "falta"}`);
  }
  const html = leerDist(caso);
  const piezas = html.slice(html.indexOf('<section id="piezas"'), html.indexOf('<section id="resultado"'));
  assert.match(piezas, /class="box3d"/);
});

test("todas las caras de la caja existen en dist y el bloque es decorativo para lectores de pantalla", () => {
  const html = leerDist(caso);
  const bloque = html.match(/<div class="box3d__stage"[\s\S]*?<!-- \/box3d -->/)?.[0];
  assert.ok(bloque, "no hay escenario de la caja");
  assert.match(bloque, /aria-hidden="true"/);
  const rutas = [...bloque.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1].replace(/["']/g, ""));
  for (const nombre of ["caja-trasera", "caja-interior", "caja-puerta-izq", "caja-puerta-der", "caja-puerta-izq-dentro", "caja-puerta-der-dentro", "caja-lengueta"]) {
    const ruta = rutas.find((r) => r.endsWith(`${nombre}.webp`));
    assert.ok(ruta, `falta la cara ${nombre}`);
    assert.ok(existsSync(join(raiz, "dist", ruta)), `no existe dist/${ruta}`);
  }
});

test("la lengüeta por detrás usa la forma en reflejo: girada 180°, su lado recto queda pegado a la puerta", () => {
  const html = leerDist(caso);
  const dorso = html.match(/<div class="box3d__f box3d__tab box3d__tab--back"[^>]*>/)?.[0];
  assert.ok(dorso, "falta el dorso de la lengüeta");
  assert.match(dorso, /mask-image:url\(assets\/packaging\/caja-lengueta-dorso\.webp\)/);
  assert.doesNotMatch(dorso, /caja-lengueta\.webp/);
});

test("la caja tiene título y texto en los dos idiomas y una foto real con alt en ES y EN", () => {
  const html = leerDist(caso);
  const bloque = html.match(/<div class="box3d"[\s\S]*?<!-- \/box3d -->/)[0];
  assert.match(bloque, /<h3[^>]*>[\s\S]*lang="es"[\s\S]*lang="en"[\s\S]*<\/h3>/);
  const foto = bloque.match(/<img class="box3d__foto"[^>]*>/)?.[0];
  assert.ok(foto, "falta la foto real de la caja");
  assert.match(foto, /alt="[^"]+"/);
  assert.match(foto, /data-alt-es="[^"]+"/);
  assert.match(foto, /data-alt-en="[^"]+"/);
  const src = foto.match(/src="([^"]+)"/)[1];
  assert.ok(existsSync(join(raiz, "dist", src)), `no existe dist/${src}`);
});

test("boot.js monta la caja y la escena respeta el movimiento reducido", () => {
  const boot = readFileSync(join(raiz, "src", "scripts", "boot.js"), "utf8");
  assert.match(boot, /mount\(\(\) => initBox3D\(gsap, ScrollTrigger\)\)/);
  const js = readFileSync(join(raiz, "src", "scripts", "scenes", "box3d.js"), "utf8");
  assert.match(js, /mv:motion/);
  const css = readFileSync(join(raiz, "src", "styles", "case.css"), "utf8");
  assert.match(css, /data-motion="reduced"[^{]*\.box3d|\.box3d[^{]*data-motion="reduced"/);
});
