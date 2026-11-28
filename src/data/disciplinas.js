// Las cinco disciplinas del anillo de la portada y los casos que enseña su ventanita (hasta tres cada una).
// Todo sale de las tarjetas de Trabajo: nombres, línea de resultado e imagen son los de la tarjeta, y un test
// comprueba que no se desvían. `count` es el número de tarjetas con esa disciplina en trabajo.html.

export const DISCIPLINAS = [
  {
    slug: "branding",
    es: "Branding e identidad",
    en: "Branding & identity",
    shortEs: "Branding",
    shortEn: "Branding",
    count: 5,
    examples: [
      { href: "kroma-living.html", img: "assets/logofolio/kroma-edificio.webp", es: "Kroma Living", en: "Kroma Living", lineEs: "Marca, web y redes en unos 2 meses", lineEn: "Brand, website and social in about 2 months" },
      { href: "arraygo.html", img: "assets/logofolio/array-coffee.webp", es: "ArrayGo", en: "ArrayGo", lineEs: "Identidad completa, manual de 27 páginas y landing", lineEn: "Full identity, 27-page brand book and landing page" },
      { href: "melendo.html", img: "assets/melendo/web-hero.webp", es: "Melendo", en: "Melendo", lineEs: "Identidad y web para un desarrollador full-stack", lineEn: "Identity and website for a full-stack developer" },
    ],
  },
  {
    slug: "web",
    es: "Web y UX/UI",
    en: "Web & UX/UI",
    shortEs: "Web",
    shortEn: "Web",
    count: 7,
    examples: [
      { href: "la-nucia-one.html", img: "assets/nucia/cover.webp", es: "La Nucía ONE", en: "La Nucía ONE", lineEs: "Web publicada · +450 leads en 3 meses", lineEn: "Live site · 450+ leads in 3 months" },
      { href: "blink-malaga.html", img: "assets/blinkweb/home.webp", es: "Blink Málaga · web", en: "Blink Málaga · web", lineEs: "Diseño en Figma y web en WordPress", lineEn: "Designed in Figma, built in WordPress" },
      { href: "residencial-bora.html", img: "assets/bora/bora-blanco.webp", es: "Residencial Bora", en: "Residencial Bora", lineEs: "Rebranding completo + landing en WordPress", lineEn: "Full rebrand + WordPress landing page" },
    ],
  },
  {
    slug: "campanas",
    es: "Campañas y paid media",
    en: "Campaigns & paid media",
    shortEs: "Campañas",
    shortEn: "Campaigns",
    count: 5,
    examples: [
      { href: "yugo-la-cartuja.html", img: "assets/yugo/promo-flashweek-1.webp", es: "Yugo La Cartuja", en: "Yugo La Cartuja", lineEs: "1.036 leads · 4,90 € por lead", lineEn: "1,036 leads · €4.90 per lead" },
      { href: "valldaura-66.html", img: "assets/valldaura/v-post-portada.webp", es: "Valldaura 66", en: "Valldaura 66", lineEs: "Formatos estáticos para Meta y Google + vídeo", lineEn: "Static Meta & Google formats + video" },
      { href: "unio-madrid.html", img: "assets/unio/unio-c2-2.webp", es: "Únio Madrid", en: "Únio Madrid", lineEs: "Formatos estáticos para Meta y Google + vídeo", lineEn: "Static Meta & Google formats + video" },
    ],
  },
  {
    slug: "redes",
    es: "Redes y contenido",
    en: "Social & content",
    shortEs: "Redes",
    shortEn: "Social",
    count: 4,
    examples: [
      { href: "blink-malaga.html", img: "assets/rrss/blink-1.webp", es: "Blink Málaga · redes", en: "Blink Málaga · social", lineEs: "De 0 a 173 seguidores en 10 meses", lineEn: "0 to 173 followers in 10 months" },
      { href: "lavidda.html", img: "assets/rrss/lavidda-car-1.webp", es: "Lavidda · redes", en: "Lavidda · social", lineEs: "12 piezas al mes · Instagram y LinkedIn", lineEn: "12 pieces a month · Instagram & LinkedIn" },
      { href: "consultora-inmobiliaria.html", img: "assets/rrss/consultora-2.webp", es: "Consultora inmobiliaria · redes", en: "Real estate consultancy · social", lineEs: "12 piezas al mes · Instagram y LinkedIn", lineEn: "12 pieces a month · Instagram & LinkedIn" },
    ],
  },
  {
    slug: "print",
    es: "Print y editorial",
    en: "Print & editorial",
    shortEs: "Print",
    shortEn: "Print",
    count: 2,
    examples: [
      { href: "consultora-inmobiliaria.html", img: "assets/dossier/dossier-cover.webp", es: "Marca en papel", en: "Brand on paper", lineEs: "Periódico de lanzamiento, 10+ dossieres y revista interna", lineEn: "Launch newspaper, 10+ dossiers and internal magazine" },
      { href: "ride-the-wave.html", img: "assets/ridethewave/poster-rojo.webp", es: "Ride the Wave", en: "Ride the Wave", lineEs: "+4.000 € recaudados · campaña solidaria", lineEn: "€4,000+ raised · charity campaign" },
    ],
  },
];
