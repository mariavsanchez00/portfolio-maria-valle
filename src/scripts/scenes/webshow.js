// La web del caso (WebShow.astro, Kroma y ArrayGo): un navegador con varias páginas enteras de la web y un móvil al
// lado. Con movimiento completo el bloque se ancla y el scroll baja por cada página, de una en una, y el móvil baja
// a la vez; las pestañas saltan a cada página. Con movimiento reducido no se ancla: las pestañas cambian de página y
// se baja por dentro del marco. Sin JavaScript se ve la primera página y se puede bajar por dentro (case.css).

import { readMotionMode } from "../motion.js";

const suave = (t) => t * t * (3 - 2 * t);
const limitar = (v) => Math.min(1, Math.max(0, v));

/**
 * Para un progreso de scroll en [0, 1] y `n` páginas: qué página se ve, cuánto ha bajado por ella (0 arriba, 1
 * abajo) y cuánto ha bajado el móvil. Cada página tiene su tramo; al principio y al final de él se queda quieta.
 */
export function estadoWeb(progreso, n) {
  const p = limitar(progreso);
  const pagina = Math.min(n - 1, Math.floor(p * n));
  const local = p * n - pagina;
  return { pagina, bajada: suave(limitar((local - 0.12) / 0.76)), movil: limitar((p - 0.04) / 0.92) };
}

/** Progreso en [0, 1] que deja la página `k` (desde 0) de `n` a la vista, arriba del todo. */
export function progresoDePagina(k, n) {
  return (k + 0.05) / n;
}

const ANCHO = "(min-width: 820px) and (min-height: 640px)";

/** Pone en marcha las escenas de la web de la página. Devuelve la función que lo deshace. */
export function initWebShow(gsap, ScrollTrigger) {
  const bloques = [...document.querySelectorAll(".webshow")];
  if (!bloques.length) return () => {};
  const raiz = document.documentElement;
  const completo = () => (raiz.dataset.motion ?? readMotionMode()) === "full";

  const partes = (bloque) => ({
    pantalla: bloque.querySelector(".webshow__screen"),
    paginas: [...bloque.querySelectorAll(".webshow__page")],
    pestanas: [...bloque.querySelectorAll(".webshow__tab")],
    url: bloque.querySelector(".webshow__url"),
    movil: bloque.querySelector(".webshow__phonescreen"),
  });

  /** Enseña la página `k`: la marca en las pestañas y cambia la dirección de la barra. */
  const mostrar = ({ paginas, pestanas, url }, k) => {
    paginas.forEach((p, i) => p.classList.toggle("is-on", i === k));
    pestanas.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
    if (url) url.textContent = paginas[k].dataset.url;
  };

  const limpiar = (bloque) => {
    const ps = partes(bloque);
    bloque.classList.remove("is-live", "is-tap");
    for (const img of bloque.querySelectorAll(".webshow__img")) img.style.transform = "";
    ps.pantalla.scrollTop = 0;
    if (ps.movil) ps.movil.scrollTop = 0;
    mostrar(ps, 0);
  };

  /** Cuánto hay que subir una imagen para ver su final dentro de su marco. */
  const recorrido = (img, marco) => Math.max(0, img.offsetHeight - marco.clientHeight);

  // Movimiento completo: el bloque (o, en pantallas estrechas, el escenario) se ancla y el scroll baja por la web.
  const porScroll = (ancho) => {
    const quitar = bloques.map((bloque) => {
      const ps = partes(bloque);
      const n = ps.paginas.length;
      const imgMovil = ps.movil?.querySelector(".webshow__img");
      let actual = -1;
      const pintar = (p) => {
        const e = estadoWeb(p, n);
        if (e.pagina !== actual) mostrar(ps, (actual = e.pagina));
        const img = ps.paginas[e.pagina].querySelector(".webshow__img");
        img.style.transform = `translateY(${(-e.bajada * recorrido(img, ps.pantalla)).toFixed(1)}px)`;
        if (imgMovil) imgMovil.style.transform = `translateY(${(-e.movil * recorrido(imgMovil, ps.movil)).toFixed(1)}px)`;
      };
      const estado = { p: 0 };
      const tween = gsap.to(estado, { p: 1, ease: "none", paused: true, onUpdate: () => pintar(estado.p) });
      bloque.classList.add("is-live");
      const fijo = ancho ? bloque : bloque.querySelector(".webshow__visual");
      const d = ScrollTrigger.create({
        // Prioridad por encima de la de «Las piezas» (5), que van debajo: su anclaje cuenta con este hueco.
        animation: tween, scrub: 0.6, trigger: fijo, pin: true, anticipatePin: 1, refreshPriority: 6,
        start: ancho ? "top top" : "center center",
        end: () => `+=${n * 130}%`,
        onRefresh: () => pintar(estado.p),
      });
      const saltar = (e) => {
        const k = Number(e.currentTarget.dataset.pag);
        window.scrollTo({ top: d.start + progresoDePagina(k, n) * (d.end - d.start), behavior: "auto" });
      };
      ps.pestanas.forEach((b) => b.addEventListener("click", saltar));
      // Las imágenes se cargan en diferido: cuando llega una, su recorrido cambia.
      const alCargar = () => pintar(estado.p);
      bloque.querySelectorAll(".webshow__img").forEach((img) => img.addEventListener("load", alCargar));
      pintar(0);
      return () => {
        ps.pestanas.forEach((b) => b.removeEventListener("click", saltar));
        bloque.querySelectorAll(".webshow__img").forEach((img) => img.removeEventListener("load", alCargar));
        d.kill();
        tween.kill();
        limpiar(bloque);
      };
    });
    return () => quitar.forEach((f) => f());
  };

  // Movimiento reducido: sin anclar. Las pestañas cambian de página y se baja por dentro del marco.
  const aMano = () => {
    const quitar = bloques.map((bloque) => {
      const ps = partes(bloque);
      const ir = (e) => {
        mostrar(ps, Number(e.currentTarget.dataset.pag));
        ps.pantalla.scrollTop = 0;
      };
      bloque.classList.add("is-tap");
      ps.pestanas.forEach((b) => b.addEventListener("click", ir));
      mostrar(ps, 0);
      return () => {
        ps.pestanas.forEach((b) => b.removeEventListener("click", ir));
        limpiar(bloque);
      };
    });
    return () => quitar.forEach((f) => f());
  };

  const mm = gsap.matchMedia();
  const montar = () => {
    mm.add({ ancho: ANCHO, estrecho: `not all and ${ANCHO}` }, (ctx) => (completo() ? porScroll(ctx.conditions.ancho) : aMano()));
  };
  montar();

  const alCambiarModo = () => {
    mm.revert();
    montar();
    ScrollTrigger.refresh();
  };
  document.addEventListener("mv:motion", alCambiarModo);

  return () => {
    document.removeEventListener("mv:motion", alCambiarModo);
    mm.revert();
    bloques.forEach(limpiar);
  };
}
