// Script de un solo uso (fichas del archivo): la galería de tamaños dispares (.gal, con móviles dibujados) pasa al
// carrusel de piezas de los casos completos, como en Ride the Wave: todas a la misma altura y en su proporción real.
// Las piezas se listan a mano con su pie (es/en); el texto alternativo en español sale de la página y el inglés de
// la página o de esta lista. Se ejecuta desde la raíz del proyecto: node scripts/migracion/archivo-en-carrusel.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { medidas } from "../../src/lib/medidas.js";

const t = (es, en) => ({ es, en });
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PAGINAS = {
  "yugo-la-cartuja": [
    { src: "assets/yugo/promo-junio.webp", pie: t("Promoción de junio · story", "June promotion · story"), en: "Yugo La Cartuja · June promotion: a €590 gift voucher in services" },
    { src: "assets/yugo/open-day-04jul.webp", pie: t("Puertas abiertas · 4 de julio", "Open day · 4 July") },
    { src: "assets/yugo/open-day-17jul.webp", pie: t("Puertas abiertas · 17 de julio", "Open day · 17 July") },
    { src: "assets/yugo/promo-flashweek-1.webp", pie: t("Flash Week · cierre de campaña", "Flash Week · campaign close") },
    { src: "assets/yugo/promo-flashweek-2.webp", pie: t("Flash Week · cierre de campaña", "Flash Week · campaign close") },
    { src: "assets/yugo/reel-musica.mp4", pie: t("Vídeo · Meta y TikTok", "Video · Meta and TikTok"), label: t("Reel de Yugo La Cartuja con música", "Yugo La Cartuja reel with music") },
    { src: "assets/yugo/reel-resenas.mp4", pie: t("Vídeo · Meta y TikTok", "Video · Meta and TikTok"), label: t("Reel de Yugo La Cartuja con reseñas", "Yugo La Cartuja reel with reviews") },
    { src: "assets/yugo/email-visita-reserva-gana.webp", pie: t("Email «Visita, reserva, gana»", "“Visit, book, win” email"), en: "“Visit, book, win” follow-up email for Yugo La Cartuja leads" },
    { src: "assets/yugo/landing-final.webp", pie: t("Landing de reserva", "Booking landing page"), en: "Yugo La Cartuja booking landing page, final version" },
  ],
  "residencial-gregal": [
    { src: "assets/gregal/ad-vertical-comodidades.webp", pie: t("Vertical · comodidades", "Vertical · amenities"), en: "Vertical Residencial Gregal ad showing the complex’s amenities" },
    { src: "assets/gregal/ad-video.mp4", pie: t("Vídeo", "Video"), label: t("Vídeo publicitario de Residencial Gregal", "Residencial Gregal video ad") },
    { src: "assets/gregal/ad-cuadrado-ubicaciones.webp", pie: t("Cuadrado · ubicación", "Square · location"), en: "Square Residencial Gregal ad with distances to points of interest in Málaga" },
  ],
  "valldaura-66": [
    { src: "assets/valldaura/v-post-portada.webp", pie: t("Post · barrio", "Post · neighbourhood") },
    { src: "assets/valldaura/v-post-bajos.webp", pie: t("Post · jardines", "Post · gardens") },
    { src: "assets/valldaura/v-post-interiores.webp", pie: t("Post · interiores", "Post · interiors") },
    { src: "assets/valldaura/v-post-dark.webp", pie: t("Post · precio", "Post · price") },
    { src: "assets/valldaura/v-story-portada.webp", pie: t("Story · barrio", "Story · neighbourhood") },
    { src: "assets/valldaura/v-story-bajos.webp", pie: t("Story · jardines", "Story · gardens") },
    { src: "assets/valldaura/v-story-interiores.webp", pie: t("Story · interiores", "Story · interiors") },
    { src: "assets/valldaura/v-ad-mayo.mp4", pie: t("Mayo · vídeo", "May · video"), label: t("Vídeo de mayo de Valldaura 66", "Valldaura 66 May video") },
    { src: "assets/valldaura/v-story-mayo.mp4", pie: t("Mayo · story en vídeo", "May · video story"), label: t("Story en vídeo de mayo de Valldaura 66", "Valldaura 66 May video story") },
    { src: "assets/valldaura/v-showroom-post.webp", pie: t("Junio · showroom", "June · showroom") },
    { src: "assets/valldaura/v-showroom-story.webp", pie: t("Junio · showroom", "June · showroom") },
    { src: "assets/valldaura/v-banner-600.webp", pie: t("Display · 600 × 300", "Display · 600 × 300") },
    { src: "assets/valldaura/v-mpu-1.webp", pie: t("Display · 300 × 250", "Display · 300 × 250") },
    { src: "assets/valldaura/v-mpu-2.webp", pie: t("Display · 300 × 250", "Display · 300 × 250") },
    { src: "assets/valldaura/v-flyer-1.webp", pie: t("Flyer A4", "A4 flyer"), en: "Valldaura 66 A4 flyer" },
    { src: "assets/valldaura/v-flyer-2.webp", pie: t("Flyer A4", "A4 flyer"), en: "Valldaura 66 A4 flyer with a view of Barcelona" },
  ],
  "unio-madrid": [
    ...["c1-3", "c1-4", "c1-5", "c1-6", "c1-7", "c1-1"].map((n) => ({ src: `assets/unio/unio-${n}.webp`, pie: t("Meta · Rent. Enjoy.", "Meta · Rent. Enjoy.") })),
    ...["c2-2", "c2-3", "c2-4"].map((n) => ({ src: `assets/unio/unio-${n}.webp`, pie: t("Meta · promoción de septiembre", "Meta · September promotion") })),
    ...["2d-1", "2d-2", "2d-3", "2d-6"].map((n) => ({ src: `assets/unio/unio-${n}.webp`, pie: t("Una pieza por vivienda", "One ad per home") })),
    { src: "assets/unio/unio-google.webp", pie: t("Display · Google Ads", "Display · Google Ads"), en: "Únio Madrid ad for Google Ads" },
    { src: "assets/unio/unio-confidencial.mp4", pie: t("Display · El Confidencial", "Display · El Confidencial"), label: t("Anuncio en vídeo de Únio Madrid para El Confidencial", "Únio Madrid video ad for El Confidencial") },
  ],
};

