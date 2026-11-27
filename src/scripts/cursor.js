// Cursor «Lente»: un círculo que invierte los colores de lo que tiene debajo (mix-blend-mode: difference), con
// un ligero retraso; crece sobre los casos y se ajusta sobre enlaces y botones. Solo con puntero fino y
// movimiento completo; en pantallas táctiles no existe. Persiste entre páginas (#lens, ver Base.astro).

import { readMotionMode } from "./motion.js";

const TAMANOS = { default: 22, card: 96, link: 46 };

/** Diámetro de la lente en px según lo que tenga debajo. */
export function lensSize(kind) {
  return Object.hasOwn(TAMANOS, kind) ? TAMANOS[kind] : TAMANOS.default;
}

/** `data-lens` de un elemento (`card` o `link`); cualquier otra cosa es `default`. */
export function lensKindFrom(el) {
  const k = el?.dataset?.lens;
  return k === "card" || k === "link" ? k : "default";
}

// El elemento más cercano que cambia la lente: lo marcado con data-lens, o cualquier enlace o botón.
const OBJETIVO = '[data-lens], a[href], button, [role="button"], summary, label[for]';
// Donde se ve el cursor del sistema y la lente se apaga: campos de texto y vídeos con controles.
const DEL_SISTEMA = 'input, textarea, select, [contenteditable="true"], video[controls], iframe';
const RETRASO = 0.18; // fracción del camino que recorre la lente en cada fotograma

/** Pone en marcha la lente si hay puntero fino y movimiento completo. Devuelve la función que la apaga. */
export function initCursor() {
  const lente = document.getElementById("lens");
  if (!lente || typeof matchMedia !== "function" || !matchMedia("(pointer: fine)").matches) return () => {};

  const raiz = document.documentElement;
  const completo = () => (raiz.dataset.motion ?? readMotionMode()) === "full";
  let activa = false;
  let visible = false;
  let x = 0;
  let y = 0;
  let objetivoX = 0;
  let objetivoY = 0;
  let raf = 0;

  const pintar = () => {
    lente.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
  };
  const bucle = () => {
    x += (objetivoX - x) * RETRASO;
    y += (objetivoY - y) * RETRASO;
    pintar();
    raf = Math.abs(objetivoX - x) + Math.abs(objetivoY - y) > 0.1 ? requestAnimationFrame(bucle) : 0;
  };
  const mostrar = (si) => {
    visible = si;
    lente.classList.toggle("is-on", si);
  };

  const alMover = (e) => {
    objetivoX = e.clientX;
    objetivoY = e.clientY;
    const t = e.target instanceof Element ? e.target : null;
    if (t?.closest(DEL_SISTEMA)) return mostrar(false);
    if (!visible) {
      x = objetivoX;
      y = objetivoY;
      pintar();
      mostrar(true);
    }
    const cerca = t?.closest(OBJETIVO) ?? null;
    const tipo = cerca ? (cerca.dataset.lens ? lensKindFrom(cerca) : "link") : "default";
    lente.style.setProperty("--lens-size", `${lensSize(tipo)}px`);
    if (!raf) raf = requestAnimationFrame(bucle);
  };
  const alSalir = () => mostrar(false);

  const activar = () => {
    if (activa) return;
    activa = true;
    raiz.classList.add("has-lens");
    document.addEventListener("pointermove", alMover, { passive: true });
    raiz.addEventListener("mouseleave", alSalir);
  };
  const desactivar = () => {
    if (!activa) return;
    activa = false;
    raiz.classList.remove("has-lens");
    document.removeEventListener("pointermove", alMover);
    raiz.removeEventListener("mouseleave", alSalir);
    cancelAnimationFrame(raf);
    raf = 0;
    mostrar(false);
  };
  const alCambiarModo = () => (completo() ? activar() : desactivar());

  document.addEventListener("mv:motion", alCambiarModo);
  alCambiarModo();
  return () => {
    document.removeEventListener("mv:motion", alCambiarModo);
    desactivar();
  };
}
