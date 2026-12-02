import { test } from "node:test";
import assert from "node:assert/strict";
import { leerDist } from "./helpers/html.mjs";
import { archivoRehecho } from "./helpers/paginas.mjs";
import { medidas } from "../src/lib/medidas.js";

// Las fichas del archivo cuya galería pasó al carrusel de los casos (piezas a la misma altura, sin recortes).
// Yugo, Gregal, Valldaura y Únio pasaron después a la escena de campaña (campana.test.mjs).
const CON_CARRUSEL = ["ride-the-wave"];

test("las fichas con carrusel ya no se comparan con la web anterior", () => {
  for (const p of CON_CARRUSEL) assert.ok(archivoRehecho.includes(p), p);
});

for (const pagina of CON_CARRUSEL) {
  test(`${pagina}: la galería de tamaños dispares pasa al carrusel, con cada pieza en su proporción real y en los dos idiomas`, () => {
    const html = leerDist(pagina);
    assert.doesNotMatch(html, /class="gal"/, "queda la galería antigua");
    assert.doesNotMatch(html, /class="mk[ "]/, "quedan los móviles dibujados de la galería antigua");
    const seccion = html.match(/<section class="rtw-piezas"[\s\S]*?<\/section>/)?.[0];
    assert.ok(seccion, "no hay carrusel de piezas");
    const piezas = [...seccion.matchAll(/<li class="piece" style="--r:(\d+)\/(\d+)">([\s\S]*?)<\/li>/g)];
    assert.ok(piezas.length >= 3, `solo ${piezas.length} piezas`);
    assert.equal(piezas.length, (seccion.match(/<li class="piece/g) ?? []).length, "alguna pieza sin proporción");
    for (const [, w, h, li] of piezas) {
      const src = li.match(/(?:src|data-src)="(assets\/[^"]+\.(?:webp|png|mp4))"/)[1];
      const m = medidas(src);
      assert.equal(`${w}/${h}`, `${m.ancho}/${m.alto}`, src);
      if (/<video/.test(li)) {
        assert.match(li, /<video lang="es"[^>]*aria-label="[^"]+"/, `${src}: vídeo sin etiqueta en español`);
        assert.match(li, /<video lang="en"[^>]*aria-label="[^"]+"/, `${src}: vídeo sin etiqueta en inglés`);
        assert.match(li, /<button class="piece__zoom" type="button" data-ampliar/, `${src}: vídeo sin «Ver en grande»`);
      } else {
        assert.match(li, /data-alt-es="[^"]+"/, src);
        assert.match(li, /data-alt-en="[^"]+"/, src);
      }
      assert.match(li, /<p class="piece__cap"><span lang="es">[^<]+<\/span><span lang="en">[^<]+<\/span><\/p>/, `${src}: pie`);
    }
  });
}
