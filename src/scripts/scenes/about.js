// «Sobre mí» de la portada: el titular se ilumina palabra a palabra con el scroll. Las cifras que cuentan y la
// entrada del contacto las lleva el sistema de apariciones (reveal.js); el contacto va en índigo por su data-tone.
// Sin JavaScript o con movimiento reducido el titular se lee entero desde el principio.

import { SplitText } from "gsap/SplitText";
import { readMotionMode } from "../motion.js";

/** Cuántas de `total` palabras están iluminadas según el progreso (0 a 1). */
export function litWords(progress, total) {
  return Math.round(Math.min(1, Math.max(0, progress)) * total);
}

/** Pone en marcha el titular que se ilumina. Devuelve la función que lo deshace. */
export function initAbout(gsap, ScrollTrigger) {
  const titulares = [...document.querySelectorAll('[data-lit="words"]')];
  if (!titulares.length) return () => {};

  const raiz = document.documentElement;
  const reducido = () => (raiz.dataset.motion ?? readMotionMode()) === "reduced";
  const montados = [];

  const marcar = (palabras, iluminadas) => palabras.forEach((p, i) => p.classList.toggle("is-lit", i < iluminadas));

  const montar = () => {
    if (montados.length || reducido()) return;
    for (const el of titulares) {
      const trozos = SplitText.create(el, { type: "words", wordsClass: "lit-word" });
      el.classList.add("is-lit-ready");
      const disparador = ScrollTrigger.create({
        trigger: el,
        start: "top 82%",
        end: "bottom 48%",
        onUpdate: (self) => marcar(trozos.words, litWords(self.progress, trozos.words.length)),
        onRefresh: (self) => marcar(trozos.words, litWords(self.progress, trozos.words.length)),
      });
      marcar(trozos.words, litWords(disparador.progress, trozos.words.length));
      montados.push({ el, trozos, disparador });
    }
  };
  const desmontar = () => {
    montados.splice(0).forEach(({ el, trozos, disparador }) => {
      disparador.kill();
      trozos.revert();
      el.classList.remove("is-lit-ready");
    });
  };
  montar();

  const alCambiarModo = () => (reducido() ? desmontar() : montar());
  document.addEventListener("mv:motion", alCambiarModo);
  // Al cambiar de idioma se ve otro titular: hay que recalcular dónde empieza y acaba.
  const idioma = new MutationObserver(() => ScrollTrigger.refresh());
  idioma.observe(document.body, { attributes: true, attributeFilter: ["data-lang"] });

  return () => {
    document.removeEventListener("mv:motion", alCambiarModo);
    idioma.disconnect();
    desmontar();
  };
}
