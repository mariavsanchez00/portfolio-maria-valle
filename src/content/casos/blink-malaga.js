// Blink Málaga: web y redes en un solo caso. Sale de las fichas anteriores blink-web y blink-malaga; sin datos nuevos.
const t = (es, en) => ({ es, en });

export default {
  origen: ["blink-web", "blink-malaga"],
  linea: t("La web y el Instagram de unos alojamientos flexibles, lanzados desde cero.", "The website and Instagram of a flexible-living brand, launched from scratch."),
  encargo: t(
    "Blink ofrece alojamiento por días, semanas o meses en el Málaga TechPark, para residentes y para empresas. Necesitaba una web que contara las dos ofertas por separado y una cuenta de Instagram que funcionara desde el primer día.",
    "Blink offers stays by the day, week or month at Málaga TechPark, for residents and for companies. It needed a website that told both offers apart and an Instagram account that worked from day one.",
  ),
  idea: t(
    "Un mismo sistema para las dos pantallas: componentes antes que pantallas en Figma, y el verde, el granate, el lima y el crema de Blink alternándose por bloques. En Instagram, plantillas fijas para espacios, eventos y preguntas frecuentes, para que cada pieza nueva salga rápido y mantenga la línea.",
    "One system for both screens: components before pages in Figma, and Blink’s green, maroon, lime and cream alternating by block. On Instagram, fixed templates for spaces, events and FAQs, so each new piece is quick to make and keeps the line.",
  ),
  sistema: [
    { color: "#104430", etiqueta: t("Verde", "Green") },
    { color: "#E4FF54", etiqueta: t("Lima", "Lime") },
    { color: "#A41848", etiqueta: t("Granate", "Maroon") },
    { imagen: "assets/blinkweb/figma-tipografias.webp", etiqueta: t("Tipografías en Figma", "Type styles in Figma") },
  ],
  piezas: [
    {
      video: { src: t("assets/rrss/blink-presentacion-es.mp4", "assets/rrss/blink-presentacion-en.mp4"), poster: t("assets/rrss/blink-presentacion-es-poster.webp", "assets/rrss/blink-presentacion-en-poster.webp") },
      alt: t("Presentación del lanzamiento de Blink Málaga en Instagram", "Blink Málaga Instagram launch overview"), pie: t("Presentación del proyecto", "Project overview"), fase: "idea",
    },
    { imagen: "assets/blinkweb/figma-componentes.webp", alt: t("Componentes de la web de Blink en Figma", "Blink website components in Figma"), pie: t("Design system", "Design system"), fase: "identidad" },
    { imagen: "assets/blinkweb/figma-pantallas.webp", alt: t("Pantallas de la web de Blink en Figma", "Blink website screens in Figma"), pie: t("Pantallas en Figma", "Screens in Figma"), fase: "web" },
    { imagen: "assets/blinkweb/home.webp", alt: t("Inicio de blinkmalaga.com", "blinkmalaga.com home page"), pie: t("Web en WordPress", "WordPress website"), fase: "web" },
    { imagen: "assets/rrss/blink-car-1.webp", alt: t("Portada de un carrusel de Blink Málaga", "Cover of a Blink Málaga carousel"), pie: t("Carrusel", "Carousel"), fase: "redes" },
    { imagen: "assets/rrss/blink-yoga.webp", alt: t("Post de evento de yoga de Blink Málaga", "Blink Málaga yoga event post"), pie: t("Eventos", "Events"), fase: "redes" },
  ],
  resultado: [
    { cifra: t("173", "173"), etiqueta: t("seguidores en agosto de 2026, desde cero en octubre de 2025", "followers in August 2026, from zero in October 2025") },
    { cifra: t("2.786", "2,786"), etiqueta: t("visualizaciones · ago. 2026", "views · Aug 2026") },
    { cifra: t("12", "12"), etiqueta: t("piezas al mes", "pieces a month") },
  ],
  enlaces: [
    { href: "https://www.blinkmalaga.com", texto: t("Visitar la web", "Visit the website") },
    { href: "https://www.instagram.com/blink_malaga/", texto: t("Ver en Instagram", "See it on Instagram") },
  ],
};
