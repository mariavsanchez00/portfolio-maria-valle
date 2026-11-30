// Consultora inmobiliaria: papel y redes en un solo caso. Sale de las fichas anteriores marca-en-papel y
// redes-consultora-inmobiliaria; sin datos nuevos y sin nombrar a la empresa.
const t = (es, en) => ({ es, en });

export default {
  origen: ["marca-en-papel", "redes-consultora-inmobiliaria"],
  linea: t("Una consultora inmobiliaria con más de 30 años, llevada en papel y en redes con una misma voz.", "A real estate consultancy with over 30 years behind it, carried across print and social media with one voice."),
  encargo: t(
    "La consultora necesitaba todo su material bajo una misma voz: dossieres de servicios para captar clientes, cartelería para promociones y eventos, una revista interna para el equipo y dos redes con tonos distintos, cercana en Instagram y corporativa en LinkedIn.",
    "The consultancy needed all its material under one voice: service brochures to win clients, signage for developments and events, an internal magazine for the team, and two social channels with different tones, warm on Instagram and corporate on LinkedIn.",
  ),
  idea: t(
    "Una retícula para todo: dossieres, folletos y revista comparten jerarquía para leerse como una sola marca, y cada pieza se diseña para imprimirse y para enviarse en PDF sin rehacerla. En redes, una línea gráfica para cada canal y un calendario conjunto.",
    "One grid for everything: brochures, leaflets and magazine share a hierarchy so they read as one brand, and every piece is designed to be printed and sent as a PDF without redoing it. On social, a visual line for each channel and a shared calendar.",
  ),
  sistema: [
    { imagen: "assets/rrss/consultora-avatar.webp", etiqueta: t("Avatar de las redes", "Social avatar") },
    { color: "#8E2A45", etiqueta: t("Granate", "Maroon") },
    { color: "#2B2B2B", etiqueta: t("Grafito", "Graphite") },
    { color: "#F2ECE8", etiqueta: t("Arena", "Sand") },
  ],
  piezas: [
    {
      video: { src: t("assets/rrss/consultora-presentacion-es.mp4", "assets/rrss/consultora-presentacion-en.mp4"), poster: t("assets/rrss/consultora-presentacion-es-poster.webp", "assets/rrss/consultora-presentacion-en-poster.webp") },
      alt: t("Presentación de las redes de la consultora", "Overview of the consultancy’s social media"), pie: t("Presentación del proyecto", "Project overview"), fase: "idea",
    },
    { imagen: "assets/dossier/dossier-mockup.webp", alt: t("Dossier de servicios de la consultora", "The consultancy’s services brochure"), pie: t("Dossieres de servicios", "Service brochures"), fase: "papel" },
    // Carpeta corporativa: fotos de María (noviembre de 2026), encuadradas y corregidas de color, sin IA.
    { imagen: "assets/carpeta/carpeta-portada.webp", alt: t("Carpeta corporativa de la consultora, cerrada, con el logo en la portada", "The consultancy’s corporate folder, closed, with the logo on the cover"), pie: t("Carpeta · portada", "Folder · cover"), fase: "papel" },
    { imagen: "assets/carpeta/carpeta-interior.webp", alt: t("Carpeta corporativa abierta: la trama de la marca por dentro y un bolsillo negro troquelado", "The corporate folder open: the brand pattern inside and a black die-cut pocket"), pie: t("Carpeta · interior", "Folder · inside"), fase: "papel" },
    { imagen: "assets/carpeta/carpeta-trasera.webp", alt: t("Trasera negra de la carpeta, con la web y las redes de la consultora", "The folder’s black back cover, with the consultancy’s website and social media"), pie: t("Carpeta · trasera", "Folder · back cover"), fase: "papel" },
    { imagen: "assets/periodico/periodico-portada-impresa.webp", alt: t("Portada del periódico de lanzamiento impreso", "Front page of the printed launch newspaper"), pie: t("Periódico de lanzamiento · 8 páginas", "Launch newspaper · 8 pages"), fase: "papel" },
    { imagen: "assets/periodico/periodico-doble-pagina-impresa.webp", alt: t("Doble página del periódico de lanzamiento", "Spread from the launch newspaper"), pie: t("Doble página", "Spread"), fase: "papel" },
    { imagen: "assets/rrss/consultora-car-1.webp", alt: t("Portada de un carrusel de fin de obra", "Cover of a project-completion carousel"), pie: t("Carrusel · fin de obra", "Carousel · project completion"), fase: "redes" },
    { imagen: "assets/rrss/consultora-mapa.webp", alt: t("Post con el mapa de proyectos", "Post with the project map"), pie: t("Post · Instagram", "Post · Instagram"), fase: "redes" },
  ],
  // Packaging del 30 aniversario: caja en 3D con las caras del arte final (Box3D.astro) y la foto real.
  objeto: {
    titulo: t("Packaging del 30 aniversario", "30th anniversary packaging"),
    texto: t(
      "Una caja regalo para clientes que se abre en dos puertas. Dentro, la botella, dos copas y los accesorios encajan en un troquel a medida; en las puertas, la historia de los 30 años y los servicios de la consultora.",
      "A client gift box that opens like two doors. Inside, the bottle, two glasses and the accessories sit in a custom die-cut insert; the doors carry the 30-year story and the consultancy’s services.",
    ),
    foto: {
      src: "assets/packaging/caja-cerrada.webp",
      alt: t("La caja regalo cerrada, con el logo sobre la lengüeta que une las dos puertas", "The closed gift box, with the logo on the tab that joins the two doors"),
    },
  },
  resultado: [
    { cifra: t("1", "1"), etiqueta: t("periódico impreso para lanzar dos marcas", "printed newspaper to launch two brands") },
    { cifra: t("10+", "10+"), etiqueta: t("dossieres de servicios corporativos", "corporate service brochures") },
    { cifra: t("12", "12"), etiqueta: t("piezas al mes · 6 Instagram + 6 LinkedIn", "pieces a month · 6 Instagram + 6 LinkedIn") },
  ],
  enlaces: [],
};
