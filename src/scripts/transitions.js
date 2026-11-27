// Transición entre páginas: un círculo se abre desde el punto donde se pulsa, cubre la pantalla, se cambia el
// contenido y se cierra sobre el mismo punto. Va por la navegación de Astro (ClientRouter) y una animación
// propia, para que sea igual en todos los navegadores. Con movimiento reducido, un fundido de 0,2 s.

import { readMotionMode } from "./motion.js";

/** Radio con el que un círculo centrado en (x, y) cubre una pantalla de `width` × `height`. */
export function circleRadius({ x, y, width, height }) {
  return Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
}

const ABRIR = 0.55;
const CERRAR = 0.65;
const FUNDIDO = 0.2;

/** Conecta el velo (`#veil`, que persiste entre páginas) a la navegación. Devuelve la función que lo desconecta. */
export function initTransitions(gsap) {
  const velo = document.getElementById("veil");
  if (!velo) return () => {};

  const reducido = () => (document.documentElement.dataset.motion ?? readMotionMode()) === "reduced";
  let ultimoToque = null;
  let origen = { x: innerWidth / 2, y: innerHeight / 2 };

  // El último punto pulsado: de ahí sale el círculo. Un clic con teclado (sin coordenadas) sale del centro del enlace.
  const alPulsar = (e) => {
    ultimoToque = { x: e.clientX, y: e.clientY, en: performance.now(), objetivo: e.target, teclado: e.type === "click" && e.detail === 0 };
  };
  document.addEventListener("pointerdown", alPulsar, true);
  document.addEventListener("click", alPulsar, true);

  const centroDe = (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };
  const origenDe = (ev) => {
    if (ev.navigationType === "traverse") return { x: innerWidth / 2, y: innerHeight / 2 };
    const enlace = ev.sourceElement;
    const reciente = ultimoToque && performance.now() - ultimoToque.en < 1500 && enlace?.contains?.(ultimoToque.objetivo);
    if (reciente && !ultimoToque.teclado) return { x: ultimoToque.x, y: ultimoToque.y };
    return enlace?.getBoundingClientRect ? centroDe(enlace) : { x: innerWidth / 2, y: innerHeight / 2 };
  };

  const circulo = (x, y, r) => `circle(${r}px at ${x}px ${y}px)`;
  const abrir = () => {
    gsap.killTweensOf(velo);
    if (reducido()) {
      gsap.set(velo, { visibility: "visible", clipPath: "none", opacity: 0 });
      return gsap.to(velo, { opacity: 1, duration: FUNDIDO, ease: "none" });
    }
    const r = circleRadius({ ...origen, width: innerWidth, height: innerHeight });
    gsap.set(velo, { visibility: "visible", opacity: 1, clipPath: circulo(origen.x, origen.y, 0) });
    return gsap.to(velo, { clipPath: circulo(origen.x, origen.y, r), duration: ABRIR, ease: "mvEnter" });
  };
  const cerrar = () => {
    gsap.killTweensOf(velo);
    const fin = () => gsap.set(velo, { visibility: "hidden", clipPath: circulo(origen.x, origen.y, 0), opacity: 1 });
    if (reducido()) return gsap.to(velo, { opacity: 0, duration: FUNDIDO, ease: "none", onComplete: fin });
    return gsap.to(velo, { clipPath: circulo(origen.x, origen.y, 0), duration: CERRAR, ease: "mvState", delay: 0.05, onComplete: fin });
  };

  const alPrepararse = (ev) => {
    const cargar = ev.loader;
    origen = origenDe(ev);
    // El círculo se abre mientras se descarga la página; el cambio de contenido espera a las dos cosas.
    ev.loader = async () => {
      const apertura = abrir();
      await Promise.all([new Promise((listo) => apertura.eventCallback("onComplete", listo)), cargar()]);
    };
  };
  const alCambiar = () => {
    cerrar();
  };
  document.addEventListener("astro:before-preparation", alPrepararse);
  document.addEventListener("astro:after-swap", alCambiar);

  return () => {
    document.removeEventListener("pointerdown", alPulsar, true);
    document.removeEventListener("click", alPulsar, true);
    document.removeEventListener("astro:before-preparation", alPrepararse);
    document.removeEventListener("astro:after-swap", alCambiar);
    gsap.killTweensOf(velo);
  };
}
