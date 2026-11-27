// Interruptor «Pausar movimiento»: guarda mv-motion ("pause" | "play"), pone <html data-motion="reduced|full"> y
// avisa con el evento `mv:motion` (vídeos, tonos y escenas leen el modo de ahí).

import { readMotionMode } from "./motion.js";

const modoActual = () => document.documentElement.dataset.motion ?? readMotionMode();

/** Conecta el botón `.motion-toggle`. Devuelve la función que lo desconecta. */
export function initMotionToggle() {
  const boton = document.querySelector(".motion-toggle");
  if (!boton) return () => {};

  const sistemaReduce = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pintar = () => boton.setAttribute("aria-pressed", String(modoActual() === "reduced"));
  document.documentElement.dataset.motion = modoActual();
  pintar();
  // Si el sistema ya pide reducir el movimiento, la web no puede devolvérselo: el botón queda pulsado y sin efecto.
  boton.disabled = sistemaReduce;

  const alPulsar = () => {
    const pausar = modoActual() !== "reduced";
    try {
      localStorage.setItem("mv-motion", pausar ? "pause" : "play");
    } catch {
      /* sin almacenamiento: vale para esta página, no se recuerda */
    }
    document.documentElement.dataset.motion = pausar ? "reduced" : "full";
    pintar();
    document.dispatchEvent(new CustomEvent("mv:motion", { detail: { mode: document.documentElement.dataset.motion } }));
  };
  boton.addEventListener("click", alPulsar);
  return () => boton.removeEventListener("click", alPulsar);
}
