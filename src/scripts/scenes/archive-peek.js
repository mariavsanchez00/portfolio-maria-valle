// «Más trabajo»: con ratón (o al enfocar con teclado) y movimiento completo, la fila señalada enseña su miniatura
// vertical a la derecha, centrada en la fila y sin salirse de la pantalla. Sin eso, las filas son solo texto.

import { readMotionMode } from "../motion.js";

/** `y` (px de pantalla) de la miniatura: centrada en la fila y dentro de `[0, viewportH - peekHeight]`. */
export function peekPosition({ rowTop, rowHeight, peekHeight, viewportH }) {
  const y = rowTop + rowHeight / 2 - peekHeight / 2;
  return Math.max(0, Math.min(viewportH - peekHeight, y));
}

/** Conecta las filas del archivo. Devuelve la función que lo deshace. */
export function initArchivePeek() {
  const listas = [...document.querySelectorAll(".archive__list")];
  if (!listas.length || typeof matchMedia !== "function" || !matchMedia("(pointer: fine)").matches) return () => {};
  const raiz = document.documentElement;
  const completo = () => (raiz.dataset.motion ?? readMotionMode()) === "full";
  const filas = listas.flatMap((l) => [...l.querySelectorAll(".archive__row")]);
  let activa = null;

  const colocar = (fila) => {
    const img = fila.querySelector(".archive__peek");
    if (!img) return;
    const caja = fila.getBoundingClientRect();
    const alto = img.offsetHeight || 220;
    img.style.setProperty("--py", `${peekPosition({ rowTop: caja.top, rowHeight: caja.height, peekHeight: alto, viewportH: window.innerHeight })}px`);
  };
  const mostrar = (fila) => {
    if (!completo()) return;
    if (activa && activa !== fila) activa.classList.remove("is-peek");
    activa = fila;
    colocar(fila);
    fila.classList.add("is-peek");
  };
  const ocultar = (fila) => {
    fila.classList.remove("is-peek");
    if (activa === fila) activa = null;
  };
  const alDesplazar = () => activa && colocar(activa);

  listas.forEach((l) => l.classList.add("has-peek"));
  const manejadores = filas.map((fila) => {
    const entra = () => mostrar(fila);
    const sale = () => ocultar(fila);
    fila.addEventListener("pointerenter", entra);
    fila.addEventListener("pointerleave", sale);
    fila.addEventListener("focus", entra);
    fila.addEventListener("blur", sale);
    return [fila, entra, sale];
  });
  window.addEventListener("scroll", alDesplazar, { passive: true });

  return () => {
    window.removeEventListener("scroll", alDesplazar);
    manejadores.forEach(([fila, entra, sale]) => {
      fila.removeEventListener("pointerenter", entra);
      fila.removeEventListener("pointerleave", sale);
      fila.removeEventListener("focus", entra);
      fila.removeEventListener("blur", sale);
      fila.classList.remove("is-peek");
    });
    listas.forEach((l) => l.classList.remove("has-peek"));
  };
}
