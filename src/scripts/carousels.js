// Carruseles de las fichas de redes (`.so__carwrap`): flechas, scroll con snap y puntos de posición.

/** Conecta los carruseles de la página. Devuelve la función que lo deshace. */
export function initCarousels() {
  const deshacer = [];
  document.querySelectorAll(".so__carwrap").forEach((envoltorio) => {
    const carrusel = envoltorio.querySelector(".car");
    if (!carrusel) return;
    const puntos = [...envoltorio.querySelectorAll(".car__dots i")];
    const ir = (n) => carrusel.scrollTo({ left: n * carrusel.clientWidth, behavior: "smooth" });
    envoltorio.querySelectorAll(".so__nav").forEach((boton) => {
      const alPulsar = () => ir(Math.round(carrusel.scrollLeft / carrusel.clientWidth) + Number(boton.dataset.dir));
      boton.addEventListener("click", alPulsar);
      deshacer.push(() => boton.removeEventListener("click", alPulsar));
    });
    const alDesplazar = () => {
      const i = Math.round(carrusel.scrollLeft / carrusel.clientWidth);
      puntos.forEach((p, k) => p.classList.toggle("is-on", k === i));
    };
    carrusel.addEventListener("scroll", alDesplazar, { passive: true });
    deshacer.push(() => carrusel.removeEventListener("scroll", alDesplazar));
  });
  return () => deshacer.forEach((f) => f());
}
