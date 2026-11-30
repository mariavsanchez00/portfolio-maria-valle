// Caja del 30 aniversario en 3D (Box3D.astro, caso de la consultora). Con movimiento completo, el scroll la hace
// girar una vuelta entera cerrada y después abre sus dos puertas; mientras tanto se ancla el bloque en escritorio y
// solo el escenario en móvil.
// Sin JavaScript o con movimiento reducido se queda quieta y abierta en tres cuartos (case.css).

import { readMotionMode } from "../motion.js";

export const GIRO_INICIAL = -28;
const GIRO_FINAL = 344; // casi de frente, un poco girada para ver el canto
const ABRE = 150; // grados que se abre cada puerta
const LUZ = -35; // la luz viene de delante a la izquierda

const suave = (t) => t * t * (3 - 2 * t);
const limitar = (v) => Math.min(1, Math.max(0, v));

/** Postura de la caja para un progreso de scroll en [0, 1]: giro e inclinación en grados y apertura de las puertas en [0, 1]. */
export function estadoCaja(progreso) {
  const p = limitar(progreso);
  if (p <= 0.6) {
    return { giro: GIRO_INICIAL + 360 * suave(p / 0.6), inclinacion: -10, apertura: 0 };
  }
  const q = suave((p - 0.6) / 0.4);
  return { giro: GIRO_INICIAL + 360 + (GIRO_FINAL - GIRO_INICIAL - 360) * q, inclinacion: -10 - 4 * q, apertura: q };
}

/** Brillo (0,72–1) de una cara cuya normal mira a `normal` grados, con la luz en `luz` grados. */
export function brillo(normal, luz) {
  const d = ((((normal - luz) % 360) + 360) % 360) * (Math.PI / 180);
  return 0.72 + 0.28 * ((1 + Math.cos(d)) / 2);
}

const ANCLAR = "(min-width: 820px) and (min-height: 640px)";

/** Pone en marcha la caja. Devuelve la función que lo deshace. */
export function initBox3D(gsap, ScrollTrigger) {
  const bloque = document.querySelector(".box3d");
  if (!bloque) return () => {};
  const caja = bloque.querySelector(".box3d__box");
  const puertas = { i: bloque.querySelector(".box3d__door--i"), d: bloque.querySelector(".box3d__door--d") };
  const caras = [...bloque.querySelectorAll("[data-normal]")];
  const raiz = document.documentElement;
  const completo = () => (raiz.dataset.motion ?? readMotionMode()) === "full";

  const pintar = (progreso) => {
    const e = estadoCaja(progreso);
    caja.style.transform = `rotateX(${e.inclinacion}deg) rotateY(${e.giro}deg)`;
    puertas.i.style.transform = `rotateY(${-ABRE * e.apertura}deg)`;
    puertas.d.style.transform = `rotateY(${ABRE * e.apertura}deg)`;
    for (const c of caras) {
      const extra = c.dataset.puerta === "i" ? -ABRE * e.apertura : c.dataset.puerta === "d" ? ABRE * e.apertura : 0;
      c.style.setProperty("--b", brillo(Number(c.dataset.normal) + e.giro + extra, LUZ).toFixed(3));
    }
  };
  const limpiar = () => {
    bloque.classList.remove("is-live");
    for (const el of [caja, puertas.i, puertas.d]) el.style.transform = "";
    for (const c of caras) c.style.removeProperty("--b");
  };

  const mm = gsap.matchMedia();
  const montar = () => {
    mm.add({ ancho: ANCLAR, estrecho: `not all and ${ANCLAR}` }, (ctx) => {
      if (!completo()) return undefined;
      bloque.classList.add("is-live");
      const escenario = bloque.querySelector(".box3d__stage");
      const disparador = ctx.conditions.ancho
        ? ScrollTrigger.create({ trigger: bloque, start: "top top", end: "+=180%", pin: true, anticipatePin: 1, scrub: true, onUpdate: (s) => pintar(s.progress), onRefresh: (s) => pintar(s.progress) })
        : // En móvil el bloque entero no cabe en pantalla: se ancla solo el escenario, centrado, para ver la vuelta y
          // cómo se abre antes de seguir bajando.
          ScrollTrigger.create({ trigger: escenario, start: "center center", end: "+=140%", pin: true, anticipatePin: 1, scrub: 0.4, onUpdate: (s) => pintar(s.progress), onRefresh: (s) => pintar(s.progress) });
      pintar(disparador.progress);
      return () => {
        disparador.kill();
        limpiar();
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
    limpiar();
  };
}
