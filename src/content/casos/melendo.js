// Melendo: contenido del caso completo. Sale de la ficha anterior (melendo); sin datos nuevos.
// Las imágenes img-1 e img-2 (personas con portátil) no se usan: su origen está pendiente en LICENCIAS.md.
const t = (es, en) => ({ es, en });

export default {
  origen: ["melendo"],
  linea: t("Identidad visual y web para la marca de un desarrollador full-stack.", "Visual identity and website for a full-stack developer’s brand."),
  encargo: t(
    "Melendo es la marca de Daniel, desarrollador full-stack. La web tenía que presentar cuatro áreas muy distintas (frontend, backend, un PMS para hostelería e IA aplicada) como un mismo oficio, y hacerlo con carácter propio.",
    "Melendo is the brand of Daniel, a full-stack developer. The website had to present four very different areas (frontend, backend, a hospitality PMS and applied AI) as one craft, with a character of its own.",
  ),
  idea: t(
    "Cuatro mundos, un mismo oficio: cada área tiene su escena, una superficie vibrante para el frontend, un descenso por capas para el backend, el libro de una posada para el PMS y una conversación entre dos agentes para la IA.",
    "Four worlds, one craft: each area has its own scene, a vibrant surface for frontend, a descent through layers for backend, an inn’s guest book for the PMS and a conversation between two agents for AI.",
  ),
  sistema: [
    { imagen: "assets/melendo/iso.svg", etiqueta: t("Isotipo", "Symbol") },
    { color: "#496977", etiqueta: t("Azul pizarra", "Slate blue") },
    { color: "#AC6532", etiqueta: t("Cobre", "Copper") },
    { color: "#FFF9F2", etiqueta: t("Crema", "Cream") },
  ],
  piezas: [
    { imagen: "assets/melendo/logo-panel.webp", alt: t("Logotipo de Melendo", "Melendo logo"), pie: t("Logotipo", "Logo"), fase: "identidad" },
    { imagen: "assets/melendo/tipografia-t.webp", alt: t("Muestra tipográfica de Melendo", "Melendo type specimen"), pie: t("Tipografía", "Typography"), fase: "identidad" },
    { imagen: "assets/melendo/perfil.webp", alt: t("Imagen de perfil de Melendo", "Melendo profile image"), pie: t("Perfil", "Profile"), fase: "identidad" },
    { imagen: "assets/melendo/fondo.webp", alt: t("Fondo de pantalla de Melendo", "Melendo wallpaper"), pie: t("Fondo de pantalla", "Wallpaper"), fase: "identidad" },
    { imagen: "assets/melendo/web-hero.webp", alt: t("Web de Melendo", "Melendo website"), pie: t("Web bilingüe", "Bilingual website"), fase: "web" },
  ],
  resultado: [
    { cifra: t("Mayo 2026", "May 2026"), etiqueta: t("web publicada", "website live") },
    { cifra: t("Landing", "Landing"), etiqueta: t("+ páginas de proyecto", "+ project pages") },
  ],
  enlaces: [{ href: "https://melendo.app", texto: t("Ver la web", "Visit the website") }],
};
