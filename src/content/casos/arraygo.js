// ArrayGo: contenido del caso completo. Sale de la ficha anterior (arraygo); sin datos nuevos.
const t = (es, en) => ({ es, en });

export default {
  origen: ["arraygo"],
  linea: t("Identidad completa, papelería, merch y landing para ArrayGo Campus.", "Full identity, stationery, merch and landing page for ArrayGo Campus."),
  encargo: t(
    "ArrayGo Campus necesitaba una marca con energía, reconocible a distancia y fácil de llevar a papelería, merch, redes y web.",
    "ArrayGo Campus needed an energetic brand, recognisable from a distance and easy to carry into stationery, merch, social media and web.",
  ),
  idea: t(
    "Una paleta de rosas con negro y una trama de barras como recurso gráfico: piezas que se reconocen de lejos y que se aplican igual en una taza, una sudadera o una pantalla.",
    "A palette of pinks with black and a bar pattern as the graphic device: pieces you recognise from afar that work the same on a mug, a sweatshirt or a screen.",
  ),
  sistema: [
    { imagen: "assets/logofolio/array-logo-negro.webp", etiqueta: t("Logotipo", "Logo") },
    { imagen: "assets/logofolio/array-iso.webp", etiqueta: t("Isotipo", "Symbol") },
    { color: "#F33283", etiqueta: t("Poppy pink", "Poppy pink") },
    { imagen: "assets/logofolio/array-recurso-1.webp", etiqueta: t("Trama de barras", "Bar pattern") },
  ],
  piezas: [
    {
      video: { src: t("assets/logofolio/arraygo-brand-film.mp4", "assets/logofolio/arraygo-brand-film.mp4"), poster: t("assets/logofolio/arraygo-brand-film-poster.webp", "assets/logofolio/arraygo-brand-film-poster.webp") },
      alt: t("Brand film de ArrayGo", "ArrayGo brand film"), pie: t("Brand film", "Brand film"), fase: "idea",
    },
    { imagen: "assets/logofolio/array-papeleria.webp", alt: t("Papelería de ArrayGo", "ArrayGo stationery"), pie: t("Papelería", "Stationery"), fase: "papel" },
    { imagen: "assets/logofolio/array-tarjetas.webp", alt: t("Tarjetas de visita de ArrayGo", "ArrayGo business cards"), pie: t("Tarjetas", "Cards"), fase: "papel" },
    { imagen: "assets/logofolio/array-coffee.webp", alt: t("Packaging de café de ArrayGo", "ArrayGo coffee packaging"), pie: t("Packaging", "Packaging"), fase: "espacio" },
    { imagen: "assets/logofolio/array-sudadera.webp", alt: t("Sudadera con la marca ArrayGo", "ArrayGo branded sweatshirt"), pie: t("Merch", "Merch"), fase: "espacio" },
    { imagen: "assets/logofolio/array-edificio.webp", alt: t("La marca ArrayGo en el edificio", "The ArrayGo brand on the building"), pie: t("Edificio", "Building"), fase: "espacio" },
    // Capturas de dev.arraygocampus.com (diciembre de 2026): la web aún está en desarrollo.
    { imagen: "assets/webs/arraygo-escritorio.webp", alt: t("Web de ArrayGo en escritorio: «Start today. What comes next…?» y el buscador de residencias", "ArrayGo website on desktop: “Start today. What comes next…?” and the residence search"), pie: t("Web · en desarrollo", "Website · in development"), fase: "web" },
    { imagen: "assets/webs/arraygo-movil.webp", alt: t("Web de ArrayGo en el móvil", "ArrayGo website on mobile"), pie: t("Web en móvil", "Mobile website"), fase: "web" },
  ],
  // Manual de marca en 3D (Manual3D.astro): páginas sacadas de logofolio/arraygo-brandbook.pdf.
  manual: {
    titulo: t("El manual de marca", "The brand book"),
    texto: t(
      "Las normas de la marca en un solo documento: logotipo, paleta, tipografía, recursos gráficos y aplicaciones, para que cualquiera pueda usarla sin desvirtuarla.",
      "The brand’s rules in a single document: logo, palette, typography, graphic assets and applications, so anyone can use it without diluting it.",
    ),
    paginas: [1, 2, 3, 4, 5, 6, 7].map((i) => `assets/manuales/arraygo/p0${i}.webp`),
  },
  resultado: [
    { cifra: t("27", "27"), etiqueta: t("páginas de brand book, con aplicaciones en papelería, merchandising y redes sociales", "pages of brand book, with applications in stationery, merchandise and social media") },
  ],
  enlaces: [{ href: "https://arraygocampus.com", texto: t("Ver la web", "Visit the website") }],
};
