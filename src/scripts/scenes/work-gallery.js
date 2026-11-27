// «Trabajo seleccionado»: galería horizontal anclada. La pantalla se fija y, al bajar, los casos pasan de lado a
// lado; las imágenes se mueven un poco más lento que su marco (profundidad); contador 01/06 y barra de progreso.
// Sin JavaScript, por debajo de 820 px, con puntero táctil o con movimiento reducido es una fila con scroll
// horizontal nativo y snap (el contador sigue ese scroll).

import { readMotionMode } from "../motion.js";

const clamp01 = (n) => Math.min(1, Math.max(0, n));

/** Desplazamiento horizontal de la pista (px, 0 o negativo). `padding` es el margen total (izquierdo + derecho) de la vista. */
export function galleryShift({ progress, trackWidth, viewportWidth, padding }) {
  const recorrido = clamp01(progress) * Math.max(0, trackWidth - viewportWidth + padding);
  return recorrido === 0 ? 0 : -recorrido;
}

/** Caso que toca (de 1 a `n`) según el progreso de 0 a 1. */
export function galleryIndex(progress, n) {
  return 1 + Math.round(clamp01(progress) * (n - 1));
}

const PROFUNDIDAD = 0.11; // las imágenes se retrasan un 11 % respecto a su marco
const ANCHO_MINIMO = "(min-width: 820px) and (pointer: fine)";
const dos = (n) => String(n).padStart(2, "0");

/** Pone en marcha la galería de la portada. Devuelve la función que la deshace. */
export function initWorkGallery(gsap, ScrollTrigger) {
  const seccion = document.querySelector(".work");
  const vista = seccion?.querySelector(".work__viewport");
  const pista = seccion?.querySelector(".work__track");
  if (!seccion || !vista || !pista) return () => {};

  const casos = [...pista.querySelectorAll(".card")];
  const ahora = seccion.querySelector(".work__now");
  const relleno = seccion.querySelector(".work__fill");
  const raiz = document.documentElement;
  const completo = () => (raiz.dataset.motion ?? readMotionMode()) === "full";

  const marcar = (progreso) => {
    if (ahora) ahora.textContent = dos(galleryIndex(progreso, casos.length));
    if (relleno) relleno.style.transform = `scaleX(${clamp01(progreso)})`;
  };

  // --- fila nativa: el contador sigue el scroll horizontal
  const alScrollNativo = () => marcar(vista.scrollLeft / Math.max(1, vista.scrollWidth - vista.clientWidth));
  const nativa = () => {
    vista.addEventListener("scroll", alScrollNativo, { passive: true });
    alScrollNativo();
    return () => vista.removeEventListener("scroll", alScrollNativo);
  };

  // --- anclada: la pista se mueve con el scroll de la página
  const anclada = () => {
    seccion.classList.add("is-pinned");
    const medidas = () => ({
      trackWidth: pista.scrollWidth,
      viewportWidth: vista.clientWidth,
      padding: parseFloat(getComputedStyle(vista).paddingLeft) + parseFloat(getComputedStyle(vista).paddingRight),
    });
    const recorrido = () => {
      const m = medidas();
      return Math.max(1, m.trackWidth - m.viewportWidth + m.padding);
    };
    const marcos = casos.map((c) => c.querySelector(".card__media > .m")).filter(Boolean);

    const pintar = (progreso) => {
      const m = medidas();
      const x = galleryShift({ progress: progreso, ...m });
      gsap.set(pista, { x });
      // Profundidad: cada imagen se desplaza en sentido contrario a su marco un 11 % de lo que se aleja del centro.
      const centro = m.viewportWidth / 2;
      marcos.forEach((marco) => {
        const caja = marco.parentElement.getBoundingClientRect();
        const maximo = PROFUNDIDAD * caja.width;
        const desvio = Math.max(-maximo, Math.min(maximo, -PROFUNDIDAD * (caja.left + caja.width / 2 - centro)));
        gsap.set(marco, { x: desvio, scale: 1 + 2 * PROFUNDIDAD });
      });
      marcar(progreso);
    };

    const disparador = ScrollTrigger.create({
      trigger: seccion,
      start: "top top",
      end: () => `+=${recorrido()}`,
      pin: true,
      anticipatePin: 1,
      refreshPriority: 10, // la sección anclada añade altura: se mide antes que lo que viene después
      invalidateOnRefresh: true,
      onUpdate: (self) => pintar(self.progress),
      onRefresh: (self) => pintar(self.progress),
    });
    pintar(disparador.progress);

    // Teclado: al dar Tab a un caso que queda fuera, la página se desplaza hasta el punto en que se ve. El navegador
    // intenta además desplazar la vista (que aquí no se desplaza: la pista se mueve con transform), así que se deshace.
    const irAlCaso = (caso) => {
      const i = casos.indexOf(caso);
      if (i < 0) return;
      vista.scrollLeft = 0;
      const progreso = casos.length > 1 ? i / (casos.length - 1) : 0;
      window.scrollTo({ top: disparador.start + progreso * (disparador.end - disparador.start), behavior: "auto" });
    };
    const alEnfocar = (e) => irAlCaso(e.target.closest(".card"));
    const alDesplazarLaVista = () => {
      if (vista.scrollLeft === 0) return;
      irAlCaso(document.activeElement?.closest?.(".card"));
      vista.scrollLeft = 0;
    };
    pista.addEventListener("focusin", alEnfocar);
    vista.addEventListener("scroll", alDesplazarLaVista, { passive: true });

    return () => {
      pista.removeEventListener("focusin", alEnfocar);
      vista.removeEventListener("scroll", alDesplazarLaVista);
      disparador.kill();
      seccion.classList.remove("is-pinned");
      gsap.set([pista, ...marcos], { clearProps: "transform" });
    };
  };

  const mm = gsap.matchMedia();
  let limpiezaNativa = nativa();
  const montar = () => {
    mm.add(ANCHO_MINIMO, () => {
      if (!completo()) return undefined;
      limpiezaNativa?.();
      limpiezaNativa = null;
      const deshacer = anclada();
      return () => {
        deshacer();
        limpiezaNativa = nativa();
      };
    });
  };
  montar();

  // El modo de movimiento puede cambiar con la página abierta: se vuelve a decidir si se ancla.
  const alCambiarModo = () => {
    mm.revert();
    if (!limpiezaNativa) limpiezaNativa = nativa();
    montar();
  };
  document.addEventListener("mv:motion", alCambiarModo);

  return () => {
    document.removeEventListener("mv:motion", alCambiarModo);
    mm.revert();
    limpiezaNativa?.();
  };
}
