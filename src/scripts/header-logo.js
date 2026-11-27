// El wordmark de la portada es el mismo logo que acaba en la cabecera: al bajar se encoge y se acopla a la esquina
// de forma ligada al scroll (scrub). Cuando llega, el logo de la cabecera toma el relevo; no hay dos logos a la vez.

import { readMotionMode } from "./motion.js";

const redondear = (n) => Number(n.toFixed(4));

/** Desplazamiento horizontal y escala del wordmark para un progreso de 0 a 1 (`hero` y `header`: `{ left, width }`). */
export function dockTransform({ progress, hero, header }) {
  const p = Math.min(1, Math.max(0, progress));
  return {
    x: redondear(p * (header.left - hero.left)),
    scale: redondear(1 + p * (header.width / hero.width - 1)),
  };
}

/**
 * Acopla el wordmark de la portada al logo de la cabecera mientras se hace scroll. Devuelve la función que lo deshace.
 * Con movimiento reducido no hay escala: el logo de la cabecera aparece cuando el wordmark ya se ha ido.
 */
export function dockLogo(gsap, ScrollTrigger) {
  const palabra = document.querySelector(".hero__wordmark");
  const cabecera = document.querySelector(".hdr");
  const logo = document.querySelector(".hdr__logo img");
  if (!palabra || !cabecera || !logo || !cabecera.classList.contains("is-logo-hidden")) return () => {};

  const raiz = document.documentElement;
  const reducido = () => (raiz.dataset.motion ?? readMotionMode()) === "reduced";
  let medidas = { hero: { left: 0, width: 1 }, header: { left: 0, width: 1 }, distancia: 1 };

  // Posición natural del wordmark (sin transformaciones, con la página en el scroll en que se mide) y del logo de la cabecera.
  const medir = () => {
    gsap.set(palabra, { clearProps: "transform" });
    const p = palabra.getBoundingClientRect();
    const l = logo.getBoundingClientRect();
    medidas = {
      hero: { left: p.left, width: p.width },
      header: { left: l.left, width: l.width },
      // Scroll con el que el wordmark, siguiendo a la página, llega a la altura del logo de la cabecera.
      distancia: Math.max(1, p.top + window.scrollY - l.top),
    };
  };

  const pintar = () => {
    const progreso = Math.min(1, window.scrollY / medidas.distancia);
    // Con escala, el relevo ocurre cuando el wordmark ya tiene el tamaño y el sitio del logo de la cabecera;
    // sin ella (movimiento reducido), cuando el wordmark ya se ha ido por arriba.
    const acoplado = reducido() ? palabra.getBoundingClientRect().bottom < cabecera.offsetHeight : progreso >= 1;
    cabecera.classList.toggle("is-logo-hidden", !acoplado);
    palabra.style.visibility = acoplado ? "hidden" : "";
    if (reducido()) {
      gsap.set(palabra, { clearProps: "transform" });
      return;
    }
    const t = dockTransform({ progress: progreso, hero: medidas.hero, header: medidas.header });
    gsap.set(palabra, { x: t.x, scale: t.scale, transformOrigin: "0 0" });
  };

  // Activo en toda la página: tras el acople solo se vigila el relevo (y se deshace al volver arriba).
  const disparador = ScrollTrigger.create({
    start: 0,
    end: "max",
    onRefreshInit: medir,
    onRefresh: pintar,
    onUpdate: pintar,
  });
  medir();
  pintar();

  return () => {
    disparador.kill();
    gsap.set(palabra, { clearProps: "transform" });
    palabra.style.visibility = "";
    // Al salir de la portada el logo de la cabecera se queda a la vista (la cabecera persiste entre páginas).
    cabecera.classList.remove("is-logo-hidden");
  };
}
