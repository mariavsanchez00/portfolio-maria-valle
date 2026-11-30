// Manual de marca en 3D (Manual3D.astro, casos de Kroma y ArrayGo): un cuaderno apaisado con espiral arriba.
// Con movimiento completo, el scroll pasa sus hojas de una en una hacia arriba; en escritorio el bloque se ancla
// mientras tanto. Sin JavaScript o con movimiento reducido se queda quieto en la portada (case.css).

import { readMotionMode } from "../motion.js";

export const PASADA = 178; // grados de una hoja ya pasada: queda tumbada al otro lado de la espiral

const suave = (t) => t * t * (3 - 2 * t);
const limitar = (v) => Math.min(1, Math.max(0, v));

/**
 * Ángulo (grados) de cada una de las `n` hojas para un progreso de scroll en [0, 1]. La última no se pasa.
 * El primer 10 % del recorrido es una pausa (para ver el manual antes de que se mueva) y cada hoja se queda
 * quieta un rato antes y después de pasar.
 */
export function estadoManual(progreso, n) {
  const q = limitar((limitar(progreso) - 0.1) / 0.9);
  const pasadas = n - 1;
  return Array.from({ length: n }, (_, i) => {
    if (i >= pasadas) return 0;
    const local = q * pasadas - i;
    const f = suave(limitar((local - 0.2) / 0.6));
    return f === 1 ? PASADA : PASADA * f;
  });
}

/** Número (desde 1) de la hoja que se ve: las ya pasadas del todo más una. */
export function hojaActual(angulos) {
  return Math.min(angulos.length, angulos.filter((a) => a === PASADA).length + 1);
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
    const contador = bloque.querySelector(".man3d__count");
    const dos = (v) => String(v).padStart(2, "0");
    return (progreso) => {
      const angulos = estadoManual(progreso, hojas.length);
      if (contador) contador.textContent = `${dos(hojaActual(angulos))} / ${dos(hojas.length)}`;
      angulos.forEach((a, i) => {
        const h = hojas[i];
        h.style.transform = `translateZ(var(--z)) rotateX(${a}deg)`;
        const s = Math.sin((a * Math.PI) / 180);
        h.style.setProperty("--b", (1 - 0.12 * s).toFixed(3));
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
      // El scroll mueve un progreso que las hojas siguen con un poco de retraso (scrub numérico): con un scroll
      // rápido se ven pasar en vez de saltar de golpe a la última.
      const piezas = bloques.map((bloque) => {
        const pintar = pintor(bloque);
        const hojas = bloque.querySelectorAll(".man3d__page");
        const estado = { p: 0 };
        const tween = gsap.to(estado, { p: 1, ease: "none", paused: true, onUpdate: () => pintar(estado.p) });
        bloque.classList.add("is-live");
        const comun = { animation: tween, scrub: 0.6, onRefresh: () => pintar(estado.p) };
        const d = ctx.conditions.ancho
          ? ScrollTrigger.create({ ...comun, trigger: bloque, start: "top top", end: () => `+=${(hojas.length - 1) * 70}%`, pin: true, anticipatePin: 1 })
          : ScrollTrigger.create({ ...comun, trigger: bloque.querySelector(".man3d__stage"), start: "top 85%", end: "bottom 10%" });
        pintar(estado.p);
        return { d, tween };
      });
      return () => {
        piezas.forEach(({ d, tween }) => {
          d.kill();
          tween.kill();
        });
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
