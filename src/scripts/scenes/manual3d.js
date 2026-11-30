// Manual de marca en 3D (Manual3D.astro, casos de Kroma y ArrayGo): un cuaderno apaisado con espiral arriba.
// Con movimiento completo, el scroll pasa sus hojas de una en una hacia arriba; en escritorio el bloque se ancla
// mientras tanto. Sin JavaScript o con movimiento reducido se queda quieto en la portada (case.css).

import { readMotionMode } from "../motion.js";

export const PASADA = 178; // grados de una hoja ya pasada: queda tumbada al otro lado de la espiral

const suave = (t) => t * t * (3 - 2 * t);
const limitar = (v) => Math.min(1, Math.max(0, v));

/** Ángulo (grados) de cada una de las `n` hojas para un progreso de scroll en [0, 1]. La última no se pasa. */
export function estadoManual(progreso, n) {
  const p = limitar(progreso);
  const pasadas = n - 1;
  return Array.from({ length: n }, (_, i) => {
    if (i >= pasadas) return 0;
    const local = p * pasadas - i;
    const f = suave(limitar((local - 0.1) / 0.8));
    return f === 1 ? PASADA : PASADA * f;
  });
}

const ANCLAR = "(min-width: 820px) and (min-height: 640px)";

/** Pone en marcha los manuales de la página. Devuelve la función que lo deshace. */
export function initManual3D(gsap, ScrollTrigger) {
  const bloques = [...document.querySelectorAll(".man3d")];
  if (!bloques.length) return () => {};
  const raiz = document.documentElement;
  const completo = () => (raiz.dataset.motion ?? readMotionMode()) === "full";

  const pintor = (bloque) => {
    const hojas = [...bloque.querySelectorAll(".man3d__page")];
    return (progreso) => {
      estadoManual(progreso, hojas.length).forEach((a, i) => {
        const h = hojas[i];
        h.style.transform = `translateZ(var(--z)) rotateX(${a}deg)`;
        const s = Math.sin((a * Math.PI) / 180);
        h.style.setProperty("--b", (1 - 0.3 * s).toFixed(3));
      });
    };
  };
  const limpiar = (bloque) => {
    bloque.classList.remove("is-live");
    for (const h of bloque.querySelectorAll(".man3d__page")) {
      h.style.transform = "";
      h.style.removeProperty("--b");
    }
  };

  const mm = gsap.matchMedia();
  const montar = () => {
    mm.add({ ancho: ANCLAR, estrecho: `not all and ${ANCLAR}` }, (ctx) => {
      if (!completo()) return undefined;
      const disparadores = bloques.map((bloque) => {
        const pintar = pintor(bloque);
        bloque.classList.add("is-live");
        const d = ctx.conditions.ancho
          ? ScrollTrigger.create({ trigger: bloque, start: "top top", end: "+=240%", pin: true, anticipatePin: 1, scrub: true, onUpdate: (s) => pintar(s.progress), onRefresh: (s) => pintar(s.progress) })
          : ScrollTrigger.create({ trigger: bloque.querySelector(".man3d__stage"), start: "top 80%", end: "bottom 20%", scrub: true, onUpdate: (s) => pintar(s.progress), onRefresh: (s) => pintar(s.progress) });
        pintar(d.progress);
        return d;
      });
      return () => {
        disparadores.forEach((d) => d.kill());
        bloques.forEach(limpiar);
      };
    });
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
    bloques.forEach(limpiar);
  };
}