/** El bloque `<div class="gal">…</div>` completo, contando divs anidados. */
function galeria(html) {
  const i = html.indexOf('<div class="gal">');
  if (i < 0) throw new Error("no hay galería");
  let d = 0;
  for (const m of html.slice(i).matchAll(/<(\/?)div\b[^>]*>/g)) {
    d += m[1] ? -1 : 1;
    if (d === 0) return { i, j: i + m.index + m[0].length };
  }
  throw new Error("galería sin cerrar");
}

const piezaHtml = (p, gal) => {
  const m = medidas(p.src);
  const pie = `<p class="piece__cap"><span lang="es">${p.pie.es}</span><span lang="en">${p.pie.en}</span></p>`;
  if (p.src.endsWith(".mp4")) {
    const v = (l) => `<video lang="${l}" class="pv" muted loop playsinline preload="none" aria-label="${esc(p.label[l])}"><source src="${p.src}" type="video/mp4"></video>`;
    const zoom = `<button class="piece__zoom" type="button" data-ampliar data-src-es="${p.src}" data-src-en="${p.src}" data-titulo-es="${esc(p.label.es)}" data-titulo-en="${esc(p.label.en)}"><span aria-hidden="true">⤢</span><span lang="es">Ver en grande</span><span lang="en">Watch full size</span></button>`;
    return `<li class="piece" style="--r:${m.ancho}/${m.alto}"><figure class="piece__media" data-reveal="clip">${v("es")}${v("en")}${zoom}</figure>${pie}</li>`;
  }
  const img = gal.match(new RegExp(`<img[^>]*src="${p.src.replace(/[.]/g, "\\.")}"[^>]*>`))?.[0];
  if (!img) throw new Error(`${p.src} no está en la galería`);
  const es = (img.match(/data-alt-es="([^"]*)"/) ?? img.match(/ alt="([^"]*)"/))[1];
  const en = p.en ? esc(p.en) : img.match(/data-alt-en="([^"]*)"/)?.[1];
  if (!es || !en) throw new Error(`${p.src}: falta el texto alternativo`);
  return `<li class="piece" style="--r:${m.ancho}/${m.alto}"><figure class="piece__media" data-reveal="clip"><img src="${p.src}" alt="${es}" data-alt-es="${es}" data-alt-en="${en}" loading="lazy"></figure>${pie}</li>`;
};

for (const [slug, piezas] of Object.entries(PAGINAS)) {
  const ruta = `src/content/pages/${slug}.html`;
  const html = readFileSync(ruta, "utf8");
  const { i, j } = galeria(html);
  const gal = html.slice(i, j);
  // Todas las imágenes y vídeos de la galería tienen que estar en la lista (nada se pierde sin querer).
  const enGaleria = [...gal.matchAll(/(?:<img[^>]*\ssrc|<video[^>]*data-src)="(assets\/[^"]+)"/g)].map((m) => m[1]);
  const faltan = enGaleria.filter((s) => !piezas.some((p) => p.src === s));
  if (faltan.length) throw new Error(`${slug}: faltan en la lista ${faltan.join(", ")}`);
  // La web en directo (iframe) no cabe en un carrusel: se queda encima, en su marco de navegador.
  const navegador = gal.match(/<figure class="m m--browser"[^>]*>(?:(?!<\/figure>)[\s\S])*<iframe[\s\S]*?<\/figure>/)?.[0] ?? "";
  const wrap = html.slice(0, i).match(/<div class="wrap"[^>]*>/g)?.pop();
  if (!wrap) throw new Error(`${slug}: la galería no está dentro de un .wrap`);
  const carrusel = `<section class="rtw-piezas" aria-label="Piezas"><div class="case-pieces"><div class="case-pieces__viewport"><ol class="case-pieces__track">${piezas.map((p) => piezaHtml(p, gal)).join("")}</ol></div></div></section>`;
  writeFileSync(ruta, html.slice(0, i) + navegador + "</div>" + carrusel + wrap + html.slice(j));
  console.log(`${slug}: ${piezas.length} piezas${navegador ? " (+ web en directo)" : ""}`);
}
