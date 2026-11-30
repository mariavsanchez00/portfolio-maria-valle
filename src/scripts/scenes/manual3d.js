// Manual de marca en 3D (Manual3D.astro, casos de Kroma y ArrayGo): un cuaderno apaisado con espiral arriba.
// En escritorio con movimiento completo, el bloque se ancla y el scroll pasa sus hojas de una en una hacia arriba.
// En móvil o con movimiento reducido se pasan con botones, deslizando el dedo o tocando el cuaderno. Sin JavaScript
// se queda quieto en la portada (case.css).

import { readMotionMode } from "../motion.js";

export const PASADA = 178; // grados de una hoja ya pasada: queda tumbada al otro lado de la espiral

const suave = (t) => t * t * (3 - 2 * t);
const limitar = (v) => Math.min(1, Math.max(0, v));

/**
 * Ángulo (grados) de cada una de las `n` hojas para un progreso de scroll en [0, 1]. La última no se pasa.
 * El primer 10 % del recorrido es una pausa (para ver el manual antes de que se mueva) y cada hoja se queda
 * quieta un rato antes y después de pasar.
 */
export function estadoManual(progreso, n) {
  const q = limitar((limitar(progreso) - 0.1) / 0.9);
  const pasadas = n - 1;
  return Array.from({ length: n }, (_, i) => {
    if (i >= pasadas) return 0;
    const local = q * pasadas - i;
    const f = suave(limitar((local - 0.2) / 0.6));
    return f === 1 ? PASADA : PASADA * f;
  });
}

/** Progreso en [0, 1] que deja a la vista la hoja `k` (desde 0) de `n`: las anteriores pasadas y ninguna a medias. */
export function progresoDeHoja(k, n) {
  return n > 1 ? 0.1 + (0.9 * k) / (n - 1) : 0;
}

/** Número (desde 1) de la hoja que se ve: las ya pasadas del todo más una. */
export function hojaActual(angulos) {
  return Math.min(angulos.length, angulos.filter((a) => a === PASADA).length + 1);
}

const ANCLAR = "(min-width: 820px) and (min-height: 640px)";

/** Pone en marcha los manuales de la página. Devuelve la función que lo deshace. */
export function initManual3D(gsap, ScrollTrigger) {
  const bloques = [...document.querySelectorAll(".man3d")];
  if (!bloques.length) return () => {};
  const raiz = document.documentElement;
  const completo = () => (raiz.dataset.motion ?? readMotionMode()) === "full";

  const pintor = (bloque) => {
    const hojas = [...bloque.querySelectorAll(".man3d__page")];
    const contador = bloque.querySelector(".man3d__count");
    const dos = (v) => String(v).padStart(2, "0");
    return (progreso) => {
      const angulos = estadoManual(progreso, hojas.length);
      if (contador) contador.textContent = `${dos(hojaActual(angulos))} / ${dos(hojas.length)}`;
      angulos.forEach((a, i) => {
        const h = hojas[i];
        h.style.transform = `translateZ(var(--z)) rotateX(${a}deg)`;
        const s = Math.sin((a * Math.PI) / 180);
        h.style.setProperty("--b", (1 - 0.12 * s).toFixed(3));
      });
    };
  };
  const limpiar = (bloque) => {
    bloque.classList.remove("is-live", "is-tap");
    const contador = bloque.querySelector(".man3d__count");
    if (contador) contador.textContent = `01 / ${String(bloque.querySelectorAll(".man3d__page").length).padStart(2, "0")}`;
    for (const h of bloque.querySelectorAll(".man3d__page")) {
      h.style.transform = "";
      h.style.removeProperty("--b");
    }
  };

  // Escritorio con movimiento completo: el scroll mueve un progreso que las hojas siguen con un poco de retraso
  // (scrub numérico), así que un scroll rápido las deja ver pasar en vez de saltar de golpe a la última.
  const porScroll = () => {
    const piezas = bloques.map((bloque) => {
      const pintar = pintor(bloque);
      const hojas = bloque.querySelectorAll(".man3d__page");
      const estado = { p: 0 };
      const tween = gsap.to(estado, { p: 1, ease: "none", paused: true, onUpdate: () => pintar(estado.p) });
      bloque.classList.add("is-live");
      const d = ScrollTrigger.create({ animation: tween, scrub: 0.6, onRefresh: () => pintar(estado.p), trigger: bloque, start: "top top", end: () => `+=${(hojas.length - 1) * 70}%`, pin: true, anticipatePin: 1 });
      pintar(estado.p);
      return () => {
        d.kill();
        tween.kill();
      };
    });
    return () => {
      piezas.forEach((f) => f());
      bloques.forEach(limpiar);
    };
  };

  // Móvil o movimiento reducido: el scroll se usa para bajar por la página, así que las hojas se pasan con los
  // botones, deslizando el dedo o tocando el cuaderno. Con movimiento reducido cambian sin animación.
  const aMano = (animar) => {
    const quitar = bloques.map((bloque) => {
      const pintar = pintor(bloque);
      const n = bloque.querySelectorAll(".man3d__page").length;
      const escenario = bloque.querySelector(".man3d__stage");
      const [atras, delante] = bloque.querySelectorAll(".man3d__nav button");
      const estado = { p: progresoDeHoja(0, n) };
      let hoja = 0;
      const ir = (k) => {
        hoja = Math.max(0, Math.min(n - 1, k));
        atras.disabled = hoja === 0;
        delante.disabled = hoja === n - 1;
        const destino = progresoDeHoja(hoja, n);
        gsap.killTweensOf(estado);
        if (animar) gsap.to(estado, { p: destino, duration: 0.9, ease: "power2.inOut", onUpdate: () => pintar(estado.p) });
        else pintar((estado.p = destino));
      };
      const anterior = () => ir(hoja - 1);
      const siguiente = () => ir(hoja < n - 1 ? hoja + 1 : 0);
      // Deslizar en horizontal pasa hacia delante o atrás; un toque sin moverse, a la siguiente. Si el dedo se ha
      // movido en vertical, era scroll de la página: no se pasa nada.
      let ini = null;
      const alTocar = (e) => (ini = { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY });
      const alSoltar = (e) => {
        if (!ini) return;
        const dx = e.changedTouches[0].clientX - ini.x;
        const dy = e.changedTouches[0].clientY - ini.y;
        ini = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? siguiente : anterior)();
        else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) siguiente();
      };
      bloque.classList.add("is-tap");
      atras.addEventListener("click", anterior);
      delante.addEventListener("click", siguiente);
      escenario.addEventListener("touchstart", alTocar, { passive: true });
      escenario.addEventListener("touchend", alSoltar);
      ir(0);
      return () => {
        gsap.killTweensOf(estado);
        atras.removeEventListener("click", anterior);
        delante.removeEventListener("click", siguiente);
        escenario.removeEventListener("touchstart", alTocar);
        escenario.removeEventListener("touchend", alSoltar);
        atras.disabled = false;
        delante.disabled = false;
        limpiar(bloque);
      };
    });
    return () => quitar.forEach((f) => f());
  };

  const mm = gsap.matchMedia();
  const montar = () => {
    mm.add({ ancho: ANCLAR, estrecho: `not all and ${ANCLAR}` }, (ctx) => (completo() && ctx.conditions.ancho ? porScroll() : aMano(completo())));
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
