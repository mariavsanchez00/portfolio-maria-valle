// Visor de vídeos: los botones «Ver en grande» de las piezas (CasePage.astro) abren el vídeo en un diálogo, con
// controles y sonido, en el idioma de la página. Se cierra con Esc, con el botón o pulsando fuera del vídeo.

/** Conecta los botones de ampliar de la página. Devuelve la función que lo deshace. */
export function initLightbox() {
  const botones = [...document.querySelectorAll("[data-ampliar]")];
  if (!botones.length) return () => {};
  let dialogo = null;

  const cerrar = () => dialogo?.close();
  const abrir = (boton) => {
    const lang = document.body.dataset.lang === "en" ? "en" : "es";
    dialogo = document.createElement("dialog");
    dialogo.className = "lightbox";
    dialogo.setAttribute("aria-label", boton.dataset[lang === "en" ? "tituloEn" : "tituloEs"] ?? "");
    const video = document.createElement("video");
    video.src = boton.dataset[lang === "en" ? "srcEn" : "srcEs"];
    video.controls = true;
    video.muted = false;
    video.playsInline = true;
    video.autoplay = true;
    const x = document.createElement("button");
    x.type = "button";
    x.className = "lightbox__close";
    x.setAttribute("aria-label", lang === "en" ? "Close video" : "Cerrar vídeo");
    x.textContent = "×";
    x.addEventListener("click", cerrar);
    dialogo.append(x, video);
    // Pulsar fuera del vídeo (en el fondo del diálogo) también cierra.
    dialogo.addEventListener("click", (e) => {
      if (e.target === dialogo) cerrar();
    });
    dialogo.addEventListener("close", () => {
      video.pause();
      dialogo.remove();
      dialogo = null;
      boton.focus();
    });
    document.body.append(dialogo);
    dialogo.showModal();
    // La pieza sigue reproduciéndose en silencio detrás: se pausa mientras se ve en grande.
    boton.closest("figure")?.querySelectorAll("video").forEach((v) => v.pause());
  };

  const alPulsar = (e) => abrir(e.currentTarget);
  botones.forEach((b) => b.addEventListener("click", alPulsar));
  return () => {
    botones.forEach((b) => b.removeEventListener("click", alPulsar));
    cerrar();
  };
}
