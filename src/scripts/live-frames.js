// Webs en vivo dentro de un marco (`.m--live`): el iframe se maqueta a 1440 px y se escala al ancho del marco.

/** Escala los iframes de la página. Devuelve la función que lo deshace. */
export function initLiveFrames() {
  const observadores = [];
  document.querySelectorAll(".m--live").forEach((marco) => {
    const iframe = marco.querySelector("iframe");
    if (!iframe) return;
    const ajustar = () => {
      iframe.style.transform = `scale(${marco.clientWidth / 1440})`;
    };
    ajustar();
    const ro = new ResizeObserver(ajustar);
    ro.observe(marco);
    observadores.push(ro);
  });
  return () => observadores.forEach((ro) => ro.disconnect());
}
