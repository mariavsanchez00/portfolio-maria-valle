// Una sola fuente para los casos: la portada, Trabajo, la rueda, la ficha y el «siguiente caso» leen de aquí.
// Los datos (sector, año, rol, cifras) salen de las fichas publicadas; lo que una ficha no dice queda en null.
// Las portadas son las mejores imágenes que ya existen; cuando María entregue las nuevas
// (docs/casos-recursos-pendientes.md) basta con cambiar la ruta aquí.

const t = (es, en = es) => ({ es, en });

/** Las seis fases de llevar una marca: la rueda de la portada y la `fase` de cada pieza. */
export const FASES = [
  { id: "idea", nombre: t("La idea", "The idea"), frase: t("Entender la historia antes de dibujar nada.", "Understand the story before drawing anything.") },
  { id: "identidad", nombre: t("Identidad", "Identity"), frase: t("Logo, color, tipografía y voz.", "Logo, colour, type and voice.") },
  { id: "papel", nombre: t("Papel", "Print"), frase: t("Manuales, dossieres y editorial.", "Brand books, brochures and editorial.") },
  { id: "espacio", nombre: t("Espacio", "Space"), frase: t("Cartelería, packaging y objeto.", "Signage, packaging and objects.") },
  { id: "web", nombre: t("Web", "Web"), frase: t("Landings y webs que se publican.", "Landing pages and websites that go live.") },
  { id: "redes", nombre: t("Redes", "Social"), frase: t("Lanzamiento y línea del feed.", "Launch and a feed with its own line.") },
];

