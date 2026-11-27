// Aparición antigua (`.reveal` + `.is-in`) de las páginas que todavía no usan el sistema de `data-reveal`.
// Se retira cuando la última página se migre a reveal.js.

/** Conecta los `.reveal` de la página. Devuelve la función que lo deshace. */
export function initLegacyReveal() {
  const els = [...document.querySelectorAll(".reveal")];
  if (!els.length) return () => {};
  if (document.documentElement.dataset.motion === "reduced" || !("IntersectionObserver" in window)) {
    els.forEach((e) => e.classList.add("is-in"));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entradas) =>
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -6% 0px" },
  );
  els.forEach((e) => io.observe(e));
  // Lo que ya está a la vista al cargar entra enseguida.
  const temporizador = setTimeout(() => els.forEach((e) => e.getBoundingClientRect().top < innerHeight && e.classList.add("is-in")), 60);
  return () => {
    clearTimeout(temporizador);
    io.disconnect();
  };
}
