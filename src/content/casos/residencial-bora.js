// Residencial Bora: contenido del caso completo. Sale de la ficha anterior (residencial-bora); sin datos nuevos.
const t = (es, en) => ({ es, en });

export default {
  origen: ["residencial-bora"],
  linea: t("Rebranding de una promoción residencial inspirado en los jardines de la Alhambra.", "Rebrand of a residential development inspired by the gardens of the Alhambra."),
  encargo: t(
    "Bora tenía una identidad anticuada e inconsistente que no estaba a la altura de la promoción. Necesitaba una marca elegante y serena que funcionara igual en la web, en el dossier comercial y en la obra.",
    "Bora had an outdated, inconsistent identity that didn’t live up to the development. It needed an elegant, calm brand that worked equally well on the website, in the sales brochure and on site.",
  ),
  idea: t(
    "La Alhambra como punto de partida: jardines, agua y piedra. Un verde Alhambra profundo con acentos rosa y aguamarina, y el contraste entre TAN Meringue, que aporta el carácter, y Montserrat, que da la lectura clara.",
    "The Alhambra as a starting point: gardens, water and stone. A deep Alhambra green with pink and aquamarine accents, and the contrast between TAN Meringue, which brings the character, and Montserrat, which keeps long text easy to read.",
  ),
  sistema: [
    { imagen: "assets/bora/bora-principal.webp", etiqueta: t("Logo principal", "Primary logo") },
    { imagen: "assets/bora/bora-verde-oscuro.webp", etiqueta: t("Negativo", "Reversed") },
    { color: "#3A4F44", etiqueta: t("Verde Alhambra", "Alhambra green") },
    { color: "#EED1E1", etiqueta: t("Rosa", "Pink") },
  ],
  piezas: [
    { imagen: "assets/bora/bora-manual.webp", alt: t("Manual de identidad de Residencial Bora", "Residencial Bora identity manual"), pie: t("Manual de identidad", "Identity manual"), fase: "papel" },
    { imagen: "assets/bora/cartel-cine.webp", alt: t("Cartel de una sesión de cine para la comunidad de Bora", "Poster for a film night for the Bora community"), pie: t("Cartel para la comunidad", "Community poster"), fase: "espacio" },
    { imagen: "assets/bora/email-cine.webp", alt: t("Email de la sesión de cine para la comunidad", "Film night email for the community"), pie: t("Email", "Email"), fase: "web" },
    { imagen: "assets/bora/ad-hogar-granada.webp", alt: t("Anuncio de campaña: nuevo hogar", "Campaign ad: a new home"), pie: t("Campaña · nuevo hogar", "Campaign · new home"), fase: "redes" },
    { imagen: "assets/bora/ad-entrada-inmediata.webp", alt: t("Anuncio de campaña: entrada inmediata", "Campaign ad: move in now"), pie: t("Campaña · entrada inmediata", "Campaign · move in now"), fase: "redes" },
    { imagen: "assets/bora/ad-story.webp", alt: t("Anuncio de campaña en formato story", "Campaign ad in story format"), pie: t("Story", "Story"), fase: "redes" },
  ],
  resultado: [
    { cifra: t("Web", "Web"), etiqueta: t("residencialbora.com, publicada en WordPress", "residencialbora.com, live on WordPress") },
    { cifra: t("Manual", "Manual"), etiqueta: t("de identidad: logo, versiones, paleta, tipografía y moodboard", "identity manual: logo, versions, palette, typography and moodboard") },
  ],
  enlaces: [{ href: "https://www.residencialbora.com", texto: t("Visitar residencialbora.com", "Visit residencialbora.com") }],
};
