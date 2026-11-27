// Filtros de «Trabajo»: los chips filtran las tarjetas por disciplina y el filtro vive en la dirección
// (`trabajo.html#branding`), así que un enlace directo, Atrás y recargar lo respetan.

/** Conecta los chips y la dirección. Devuelve la función que lo deshace. */
export function initFilters() {
  const barra = document.querySelector(".filters");
  const rejilla = document.querySelector(".grid[data-filterable]");
  if (!barra || !rejilla) return () => {};
  const tarjetas = [...rejilla.querySelectorAll(".card")];
  const chips = [...barra.querySelectorAll(".chip")];
  const reducido = () => document.documentElement.dataset.motion === "reduced";

  const aplicar = (f, desplazar) => {
    if (!chips.some((c) => c.dataset.f === f)) f = "todo";
    chips.forEach((c) => {
      c.classList.toggle("is-active", c.dataset.f === f);
      c.setAttribute("aria-pressed", String(c.dataset.f === f));
    });
    tarjetas.forEach((c) => {
      c.hidden = !(f === "todo" || ` ${c.dataset.cats} `.includes(` ${f} `));
      c.classList.add("is-in");
    });
    rejilla.classList.remove("is-filtering");
    void rejilla.offsetWidth; // reinicia la animación de entrada
    rejilla.classList.add("is-filtering");
    // Cambia lo que se ve y por tanto dónde está cada tarjeta: las apariciones recalculan sus puntos de entrada.
    document.dispatchEvent(new Event("mv:layout"));
    if (desplazar && window.scrollY > barra.offsetTop) window.scrollTo({ top: barra.offsetTop - 10, behavior: reducido() ? "auto" : "smooth" });
  };

  const manejadores = chips.map((chip) => {
    const alPulsar = (e) => {
      e.preventDefault();
      const f = chip.dataset.f;
      // Se conserva el estado del historial (lo usa el router para recordar el scroll).
      history.replaceState(history.state, "", f === "todo" ? location.pathname : `#${f}`);
      aplicar(f, true);
    };
    chip.addEventListener("click", alPulsar);
    return [chip, alPulsar];
  });
  const alCambiarLaDireccion = () => aplicar(location.hash.slice(1) || "todo", false);
  window.addEventListener("hashchange", alCambiarLaDireccion);
  aplicar(location.hash.slice(1) || "todo", false);

  return () => {
    window.removeEventListener("hashchange", alCambiarLaDireccion);
    manejadores.forEach(([chip, alPulsar]) => chip.removeEventListener("click", alPulsar));
  };
}
