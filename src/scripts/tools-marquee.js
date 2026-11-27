// Cinta de herramientas de «Sobre mí»: la lista se repite dos veces para que el bucle no tenga costuras.

import { HERRAMIENTAS } from "../data/herramientas.js";

const ficha = (t) =>
  `<span class="tool-pill"><span class="tool-ico" style="background:${t.bg}"><em style="color:${t.fg}">${t.mk}</em></span>${t.n}</span>`;

/** Rellena `#tools-track`. Devuelve la función que lo vacía. */
export function initToolsMarquee() {
  const pista = document.getElementById("tools-track");
  if (!pista) return () => {};
  pista.innerHTML = [0, 1].map(() => HERRAMIENTAS.map(ficha).join("")).join("");
  return () => {
    pista.innerHTML = "";
  };
}
