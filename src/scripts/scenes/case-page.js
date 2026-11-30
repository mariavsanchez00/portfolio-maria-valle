// Ficha de caso completo (CasePage.astro): el índice lateral marca la parte que se está leyendo y «Las piezas»
// se anclan y pasan de lado a lado con el scroll. Sin JavaScript, en pantallas estrechas o bajas, con puntero
// táctil o con movimiento reducido, las piezas son una fila con scroll horizontal y snap.

import { readMotionMode } from "../motion.js";
import { galleryShift } from "./work-gallery.js";

/** Índice de la última sección cuyo borde superior (`tops`, en px de página) está por encima de `scrollY + offset`; 0 si ninguna. */
export function seccionActiva(tops, scrollY, offset) {
  let activa = 0;
  tops.forEach((top, i) => {
    if (top <= scrollY + offset) activa = i;
  });
  return activa;
}

const ANCLAR = "(min-width: 820px) and (min-height: 640px) and (pointer: fine)";

/** Pone en marcha el índice y las piezas de la ficha. Devuelve la función que lo deshace. */
export function initCasePage(gsap, ScrollTrigger) {
  // El índice solo está en los casos completos; el carrusel de piezas también en alguna ficha del archivo.
  const indice = document.querySelector(".case-toc");
  if (!indice && !document.querySelector(".case-pieces")) return () => {};
  const enlaces = indice ? [...indice.querySelectorAll('a[href^="#"]')] : [];
  const partes = enlaces.map((a) => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
  const raiz = document.documentElement;
  const completo = () => (raiz.dataset.motion ?? readMotionMode()) === "full";

  // --- índice: la parte activa es la última cuyo borde ha pasado un tercio de la pantalla
  let actual = -1;
  const marcar = () => {
    const tops = partes.map((p) => p.getBoundingClientRect().top + window.scrollY);
    const i = seccionActiva(tops, window.scrollY, window.innerHeight / 3);
    if (i === actual) return;
    actual = i;
    enlaces.forEach((a, k) => {
      a.classList.toggle("is-on", k === i);
      if (k === i) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    // En móvil el índice es una fila: la parte activa se mantiene a la vista.
    const lista = indice.querySelector("ol");
    if (lista && lista.scrollWidth > lista.clientWidth) {
      const a = enlaces[i];
      lista.scrollTo({ left: a.offsetLeft - 20, behavior: "auto" });
    }
  };
  const disparadorIndice = indice
    ? ScrollTrigger.create({
        trigger: partes[0] ?? indice,
        start: "top bottom",
        endTrigger: partes[partes.length - 1] ?? indice,
        end: "bottom top",
        onUpdate: marcar,
        onRefresh: marcar,
      })
    : null;
  if (indice) marcar();

  // --- piezas ancladas
  const bloque = document.querySelector(".case-pieces");
  const vista = bloque?.querySelector(".case-pieces__viewport");
  const pista = bloque?.querySelector(".case-pieces__track");
  const seccion = bloque?.closest("section");
  const mm = gsap.matchMedia();

  const anclar = () => {
    bloque.classList.add("is-pinned");
    const medidas = () => {
      const estilo = getComputedStyle(vista);
      return { trackWidth: pista.scrollWidth, viewportWidth: vista.clientWidth, padding: parseFloat(estilo.paddingLeft) + parseFloat(estilo.paddingRight) };
    };
    const recorrido = () => {
      const m = medidas();
      return Math.max(1, m.trackWidth - m.viewportWidth + m.padding);
    };
    const pintar = (progreso) => gsap.set(pista, { x: galleryShift({ progress: progreso, ...medidas() }) });
    const disparador = ScrollTrigger.create({
      trigger: seccion,
      start: "top top",
      end: () => `+=${recorrido()}`,
      pin: true,
      anticipatePin: 1,
      refreshPriority: 5,
      invalidateOnRefresh: true,
      onUpdate: (self) => pintar(self.progress),
      onRefresh: (self) => pintar(self.progress),
    });
    // Teclado: un enlace o vídeo enfocado dentro de una pieza lleva el scroll hasta ella.
    const piezas = [...pista.children];
    const alEnfocar = (e) => {
      const i = piezas.indexOf(e.target.closest(".piece"));
      if (i < 0) return;
      vista.scrollLeft = 0;
      const p = piezas.length > 1 ? i / (piezas.length - 1) : 0;
      window.scrollTo({ top: disparador.start + p * (disparador.end - disparador.start), behavior: "auto" });
    };
    pista.addEventListener("focusin", alEnfocar);
    return () => {
      pista.removeEventListener("focusin", alEnfocar);
      disparador.kill();
      bloque.classList.remove("is-pinned");
      gsap.set(pista, { clearProps: "transform" });
    };
  };

  const montar = () => {
    if (!bloque || !vista || !pista || !seccion) return;
    mm.add(ANCLAR, () => (completo() ? anclar() : undefined));
  };
  montar();

  const alCambiarModo = () => {
    mm.revert();
    montar();
    ScrollTrigger.refresh();
  };
  document.addEventListener("mv:motion", alCambiarModo);

  return () => {
    document.removeEventListener("mv:motion", alCambiarModo);
    mm.revert();
    disparadorIndice?.kill();
    enlaces.forEach((a) => {
      a.classList.remove("is-on");
      a.removeAttribute("aria-current");
    });
  };
}
