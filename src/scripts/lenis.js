// Scroll suave con Lenis, solo con ratón y trackpad y con movimiento completo. En pantallas táctiles y con
// movimiento reducido el scroll es el nativo. Lenis solo suaviza la rueda: teclado (espacio, flechas, Tab)
// y los #anclas siguen funcionando.

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { readMotionMode } from "./motion.js";

/** Pone en marcha Lenis sincronizado con ScrollTrigger. Devuelve la función que lo deshace. */
export function initLenis(gsap, ScrollTrigger) {
  if (typeof matchMedia !== "function" || !matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};

  const raiz = document.documentElement;
  const completo = () => (raiz.dataset.motion ?? readMotionMode()) === "full";
  let lenis = null;
  let tick = null;
  const alScroll = () => ScrollTrigger.update();

  const crear = () => {
    if (lenis) return;
    // anchors: Lenis recorre los #anclas y respeta el `scroll-padding-top` de la hoja de estilos (cabecera fija).
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true });
    lenis.on("scroll", alScroll);
    tick = (tiempo) => lenis.raf(tiempo * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  };
  const destruir = () => {
    if (!lenis) return;
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.off("scroll", alScroll);
    lenis.destroy();
    lenis = tick = null;
  };
  const alCambiarModo = () => (completo() ? crear() : destruir());

  document.addEventListener("mv:motion", alCambiarModo);
  alCambiarModo();
  return () => {
    document.removeEventListener("mv:motion", alCambiarModo);
    destruir();
  };
}