/** @type {Array<object>} */
export const CASOS = [
  // ── Destacados ──
  {
    slug: "kroma-living", nombre: "Kroma Living", destacado: true, orden: 1,
    colores: { fondo: "#1D1C3B", tinta: "#1D1C3B", acento: "#E8764B" },
    logo: null,
    portada: { src: "assets/portadas/kroma-living.webp", alt: t("Kroma Living: el manual de marca impreso sobre una mesa de piedra", "Kroma Living: the printed brand book on a stone table"), posicion: "50% 70%" },
    portadaHover: { src: "assets/logofolio/kroma-botellas.webp", alt: t("Kroma Living: botellas con la marca", "Kroma Living: branded bottles") },
    disciplinas: t("Identidad · Manual · Web · Redes", "Identity · Brand book · Web · Social"),
    anio: "2026",
    herramientas: "Illustrator · InDesign · Figma · Claude · Vercel · GitHub",
    rol: t("Identidad completa, manual de marca, diseño web y línea de redes.", "Full identity, brand guidelines, web design and social media line."),
    sector: t("Inmobiliario · living", "Real estate · living"),
  },
  {
    slug: "residencial-bora", nombre: "Residencial Bora", destacado: true, orden: 2,
    colores: { fondo: "#3A4F44", tinta: "#3A4F44", acento: "#F1997B" },
    logo: null,
    portada: { src: "assets/portadas/residencial-bora.webp", alt: t("Residencial Bora: el logo principal del manual, impreso sobre una mesa de piedra", "Residencial Bora: the main logo from the brand manual, printed on a stone table"), posicion: "50% 65%" },
    portadaHover: { src: "assets/bora/ad-alquiler.webp", alt: t("Residencial Bora: anuncio de pisos de obra nueva en alquiler", "Residencial Bora: ad for new-build flats to rent") },
    disciplinas: t("Rebranding · Landing · Dossier", "Rebrand · Landing · Brochure"),
    anio: "2025",
    herramientas: "Illustrator · InDesign · Canva · WordPress",
    rol: t("Rebranding completo y diseño y montaje de la landing en WordPress.", "Full rebrand, plus design and build of the WordPress landing page."),
    sector: t("Inmobiliario · residencial", "Real estate · residential"),
  },
  {
    slug: "blink-malaga", nombre: "Blink Málaga", destacado: true, orden: 3,
    colores: { fondo: "#0B3D24", tinta: "#0B3D24", acento: "#9BC53D" },
    logo: null,
    portada: { src: "assets/portadas/blink-malaga.webp", alt: t("Blink Málaga: la web en un portátil sobre una mesa de piedra", "Blink Málaga: the website on a laptop on a stone table"), posicion: "50% 55%" },
    portadaHover: { src: "assets/rrss/blink-sky.webp", alt: t("Blink Málaga: post de B/Sky, la terraza del edificio", "Blink Málaga: B/Sky post, the building’s rooftop") },
    disciplinas: t("Web · Lanzamiento en redes", "Web · Social launch"),
    anio: "2025–26",
    herramientas: "Figma · WordPress · Canva · Illustrator · Metricool",
    rol: t("Diseño UX/UI y web en WordPress, y lanzamiento y gestión de Instagram.", "UX/UI design and WordPress site, plus Instagram launch and management."),
    sector: t("Inmobiliario · alojamientos flexibles", "Real estate · flexible living"),
  },
  {
    slug: "arraygo", nombre: "ArrayGo", destacado: true, orden: 4,
    colores: { fondo: "#000000", tinta: "#000000", acento: "#F33283" },
    logo: null,
    portada: { src: "assets/portadas/arraygo.webp", alt: t("ArrayGo: la portada del manual de marca impresa sobre una mesa de piedra", "ArrayGo: the brand book cover printed on a stone table"), posicion: "50% 65%" },
    portadaHover: { src: "assets/logofolio/array-tarjetas.webp", alt: t("ArrayGo: tarjetas de visita", "ArrayGo: business cards") },
    disciplinas: t("Identidad · Brand book · Web", "Identity · Brand book · Web"),
    anio: "2026",
    herramientas: "Illustrator · InDesign · Figma · Canva · Claude · Vercel · GitHub",
    rol: t("Identidad y diseño web.", "Identity and web design."),
    sector: null,
  },
  {
    slug: "melendo", nombre: "Melendo", destacado: true, orden: 5,
    colores: { fondo: "#493220", tinta: "#493220", acento: "#AC6532" },
    logo: null,
    portada: { src: "assets/portadas/melendo.webp", alt: t("Melendo: la web en un portátil sobre una mesa de piedra", "Melendo: the website on a laptop on a stone table"), posicion: "50% 50%" },
    portadaHover: { src: "assets/melendo/fondo.webp", alt: t("Melendo: el isotipo sobre el fondo de pantalla de la marca", "Melendo: the symbol on the brand wallpaper") },
    disciplinas: t("Identidad · Web", "Identity · Web"),
    anio: "2026",
    rol: t("Identidad visual y diseño web.", "Visual identity and web design."),
    sector: t("Desarrollo de software a medida", "Custom software development"),
  },
  {
    slug: "consultora-inmobiliaria", nombre: t("Consultora inmobiliaria", "Real estate consultancy"), destacado: true, orden: 6,
    colores: { fondo: "#2B2B2B", tinta: "#2B2B2B", acento: "#8E2A45" },
    logo: null,
    portada: { src: "assets/portadas/consultora-inmobiliaria.webp", alt: t("Dossier general de la consultora, impreso sobre una mesa de piedra", "The consultancy’s general brochure, printed on a stone table"), posicion: "50% 65%" },
    portadaHover: { src: "assets/packaging/caja-cerrada.webp", alt: t("La caja regalo del 30 aniversario, cerrada", "The 30th anniversary gift box, closed") },
    disciplinas: t("Papel · Editorial · Redes", "Print · Editorial · Social"),
    anio: "2025–26",
    herramientas: "InDesign · Illustrator · Canva · Claude · Metricool",
    rol: t("Diseño editorial, artes finales y diseño y gestión de redes.", "Editorial design, print-ready artwork and social media design and management."),
    sector: t("Inmobiliario · servicios corporativos", "Real estate · corporate services"),
  },

  // ── Archivo ──
  {
    // Recopilación de las piezas impresas de todo el portfolio (src/content/campanas/en-papel.js), la primera del
    // archivo para que una imprenta la encuentre enseguida.
    slug: "en-papel", nombre: t("En papel", "In print"), destacado: false, orden: 0,
    colores: { fondo: "#1C2035", tinta: "#1C2035", acento: "#F1997B" }, logo: null,
    portada: { src: "assets/impresos/iberhogar-tarjetas.webp", alt: t("En papel: tarjetas de visita de IberHogar", "In print: IberHogar business cards"), posicion: "50% 50%" },
    peek: "assets/impresos/iberhogar-rollup.webp", portadaHover: null, disciplinas: t("Papel · Cartelería · Papelería", "Print · Posters · Stationery"), anio: "2025–26",
    rol: t("Diseño de piezas impresas: cartelería, papelería, editorial y packaging.", "Print design: posters, stationery, editorial and packaging."),
    sector: null,
  },
  {
    slug: "yugo-la-cartuja", nombre: "Yugo La Cartuja", destacado: false, orden: 1,
    colores: { fondo: "#5A3E85", tinta: "#5A3E85", acento: "#F1997B" }, logo: null,
    portada: { src: "assets/yugo/promo-flashweek-1.webp", alt: t("Yugo La Cartuja: creatividad de campaña", "Yugo La Cartuja: campaign creative"), posicion: "50% 50%" },
    peek: "assets/yugo/promo-flashweek-1.webp", portadaHover: null, disciplinas: t("Campaña", "Campaign"), anio: "2026",
    rol: t("Campaña 360: landing, creatividades, vídeo y email.", "360 campaign: landing page, creatives, video and email."),
    sector: t("Alojamiento universitario · residencia", "Student housing · residence"),
  },
  {
    slug: "residencial-gregal", nombre: "Residencial Gregal", destacado: false, orden: 2,
    colores: { fondo: "#FBEDE6", tinta: "#1A1535", acento: "#F1997B" }, logo: null,
    portada: { src: "assets/gregal/ad-vertical-comodidades.webp", alt: t("Residencial Gregal: anuncio de campaña", "Residencial Gregal: campaign ad"), posicion: "50% 50%" },
    peek: "assets/gregal/ad-vertical-comodidades.webp", portadaHover: null, disciplinas: t("Campaña · Landing", "Campaign · Landing"), anio: "2025",
    rol: t("Landing en WordPress y creatividades de campaña.", "WordPress landing page and campaign creatives."),
    sector: t("Inmobiliario · obra nueva", "Real estate · new build"),
  },
  {
    slug: "valldaura-66", nombre: "Valldaura 66", destacado: false, orden: 3,
    colores: { fondo: "#1E1C1C", tinta: "#1E1C1C", acento: "#F1997B" }, logo: null,
    portada: { src: "assets/valldaura/v-post-portada.webp", alt: t("Valldaura 66: post de campaña", "Valldaura 66: campaign post"), posicion: "50% 50%" },
    peek: "assets/valldaura/v-post-portada.webp", portadaHover: null, disciplinas: t("Campaña", "Campaign"), anio: "2025–26",
    rol: t("Creatividades de campaña para Meta y Google, y vídeo.", "Campaign creatives for Meta and Google, plus video."),
    sector: t("Inmobiliario · obra nueva en venta", "Real estate · new build for sale"),
  },
  {
    slug: "unio-madrid", nombre: "Únio Madrid", destacado: false, orden: 4,
    colores: { fondo: "#3D4194", tinta: "#3D4194", acento: "#F1997B" }, logo: null,
    portada: { src: "assets/unio/unio-c2-2.webp", alt: t("Únio Madrid: creatividad de campaña", "Únio Madrid: campaign creative"), posicion: "50% 50%" },
    peek: "assets/unio/unio-c2-2.webp", portadaHover: null, disciplinas: t("Campaña", "Campaign"), anio: "2025–26",
    rol: t("Creatividades de campaña para Meta y Google, y vídeo.", "Campaign creatives for Meta and Google, plus video."),
    sector: t("Inmobiliario · alquiler de obra nueva", "Real estate · new-build rental"),
  },
  {
    slug: "lavidda", nombre: "Lavidda", destacado: false, orden: 5,
    colores: { fondo: "#003A4F", tinta: "#003A4F", acento: "#F1997B" }, logo: null,
    portada: { src: "assets/rrss/lavidda-car-1.webp", alt: t("Lavidda: carrusel de Instagram", "Lavidda: Instagram carousel"), posicion: "50% 50%" },
    peek: "assets/rrss/lavidda-b.webp", portadaHover: null, disciplinas: t("Campaña · Redes", "Campaign · Social"), anio: "2026",
    rol: t("Línea editorial y piezas para redes.", "Editorial line and social media pieces."),
    sector: t("Inmobiliario · alquiler", "Real estate · rental"),
  },
  {
    slug: "la-nucia-one", nombre: "La Nucía ONE", destacado: false, orden: 6,
    colores: { fondo: "#29204F", tinta: "#29204F", acento: "#F1997B" }, logo: null,
    portada: { src: "assets/nucia/cover.webp", alt: t("La Nucía ONE: página de inicio", "La Nucía ONE: home page"), posicion: "0% 0%" },
    peek: "assets/nucia/home.webp", portadaHover: null, disciplinas: t("Web · UX/UI", "Web · UX/UI"), anio: "2026",
    rol: t("Diseño UX/UI completo, maquetación y desarrollo web.", "End-to-end UX/UI design plus web layout and build."),
    sector: null,
  },
  {
    slug: "helia", nombre: "Hëlia", destacado: false, orden: 7,
    colores: { fondo: "#F0E7CE", tinta: "#1A1535", acento: "#F1997B" }, logo: null,
    portada: { src: "assets/helia/fachada.webp", alt: t("Hëlia: el logotipo en la fachada", "Hëlia: the logo on the façade"), posicion: "50% 50%" },
    peek: "assets/cadena/helia-logo.webp", portadaHover: null, disciplinas: t("Identidad", "Identity"), anio: "2026",
    rol: t("Logotipo y base de identidad.", "Logo and identity foundations."),
    sector: null,
  },
  {
    slug: "ride-the-wave", nombre: "Ride the Wave", destacado: false, orden: 8,
    colores: { fondo: "#F5DBD3", tinta: "#1A1535", acento: "#F1997B" }, logo: null,
    portada: { src: "assets/ridethewave/poster-rojo.webp", alt: t("Ride the Wave: cartel", "Ride the Wave: poster"), posicion: "50% 50%" },
    peek: "assets/ridethewave/poster-rojo.webp", portadaHover: null, disciplinas: t("Cartelería · Campaña solidaria", "Posters · Charity campaign"), anio: "2026",
    rol: t("Cartelería y material de campaña.", "Posters and campaign material."),
    sector: t("Acción social · cartelería", "Social action · posters"),
  },
];

