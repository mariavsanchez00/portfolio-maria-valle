import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { raiz, leerDist } from "./helpers/html.mjs";
import { medidas } from "../src/lib/medidas.js";

export const CAMPANAS = ["yugo-la-cartuja", "residencial-gregal", "valldaura-66", "unio-madrid"];

for (const slug of CAMPANAS) {
  test(`${slug}: la campaña es una escena horizontal con creatividades, cifras y frases cortas en los dos idiomas`, () => {
    const html = leerDist(slug);
    const escena = html.match(/<section class="camp"[\s\S]*?<\/section>/)?.[0];
    assert.ok(escena, "no hay escena de campaña");
    assert.doesNotMatch(html, /class="rtw-piezas"|class="gal"|class="block"/, "queda la ficha antigua");
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
    assert.match(escena, /<h1 class="camp__title" id="camp-titulo" data-reveal="lines">/);
    assert.match(escena, /<dl class="facts">/);
    const textos = [...escena.matchAll(/<p class="camp__item camp__texto"><span lang="es">[^<]+<\/span><span lang="en">[^<]+<\/span><\/p>/g)];
    assert.ok(textos.length >= 2, `${textos.length} frases`);
    const cifras = [...escena.matchAll(/<span class="camp__n"><span lang="es">[^<]*\d[^<]*<\/span><span lang="en">[^<]*\d[^<]*<\/span><\/span>/g)];
    assert.ok(cifras.length >= 2, `${cifras.length} cifras`);
    const piezas = [...escena.matchAll(/<figure class="camp__item camp__media[^"]*" style="--r:(\d+)\/(\d+);--y:-?\d+vh">([\s\S]*?)<\/figure>/g)];
    assert.ok(piezas.length >= 3, `${piezas.length} creatividades`);
    for (const [, w, h, dentro] of piezas) {
      const src = dentro.match(/(?:poster|<img src|<source src)="(assets\/[^"]+\.(?:webp|png|mp4))"/)[1];
      assert.ok(existsSync(join(raiz, "public", src)), src);
      const m = medidas(src);
      assert.equal(`${w}/${h}`, `${m.ancho}/${m.alto}`, src);
      if (/<img/.test(dentro)) assert.match(dentro, /data-alt-es="[^"]+" data-alt-en="[^"]+"/, src);
      else assert.match(dentro, /<button class="piece__zoom" type="button" data-ampliar/, `${src}: vídeo sin «Ver en grande»`);
    }
    assert.match(escena, /class="case__links"/);
  });
}

test("la escena se ancla y recorre en horizontal con el scroll, con entradas por elemento, y respeta el movimiento reducido", () => {
  const js = readFileSync(join(raiz, "src", "scripts", "scenes", "campaign.js"), "utf8");
  assert.match(js, /containerAnimation: mover/);
  assert.match(js, /pin: true/);
  assert.match(js, /mv:motion/);
  assert.match(js, /countText/);
  const boot = readFileSync(join(raiz, "src", "scripts", "boot.js"), "utf8");
  assert.match(boot, /mount\(\(\) => initCampaign\(gsap, ScrollTrigger\)\)/);
  const css = readFileSync(join(raiz, "src", "styles", "campaign.css"), "utf8");
  assert.match(css, /\.camp__pin\{overflow-x:auto/, "sin JavaScript, fila con scroll horizontal");
});
