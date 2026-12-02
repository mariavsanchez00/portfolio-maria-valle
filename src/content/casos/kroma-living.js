// Kroma Living: contenido del caso completo. Sale de la ficha anterior (kroma-living); sin datos nuevos.
const t = (es, en) => ({ es, en });

export default {
  origen: ["kroma-living"],
  linea: t("Una marca de emotional living, de la primera idea a la pieza publicada.", "An emotional living brand, from the first idea to the published piece."),
  encargo: t(
    "Kroma Living nacía como marca nueva y tenía que salir con marca, web y redes en unos dos meses.",
    "Kroma Living was a brand-new brand and had to launch with identity, website and social media in about two months.",
  ),
  idea: t(
    "El emotional living: diseñar desde cómo debe sentirse vivir en un espacio, no solo desde lo que ofrece. De ahí sale el símbolo, dos «O» que se cruzan en un degradado suave, el espectro que da nombre a Kroma.",
    "Emotional living: designing from how living in a space should feel, not only from what it offers. That is where the symbol comes from, two overlapping “O”s in a soft gradient, the spectrum behind the name Kroma.",
  ),
  sistema: [
    { imagen: "assets/logofolio/kroma-bb-construccion.webp", etiqueta: t("Símbolo y construcción", "Symbol and construction") },
    { imagen: "assets/logofolio/kroma-bb-paleta.webp", etiqueta: t("Paleta kromática", "Kromatic palette") },
    { imagen: "assets/logofolio/kroma-bb-tipografia.webp", etiqueta: t("Sistema tipográfico", "Type system") },
    { color: "#E8764B", etiqueta: t("Terracota, el acento cálido", "Terracotta, the warm accent") },
  ],
  piezas: [
    {
      video: { src: t("assets/logofolio/kroma-brand-film.mp4", "assets/logofolio/kroma-brand-film.mp4"), poster: t("assets/logofolio/kroma-brand-film-poster.webp", "assets/logofolio/kroma-brand-film-poster.webp") },
      alt: t("Brand film de Kroma Living", "Kroma Living brand film"), pie: t("Brand film", "Brand film"), fase: "idea",
    },
    { imagen: "assets/logofolio/kroma-iso.webp", logo: true, alt: t("Isotipo de Kroma Living", "Kroma Living symbol"), pie: t("Isotipo", "Symbol"), fase: "identidad" },
    { imagen: "assets/logofolio/kroma-bb-aplicaciones.webp", alt: t("Página de aplicaciones del manual de marca de Kroma Living", "Applications page of the Kroma Living brand book"), pie: t("Manual de 32 páginas", "32-page brand book"), fase: "papel" },
    { imagen: "assets/logofolio/kroma-botellas.webp", alt: t("Botellas con la marca Kroma Living", "Kroma Living branded bottles"), pie: t("Packaging", "Packaging"), fase: "espacio" },
    { imagen: "assets/logofolio/kroma-edificio.webp", alt: t("Fachada del edificio con la marca Kroma Living", "Building façade with the Kroma Living brand"), pie: t("Fachada", "Façade"), fase: "espacio" },
  ],
  // La web (WebShow.astro): páginas enteras de dev.kromaliving.com, capturadas en diciembre de 2026 (en desarrollo).
  // Idiomas y residencias, contados en su menú: es, en, fr, ca, eu; Valdebebas, Sant Cugat y Bilbao.
  web: {
    titulo: t("La web", "The website"),
    texto: t(
      "La marca no se queda en el papel: la web lleva el mismo degradado y la misma calma a cada pantalla. La diseñé en Figma: el buscador de estancias, la página de cada residencia, las reservas y el área de cliente. Hoy la mantengo yo, con Claude conectado al CMS.",
      "The brand doesn’t stay on paper: the website carries the same gradient and the same calm to every screen. I designed it in Figma: the stay search, each residence’s page, bookings and the customer area. Today I maintain it myself, with Claude connected to the CMS.",
    ),
    cifras: [
      { n: "5", l: t("idiomas", "languages") },
      { n: "3", l: t("residencias con página propia", "residences with their own page") },
    ],
    dominio: "kromaliving.com",
    // Mientras la web nueva no se publique en kromaliving.com, el botón lleva a la versión en desarrollo.
    url: "https://dev.kromaliving.com",
    paginas: [
      { nombre: t("Inicio", "Home"), ruta: "/es/inicio", src: "assets/webs/kroma-inicio.webp", alt: t("Página de inicio de la web de Kroma Living, de arriba abajo: «Diseñado para sentirse», la rueda de estancias, tipologías, Kroma Business y preguntas frecuentes", "Kroma Living home page, top to bottom: “Designed to be felt”, the stay wheel, apartment types, Kroma Business and FAQs") },
      { nombre: t("Una residencia", "A residence"), ruta: "/es/kroma-valdebebas", src: "assets/webs/kroma-residencia.webp", alt: t("Página de Kroma Valdebebas: apartamentos, zonas comunes, mapa, reseñas y la app", "Kroma Valdebebas page: apartments, common areas, map, reviews and the app") },
      { nombre: t("Para empresas", "For companies"), ruta: "/es/kroma-business", src: "assets/webs/kroma-business.webp", alt: t("Página de Kroma Business: alojamiento para equipos que se mueven", "Kroma Business page: housing for teams on the move") },
    ],
    movil: { src: "assets/webs/kroma-movil.webp", alt: t("Inicio de la web de Kroma Living en el móvil", "Kroma Living home page on mobile") },
    nota: t("Capturas de la versión en desarrollo, diciembre de 2026", "Screenshots of the version in development, December 2026"),
  },
  // Manual de marca en 3D (Manual3D.astro): páginas sacadas de logofolio/kroma-brandbook.pdf.
  manual: {
    titulo: t("El manual de marca", "The brand book"),
    texto: t(
      "Las normas de la marca en un solo documento: logotipo, símbolo, paleta, degradado y trama, tipografía y cómo se aplican, para que cualquiera pueda usarla sin desvirtuarla.",
      "The brand’s rules in a single document: logo, symbol, palette, gradient and pattern, typography and how they’re applied, so anyone can use it without diluting it.",
    ),
    paginas: [1, 2, 3, 4, 5, 6, 7].map((i) => `assets/manuales/kroma-living/p0${i}.webp`),
  },
  resultado: [
    { cifra: t("2 meses", "2 months"), etiqueta: t("aprox. de la primera idea a marca, web y redes publicadas", "approx. from the first idea to published brand, website and social media") },
    { cifra: t("32", "32"), etiqueta: t("páginas de manual de marca, con aplicaciones", "pages of brand guidelines, with applications") },
  ],
  enlaces: [{ href: "https://dev.kromaliving.com", texto: t("Ver la web", "Visit the website") }],
};
