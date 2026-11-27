// Cabecera: persiste entre páginas (Base.astro) y por eso su estado se conserva y se actualiza a mano.
//  - `is-scrolled` y la altura `--hdr-h` siguen al scroll y al tamaño de la ventana (se conectan una sola vez);
//  - el enlace activo y el relevo del logo (`is-logo-hidden`) se copian de la cabecera de la página que llega.

const cabecera = () => document.querySelector(".hdr");

/** Altura real de la cabecera en `--hdr-h` (la usan los filtros fijos, el anclaje del scroll y las escenas). */
export function medirCabecera() {
  const c = cabecera();
  if (c) document.documentElement.style.setProperty("--hdr-h", `${c.offsetHeight}px`);
}

/** Estado de la cabecera de un documento nuevo: clase del logo y clase de cada enlace del menú. */
export function leerEstadoCabecera(doc) {
  const nueva = doc.querySelector(".hdr");
  return {
    logoOculto: nueva?.classList.contains("is-logo-hidden") ?? false,
    enlaces: [...(nueva?.querySelectorAll(".nav a") ?? [])].map((a) => a.className),
  };
}

/** Aplica ese estado a la cabecera que persiste. */
export function aplicarEstadoCabecera(estado) {
  const c = cabecera();
  if (!c) return;
  c.classList.toggle("is-logo-hidden", estado.logoOculto);
  c.querySelectorAll(".nav a").forEach((a, i) => {
    a.className = estado.enlaces[i] ?? "";
  });
  c.classList.toggle("is-scrolled", window.scrollY > 8);
  medirCabecera();
}

/** Se llama una sola vez: el fondo de la cabecera aparece al bajar y su altura sigue a la ventana. */
export function initHeader() {
  const alScroll = () => cabecera()?.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", alScroll, { passive: true });
  window.addEventListener("resize", medirCabecera);
  alScroll();
  medirCabecera();
}
