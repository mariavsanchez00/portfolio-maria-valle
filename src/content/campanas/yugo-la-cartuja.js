// Yugo La Cartuja: escena horizontal de la campaña (CampaignScene.astro). Generado por scripts/migracion/campanas.mjs a
// partir de la ficha anterior; las frases cortas y las cifras se pueden editar aquí.
const t = (es, en) => ({ es, en });

export default {
  titulo: "Yugo La Cartuja",
  linea: {"es":"Campaña de paid media en Google Ads y Meta para una residencia universitaria en Sevilla: landing, creatividades por oleada, vídeo y email.","en":"Paid media campaign on Google Ads and Meta for a student residence in Seville: landing page, creatives for each wave, video and email."},
  facts: "<dl class=\"facts\" data-reveal=\"fade\"><div><dt>Sector</dt><dd><span lang=\"es\">Alojamiento universitario · residencia</span><span lang=\"en\">Student housing · residence</span></dd></div><div><dt><span lang=\"es\">Ubicación</span><span lang=\"en\">Location</span></dt><dd><span lang=\"es\">La Cartuja, Sevilla</span><span lang=\"en\">La Cartuja, Seville</span></dd></div><div><dt><span lang=\"es\">Año</span><span lang=\"en\">Year</span></dt><dd><span lang=\"es\">2026 · junio–julio</span><span lang=\"en\">2026 · June–July</span></dd></div><div><dt><span lang=\"es\">Mi rol</span><span lang=\"en\">My role</span></dt><dd><span lang=\"es\">Campaña 360: landing, creatividades, vídeo y email.</span><span lang=\"en\">360 campaign: landing page, creatives, video and email.</span></dd></div><div><dt><span lang=\"es\">Herramientas</span><span lang=\"en\">Tools</span></dt><dd>Illustrator · Photoshop · Canva · WordPress · Google Ads · Meta Ads</dd></div></dl>",
  enlaces: "<div class=\"case__links\" data-reveal=\"fade\"><a class=\"btn btn--line\" href=\"trabajo\"><span lang=\"es\">Todo el trabajo</span><span lang=\"en\">All work</span> <span class=\"arr\">→</span></a></div>",
  secuencia: [
    { tipo: "presentacion", es: {"src":"assets/yugo/yugo-presentacion-es.mp4","poster":"assets/yugo/yugo-presentacion-es-poster.webp","label":"Presentación del caso Yugo La Cartuja: oleadas de creatividades, vídeo, landing, email y resultados"}, en: {"src":"assets/yugo/yugo-presentacion-en.mp4","poster":"assets/yugo/yugo-presentacion-en-poster.webp","label":"Yugo La Cartuja case overview: creative waves, video, landing page, email and results"} },
    { tipo: "texto", es: "Dos meses. Una campaña casi cada semana.", en: "Two months. A campaign almost every week." },
    { tipo: "pieza", src: "assets/yugo/promo-junio.webp", alt: t("Yugo La Cartuja — promoción de junio: bono regalo de 590 € en servicios", "Yugo La Cartuja · June promotion: a €590 gift voucher in services") },
    { tipo: "pieza", src: "assets/yugo/open-day-04jul.webp", alt: t("Anuncio de Yugo La Cartuja: jornada de puertas abiertas del 4 de julio", "Yugo La Cartuja ad: open day on 4 July") },
    { tipo: "pieza", src: "assets/yugo/open-day-17jul.webp", alt: t("Anuncio de Yugo La Cartuja: jornada de puertas abiertas del 17 de julio", "Yugo La Cartuja ad: open day on 17 July") },
    { tipo: "cifra", cifra: t("1.036", "1,036"), etiqueta: t("leads captados en la campaña paid", "leads captured by the paid campaign") },
    { tipo: "pieza", src: "assets/yugo/promo-flashweek-1.webp", alt: t("Anuncio de Yugo La Cartuja: Flash Week, habitación individual por 699 € al mes", "Yugo La Cartuja ad: Flash Week, single room for €699 a month") },
    { tipo: "pieza", src: "assets/yugo/promo-flashweek-2.webp", alt: t("Anuncio de Yugo La Cartuja: Flash Week, habitación individual con cocina y terraza, dos semanas gratis", "Yugo La Cartuja ad: Flash Week, single room with kitchen and terrace, two weeks free") },
    { tipo: "texto", es: "La landing cambiaba con cada promoción.", en: "The landing page changed with every promotion." },
    { tipo: "video", src: "assets/yugo/reel-musica.mp4", alt: t("Reel de Yugo La Cartuja con música", "Yugo La Cartuja reel with music") },
    { tipo: "video", src: "assets/yugo/reel-resenas.mp4", alt: t("Reel de Yugo La Cartuja con reseñas", "Yugo La Cartuja reel with reviews") },
    { tipo: "cifra", cifra: t("4,90 €", "€4.90"), etiqueta: t("coste medio por lead", "average cost per lead") },
    { tipo: "pieza", src: "assets/yugo/email-visita-reserva-gana.webp", alt: t("Email de seguimiento “Visita, reserva, gana” para los leads de Yugo La Cartuja", "“Visit, book, win” follow-up email for Yugo La Cartuja leads") },
    { tipo: "pieza", src: "assets/yugo/landing-final.webp", alt: t("Landing de reserva de Yugo La Cartuja, versión final", "Yugo La Cartuja booking landing page, final version") },
    { tipo: "cifra", cifra: t("66 %", "66%"), etiqueta: t("de ocupación, partiendo de un 50 %", "occupancy, up from 50%") },
  ],
};
