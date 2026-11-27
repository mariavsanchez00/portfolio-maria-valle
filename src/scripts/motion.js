// Marco de movimiento común a toda la web: curvas, duraciones y modo (completo o reducido).

/** Curvas de `cubic-bezier`: de entrada (llegan y se posan) y de estado (cambian de un estado a otro). */
export const EASE = { enter: ".22,1,.36,1", state: ".65,0,.35,1" };

/** Duraciones en segundos: entradas de 0,6 a 0,9 s, estados de 0,25 a 0,4 s, escalonado de 60 ms. */
export const DUR = { enter: 0.8, state: 0.3, stagger: 0.06 };

/** Registra en GSAP las curvas `mvEnter` y `mvState` (`CustomEase` llega por parámetro para no cargarlo aquí). */
export function registerEases(gsap, CustomEase) {
  gsap.registerPlugin(CustomEase);
  CustomEase.create("mvEnter", EASE.enter);
  CustomEase.create("mvState", EASE.state);
}

/**
 * Movimiento reducido si el sistema lo pide o si la visitante eligió pausarlo.
 * `stored === "play"` solo significa «no he pausado»: nunca anula la preferencia del sistema.
 */
export function motionMode({ prefersReduced, stored }) {
  return prefersReduced || stored === "pause" ? "reduced" : "full";
}

/** Lee `prefers-reduced-motion` y `localStorage["mv-motion"]` (tolerando que el almacenamiento esté bloqueado). */
export function readMotionMode() {
  let stored = null;
  try {
    const v = localStorage.getItem("mv-motion");
    stored = v === "pause" || v === "play" ? v : null;
  } catch {
    /* almacenamiento bloqueado: se trata como si no hubiera nada guardado */
  }
  const prefersReduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  return motionMode({ prefersReduced, stored });
}
