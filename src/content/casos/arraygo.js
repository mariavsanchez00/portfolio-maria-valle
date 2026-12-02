// ArrayGo: contenido del caso completo. Sale de la ficha anterior (arraygo); sin datos nuevos.
const t = (es, en) => ({ es, en });

export default {
  origen: ["arraygo"],
  linea: t("Identidad completa, papelería, merch y diseño web para ArrayGo Campus.", "Full identity, stationery, merch and web design for ArrayGo Campus."),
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
  ],
  // La web (WebShow.astro): páginas enteras de dev.arraygocampus.com, capturadas en diciembre de 2026 (en desarrollo).
  // Idiomas y ciudades, de su menú y su título: es, en, fr, ca, eu; Pamplona, Sevilla y Salamanca.
  web: {
    titulo: t("La web", "The website"),
    texto: t(
      "La energía de la marca, llevada a una web entera: rosa, negro y la trama de barras en cada sección. La diseñé en Figma: el buscador de residencias, la página de cada residencia, las promociones y el área de cliente. Hoy la mantengo yo, con Claude conectado al CMS.",
      "The brand’s energy, carried into a whole website: pink, black and the bar pattern in every section. I designed it in Figma: the residence search, each residence’s page, promotions and the customer area. Today I maintain it myself, with Claude connected to the CMS.",
    ),
    cifras: [
      { n: "5", l: t("idiomas", "languages") },
      { n: "3", l: t("ciudades", "cities") },
    ],
    dominio: "arraygocampus.com",
    // Mientras la web nueva no se publique en arraygocampus.com, el botón lleva a la versión en desarrollo.
    url: "https://dev.arraygocampus.com",
    paginas: [
      { nombre: t("Inicio", "Home"), ruta: "/es/inicio", src: "assets/webs/arraygo-inicio.webp", alt: t("Página de inicio de la web de ArrayGo, de arriba abajo: «Start today. What comes next…?», promociones, ubicaciones, servicios, espacios, familias, la app y preguntas frecuentes", "ArrayGo home page, top to bottom: “Start today. What comes next…?”, promotions, locations, services, spaces, families, the app and FAQs") },
      { nombre: t("Una residencia", "A residence"), ruta: "/es/sevilla/la-cartuja", src: "assets/webs/arraygo-residencia.webp", alt: t("Página de la residencia de La Cartuja, en Sevilla: habitaciones, espacios, mapa, equipo y reseñas", "La Cartuja residence page, Seville: rooms, spaces, map, team and reviews") },
      { nombre: t("Familias", "Families"), ruta: "/es/familias", src: "assets/webs/arraygo-familias.webp", alt: t("Página para familias de la web de ArrayGo", "ArrayGo website page for families") },
    ],
    movil: { src: "assets/webs/arraygo-movil.webp", alt: t("Inicio de la web de ArrayGo en el móvil", "ArrayGo home page on mobile") },
    nota: t("Capturas de la versión en desarrollo, diciembre de 2026", "Screenshots of the version in development, December 2026"),
  },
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
  enlaces: [{ href: "https://dev.arraygocampus.com", texto: t("Ver la web", "Visit the website") }],
};
