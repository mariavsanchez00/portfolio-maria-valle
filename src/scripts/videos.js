// Vídeos de las fichas y de la portada: se cargan cuando se acercan a la pantalla, se reproducen mientras se ven
// y se pausan al salir. Con movimiento reducido no arrancan solos: enseñan el póster y llevan controles.

const reducido = () => document.documentElement.dataset.motion === "reduced";
const reproducir = (v) => {
  const p = v.play?.();
  if (p?.catch) p.catch(() => {});
};

/** Conecta todos los vídeos de la página. Devuelve la función que lo deshace. */
export function initVideos() {
  const observadores = [];

  // Vídeos que se cargan al acercarse (`data-src`) y reproducen solos.
  const perezosos = [...document.querySelectorAll("video[data-src]")];
  if (perezosos.length) {
    const cargar = (v) => {
      if (!v.getAttribute("src")) v.setAttribute("src", v.getAttribute("data-src"));
      if (!reducido()) reproducir(v);
    };
    if (!("IntersectionObserver" in window)) perezosos.forEach(cargar);
    else {
      const io = new IntersectionObserver(
        (entradas) =>
          entradas.forEach((e) => {
            const v = e.target;
            if (e.isIntersecting) cargar(v);
            else if (v.getAttribute("src") && v.pause) v.pause();
          }),
        { rootMargin: "300px 0px" },
      );
      perezosos.forEach((v) => io.observe(v));
      observadores.push(io);
    }
  }

  // Vídeos `.pv`: se reproducen cuando se ve más de un tercio.
  const enVista = [...document.querySelectorAll("video.pv")];
  if (enVista.length) {
    if (!("IntersectionObserver" in window)) enVista.forEach((v) => (v.controls = true));
    else {
      const io = new IntersectionObserver(
        (entradas) =>
          entradas.forEach((e) => {
            const v = e.target;
            if (e.isIntersecting) {
              if (!reducido()) reproducir(v);
            } else v.pause();
          }),
        { threshold: 0.35 },
      );
      enVista.forEach((v) => io.observe(v));
      observadores.push(io);
    }
  }

  // Con movimiento reducido: póster y controles, sin reproducción automática.
  const aplicarModo = () => {
    document.querySelectorAll("video").forEach((v) => {
      if (reducido()) {
        if (v.getAttribute("data-src") && !v.getAttribute("src")) v.setAttribute("src", v.getAttribute("data-src"));
        v.pause();
        v.removeAttribute("autoplay");
        if (!v.controls) {
          v.controls = true;
          v.setAttribute("data-mv-controls", "");
        }
      } else {
        if (v.hasAttribute("data-mv-controls")) {
          v.controls = false;
          v.removeAttribute("data-mv-controls");
        }
        const r = v.getBoundingClientRect();
        if (v.getAttribute("src") && r.bottom > 0 && r.top < window.innerHeight) reproducir(v);
      }
    });
  };
  if (reducido()) aplicarModo();
  document.addEventListener("mv:motion", aplicarModo);

  return () => {
    observadores.forEach((io) => io.disconnect());
    document.removeEventListener("mv:motion", aplicarModo);
  };
}