const porOrden = (a, b) => a.orden - b.orden;

/** Los seis casos completos, en su orden. */
export const destacados = () => CASOS.filter((c) => c.destacado).sort(porOrden);

/** Los casos del archivo, en su orden. */
export const archivo = () => CASOS.filter((c) => !c.destacado).sort(porOrden);

/** El siguiente caso dentro de su propio grupo (destacados o archivo), en bucle. */
export function siguiente(slug) {
  const caso = CASOS.find((c) => c.slug === slug);
  if (!caso) throw new Error(`No hay ningún caso «${slug}»`);
  const grupo = caso.destacado ? destacados() : archivo();
  return grupo[(grupo.indexOf(caso) + 1) % grupo.length];
}

/** El anterior dentro de su grupo, en bucle. */
export function anterior(slug) {
  const caso = CASOS.find((c) => c.slug === slug);
  if (!caso) throw new Error(`No hay ningún caso «${slug}»`);
  const grupo = caso.destacado ? destacados() : archivo();
  return grupo[(grupo.indexOf(caso) - 1 + grupo.length) % grupo.length];
}

const PAPEL = "#FAF8F3";
const TINTA = "#1A1535";
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

/** El color de texto (papel o tinta noche) que más contraste da sobre `fondo`. */
export const colorTexto = (fondo) => (ratio(PAPEL, fondo) >= ratio(TINTA, fondo) ? PAPEL : TINTA);

/** El nombre del caso en un idioma (algunos se traducen). */
export const nombreEn = (caso, lang) => (typeof caso.nombre === "string" ? caso.nombre : caso.nombre[lang]);
