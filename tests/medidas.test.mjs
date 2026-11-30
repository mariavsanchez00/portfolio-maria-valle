import { test } from "node:test";
import assert from "node:assert/strict";
import { medidas } from "../src/lib/medidas.js";
import { leerDist } from "./helpers/html.mjs";
import { destacados } from "../src/data/casos.js";

test("medidas lee ancho y alto de WebP (con y sin canal alfa) y PNG", () => {
  assert.deepEqual(medidas("assets/packaging/caja-cerrada.webp"), { ancho: 1200, alto: 1500 });
  assert.deepEqual(medidas("assets/rrss/consultora-avatar.webp"), { ancho: 720, alto: 720 });
  assert.deepEqual(medidas("assets/favicon/icon-192.png"), { ancho: 192, alto: 192 });
});

test("medidas lee ancho y alto de un vídeo MP4 (cabecera tkhd)", () => {
  assert.deepEqual(medidas("assets/logofolio/kroma-brand-film.mp4"), { ancho: 1280, alto: 720 });
  assert.deepEqual(medidas("assets/yugo/reel-musica.mp4"), { ancho: 720, alto: 1280 });
  assert.deepEqual(medidas("assets/unio/unio-confidencial.mp4"), { ancho: 300, alto: 600 });
});

test("medidas falla con un formato que no conoce", () => {
  assert.throws(() => medidas("assets/melendo/iso.svg"), /formato/);
});

for (const caso of destacados()) {
  test(`${caso.slug}: cada pieza lleva la proporción real de su imagen o póster, sin recortes`, () => {
    const html = leerDist(caso.slug);
    const piezas = [...html.matchAll(/<li class="piece(?: is-small)?" style="--r:(\d+)\/(\d+)[^"]*"[\s\S]*?<\/li>/g)];
    assert.ok(piezas.length > 0, "no hay piezas con proporción");
    assert.equal(piezas.length, (html.match(/<li class="piece/g) ?? []).length, "alguna pieza no lleva --r");
    // Las pequeñas van en una casilla de proporción fija (movil.test.mjs comprueba que no se estiran).
    for (const [li, w, h] of piezas.filter(([li]) => !li.includes("is-small"))) {
      const src = li.match(/(?:poster|src)="(assets\/[^"]+\.(?:webp|png))"/)[1];
      const m = medidas(src);
      assert.equal(`${w}/${h}`, `${m.ancho}/${m.alto}`, src);
    }
  });
}
