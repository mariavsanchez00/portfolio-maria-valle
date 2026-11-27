// Sistema de tonos: la web alterna papel (leer y ver casos) e índigo (momentos de impacto). Cada sección declara
// su tono con `data-tone="paper|ink"` y el fondo, el texto, la cabecera y el logo cambian de forma gradual,
// ligados al scroll, alrededor del límite entre secciones. Sin script, la página se queda en papel.

import { readMotionMode } from "./motion.js";

export const TONES = {
  paper: { bg: "#FAF8F3", fg: "#29204F", muted: "#4A4358", accent: "#F1997B" },
  ink: { bg: "#29204F", fg: "#FAF8F3", muted: "#B5B3D6", accent: "#F1997B" },
};

const clamp01 = (n) => Math.min(1, Math.max(0, n));
const canales = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Mezcla dos `#RRGGBB` canal a canal (`t` de 0 a 1) y devuelve `#RRGGBB` en mayúsculas. */
export function mixHex(a, b, t) {
  const k = clamp01(t);
  const [ca, cb] = [canales(a), canales(b)];
  return "#" + ca.map((v, i) => Math.round(v + (cb[i] - v) * k).toString(16).padStart(2, "0")).join("").toUpperCase();
}

/**
 * Cuánto del cambio de tono (0 a 1) se ha hecho. La zona de cambio mide el 25 % de la altura de la pantalla,
 * está centrada en el límite entre secciones y se mide en el centro del viewport.
 */
export function blendAt({ scrollY, boundaryY, viewportH }) {
  const zona = 0.25 * viewportH;
  const centro = scrollY + viewportH / 2;
  return clamp01((centro - (boundaryY - zona / 2)) / zona);
}

/**
 * El fondo cambia de forma continua; el texto cruza deprisa alrededor del punto medio (curva suave entre 0,4 y 0,6).
 * Si fondo y texto se mezclaran a la vez, en el punto medio tendrían el mismo color y el texto desaparecería.
 */
const pasoTexto = (t) => {
  const k = clamp01((t - 0.4) / 0.2);
  return k * k * (3 - 2 * k);
};

/** Variables CSS del tono intermedio entre `from` y `to`. `--line` es el `--fg` mezclado con alfa 0,16. */
export function toneVars(from, to, t) {
  const [a, b] = [TONES[from], TONES[to]];
  const p = pasoTexto(t);
  const fg = mixHex(a.fg, b.fg, p);
  const [r, g, bl] = canales(fg);
  return {
    "--bg": mixHex(a.bg, b.bg, t),
    "--fg": fg,
    "--muted": mixHex(a.muted, b.muted, p),
    "--accent": mixHex(a.accent, b.accent, t),
    "--line": `rgba(${r},${g},${bl},0.16)`,
  };
}

/**
 * Busca las secciones con `data-tone` y, por cada límite entre dos tonos distintos, ajusta las variables de
 * `document.documentElement` y de `#tone-bg` mientras se hace scroll. Con movimiento reducido el cambio es un
 * fundido corto al cruzar el límite. Devuelve la función que lo deshace.
 */
export function initTone(gsap, ScrollTrigger) {
  const raiz = document.documentElement;
  const capa = document.getElementById("tone-bg");
  // El modo se lee en vivo: el interruptor «Pausar movimiento» puede cambiarlo con la página abierta.
  const reducido = () => (raiz.dataset.motion ?? readMotionMode()) === "reduced";

  const bordes = [];
  let previo = "paper";
  for (const el of document.querySelectorAll("[data-tone]")) {
    const tono = el.dataset.tone;
    if (!TONES[tono] || tono === previo) continue;
    bordes.push({ el, from: previo, to: tono });
    previo = tono;
  }

  const aplicar = (from, to, t) => {
    const vars = toneVars(from, to, t);
    for (const [k, v] of Object.entries(vars)) {
      raiz.style.setProperty(k, v);
      capa?.style.setProperty(k, v);
    }
    // 0 = papel, 1 = índigo, con el mismo paso rápido que el texto: lo usan el logo y otros elementos teñidos con un filtro.
    const p = pasoTexto(t);
    raiz.style.setProperty("--tone-t", String(Number((from === "ink" ? 1 - p : p).toFixed(3))));
  };

  // Estado según la posición de scroll: el último límite que ya ha empezado manda.
  const estadoActual = () => {
    let estado = { from: "paper", to: "paper", t: 0 };
    for (const b of bordes) {
      const boundaryY = b.el.getBoundingClientRect().top + window.scrollY;
      const t = blendAt({ scrollY: window.scrollY, boundaryY, viewportH: window.innerHeight });
      if (t > 0) estado = { from: b.from, to: b.to, t };
    }
    return estado;
  };

  const proxy = { t: 0 };
  let tonoMostrado = "paper";
  // `inicial`: al cargar (o recargar a mitad de página) se pinta ya el tono que toca, sin fundido.
  const sincronizar = (inicial = false) => {
    const { from, to, t } = estadoActual();
    if (!reducido()) {
      aplicar(from, to, t);
      tonoMostrado = t >= 0.5 ? to : from;
      return;
    }
    const objetivo = t >= 0.5 ? to : from;
    if (inicial) {
      aplicar(objetivo, objetivo, 0);
      tonoMostrado = objetivo;
      return;
    }
    if (objetivo === tonoMostrado) return;
    const origen = tonoMostrado;
    tonoMostrado = objetivo;
    proxy.t = 0;
    gsap.killTweensOf(proxy);
    gsap.to(proxy, { t: 1, duration: 0.25, ease: "mvState", overwrite: true, onUpdate: () => aplicar(origen, objetivo, proxy.t) });
  };

  const triggers = bordes.map((b) =>
    ScrollTrigger.create({
      trigger: b.el,
      start: "top 62.5%",
      end: "top 37.5%",
      onUpdate: () => sincronizar(),
      onRefresh: () => sincronizar(),
    }),
  );
  sincronizar(true);

  return () => {
    triggers.forEach((t) => t.kill());
    gsap.killTweensOf(proxy);
  };
}
