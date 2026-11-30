// «Así llevo una marca»: las seis fases de llevar una marca con piezas reales de los casos. Con JavaScript, pantalla
// de al menos 820 × 640 y movimiento completo, la sección se ancla: un anillo de casillas gira con el scroll, la fase
// activa sale en grande en el centro y sus piezas se encienden. Sin eso, es la lista de las seis fases con sus
// miniaturas (BrandChain.astro).

import { readMotionMode } from "../motion.js";

const clamp01 = (n) => Math.min(1, Math.max(0, n));

/** Fase activa (0 a `n - 1`) y giro del anillo en grados según el progreso de 0 a 1. */
export function chainState(progress, n) {
  const p = clamp01(progress);
  const fase = Math.min(n - 1, Math.floor(p * n));
  const giro = -p * 360 * (n - 1) / n;
  return { fase, giro: giro === 0 ? 0 : giro };
}

/**
 * Las piezas del anillo: por cada fase, la primera pieza de esa fase de cada caso destacado, en el orden de los
 * casos, hasta dos (de casos distintos). Cada una lleva la imagen (o el póster del vídeo), su caso y un texto
 * alternativo «Caso · pie» en los dos idiomas.
 */
export function piezasDeLaCadena(destacados, contenidos, fases, elegidas = {}) {
  const salida = [];
  for (const f of fases) {
    // Las fases elegidas a mano (src/data/cadena.js) usan esas piezas tal cual.
    if (elegidas[f.id]?.length) {
      salida.push(...elegidas[f.id]);
      continue;
    }
    let cuantas = 0;
    for (const caso of destacados) {
      if (cuantas === 2) break;
      const pieza = contenidos[caso.slug]?.piezas.find((p) => p.fase === f.id);
      if (!pieza) continue;
      const nombre = typeof caso.nombre === "string" ? { es: caso.nombre, en: caso.nombre } : caso.nombre;
      salida.push({
        fase: f.id,
        slug: caso.slug,
        imagen: pieza.imagen ?? pieza.video.poster.es,
        alt: { es: `${nombre.es} · ${pieza.pie.es}`, en: `${nombre.en} · ${pieza.pie.en}` },
      });
      cuantas++;
    }
  }
  return salida;
}

const ACTIVAR = "(min-width: 820px) and (min-height: 640px)";
const TRAMO = 6; // alturas de pantalla que dura la escena anclada: una por fase

/** Pone en marcha la cadena de la portada. Devuelve la función que la deshace. */
export function initBrandChain(gsap, ScrollTrigger) {
  const seccion = document.querySelector(".chain");
  const escenario = seccion?.querySelector(".chain__stage");
  const anillo = seccion?.querySelector(".chain__ring");
  if (!seccion || !escenario || !anillo) return () => {};
  const casillas = [...anillo.querySelectorAll(".chain__tile")];
  const fases = [...seccion.querySelectorAll(".chain__phase")];
  const centro = seccion.querySelector(".chain__center");
  const datos = fases.map((li) => ({
    n: li.querySelector(".chain__phase-n")?.textContent ?? "",
    nombre: li.querySelector(".chain__phase-name")?.innerHTML ?? "",
    frase: li.querySelector(".chain__phase-text")?.innerHTML ?? "",
  }));
  const n = fases.length;
  const total = String(n).padStart(2, "0");
  const raiz = document.documentElement;
  const completo = () => (raiz.dataset.motion ?? readMotionMode()) === "full";
  const mm = gsap.matchMedia();

  const activar = () => {
    seccion.classList.add("is-chain");
    let activa = -1;
    let giro = 0;

    const colocar = () => {
      const w = escenario.clientWidth;
      const h = escenario.clientHeight;
      const cx = w * 0.6;
      const cy = h * 0.55;
      const R = Math.min(w * 0.24, h * 0.31);
      const lado = Math.max(72, Math.min(130, R * 0.42));
      anillo.style.left = `${cx}px`;
      anillo.style.top = `${cy}px`;
      centro.style.left = `${cx}px`;
      centro.style.top = `${cy}px`;
      centro.style.width = `${Math.max(180, R * 1.15)}px`;
      casillas.forEach((c, k) => {
        const a = (k / casillas.length) * Math.PI * 2 - Math.PI / 2;
        c.style.width = `${lado}px`;
        c.style.setProperty("--x", `${Math.cos(a) * R}px`);
        c.style.setProperty("--y", `${Math.sin(a) * R}px`);
      });
    };

    const pintar = (progreso) => {
      const estado = chainState(progreso, n);
      giro = estado.giro;
      anillo.style.transform = `rotate(${giro}deg)`;
      casillas.forEach((c) => c.style.setProperty("--giro", `${-giro}deg`));
      if (estado.fase === activa) return;
      activa = estado.fase;
      casillas.forEach((c) => c.classList.toggle("is-on", Number(c.dataset.fase) === activa));
      fases.forEach((li, k) => li.classList.toggle("is-on", k === activa));
      const d = datos[activa];
      centro.innerHTML = `<span class="chain__center-n">${d.n} / ${total}</span><b class="chain__center-name">${d.nombre}</b><span class="chain__center-text">${d.frase}</span>`;
    };

    colocar();
    const disparador = ScrollTrigger.create({
      trigger: seccion,
      start: "top top",
      end: () => `+=${window.innerHeight * TRAMO}`,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      refreshPriority: 5,
      onUpdate: (self) => pintar(self.progress),
      onRefresh: (self) => {
        colocar();
        pintar(self.progress);
      },
    });
    pintar(disparador.progress);

    // Teclado: al enfocar una casilla, el scroll lleva a su fase.
    const alEnfocar = (e) => {
      const c = e.target.closest(".chain__tile");
      if (!c) return;
      const f = Number(c.dataset.fase);
      window.scrollTo({ top: disparador.start + ((f + 0.5) / n) * (disparador.end - disparador.start), behavior: "auto" });
    };
    anillo.addEventListener("focusin", alEnfocar);

    return () => {
      anillo.removeEventListener("focusin", alEnfocar);
      disparador.kill();
      seccion.classList.remove("is-chain");
      anillo.removeAttribute("style");
      casillas.forEach((c) => {
        c.classList.remove("is-on");
        c.removeAttribute("style");
      });
      fases.forEach((li) => li.classList.remove("is-on"));
      centro.removeAttribute("style");
      centro.innerHTML = "";
    };
  };

  const montar = () => mm.add(ACTIVAR, () => (completo() ? activar() : undefined));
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
  };
}
