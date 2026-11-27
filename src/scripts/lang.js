// Idioma de la web: `body[data-lang]` (es | en), recordado en localStorage como `mv-lang` cuando la visitante lo elige.
// Cada texto lleva sus dos versiones (`lang="es"` / `lang="en"`) y el CSS enseña la que toca.

import { fitFigures } from "./fit-figures.js";

/** Idioma guardado, o `es`. */
export function storedLang() {
  try {
    return localStorage.getItem("mv-lang") || "es";
  } catch {
    return "es";
  }
}

/** Pone el idioma `l` en la página actual: cuerpo, `<html lang>`, selector, textos alternativos y etiquetas. */
export function applyLang(l) {
  document.body.dataset.lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll(".lang-switch button").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === l));
  document.querySelectorAll("[data-alt-es]").forEach((el) => el.setAttribute("alt", el.getAttribute(`data-alt-${l}`) || el.getAttribute("data-alt-es")));
  document.querySelectorAll("[data-label-es]").forEach((el) => el.setAttribute("aria-label", el.getAttribute(`data-label-${l}`) || el.getAttribute("data-label-es")));
  setTimeout(fitFigures, 0);
}

/** La visitante elige un idioma: se aplica y se recuerda. */
export function setLang(l) {
  try {
    localStorage.setItem("mv-lang", l);
  } catch {
    /* sin almacenamiento: vale para esta página, no se recuerda */
  }
  applyLang(l);
}

/** Se llama una sola vez: el selector (que persiste entre páginas) cambia el idioma con un clic. */
export function initLang() {
  document.addEventListener("click", (e) => {
    const boton = e.target instanceof Element ? e.target.closest(".lang-switch button") : null;
    if (boton) setLang(boton.dataset.lang);
  });
}
