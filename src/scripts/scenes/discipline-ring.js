// «Por disciplina»: un anillo giratorio sobre índigo. Las cinco disciplinas giran con el scroll; la que queda a la
// izquierda se ilumina, el centro dice cuántos proyectos tiene y de su título sale una ventanita con ejemplos que
// van pasando uno a uno. Pulsar la ventanita abre el caso; pulsar el título va a Trabajo con ese filtro.
// Sin JavaScript, con movimiento reducido o por debajo de 480 px de alto es una lista de enlaces.

import { DISCIPLINAS } from "../../data/disciplinas.js";
import { readMotionMode } from "../motion.js";

const DOS_PI = Math.PI * 2;

/**
 * Posición de cada elemento del anillo. `angle_i = (i/n)·2π + progress·2π·turns − π/2`, normalizado a [0, 2π):
 * con progreso 0 el primero queda arriba. Coordenadas de pantalla (y hacia abajo): π es el lado izquierdo.
 */
export function ringPositions({ n, progress, cx, cy, r, turns = 0.82 }) {
  return Array.from({ length: n }, (_, i) => {
    const bruto = (i / n) * DOS_PI + progress * DOS_PI * turns - Math.PI / 2;
    const angle = ((bruto % DOS_PI) + DOS_PI) % DOS_PI;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle), angle };
  });
}

/** Índice del elemento más cercano al lado izquierdo (π): el que se ilumina. */
export function activeIndex(positions) {
  let mejor = 0;
  let distancia = Infinity;
  positions.forEach((p, i) => {
    const d = Math.abs(p.angle - Math.PI);
    if (d < distancia - 1e-12) {
      distancia = d;
      mejor = i;
    }
  });
  return mejor;
}

/** Siguiente ejemplo de la ventanita, dando la vuelta al final. */
export const nextExample = (index, len) => (index + 1) % len;

const CADA = 1700; // ms entre ejemplo y ejemplo
const VUELTAS = 0.82;
const TRAMO = 3.8; // alturas de pantalla que dura la escena anclada
const MIN_ALTO = 480; // por debajo de este alto de pantalla no hay anillo

/** Pone en marcha el anillo de la portada. Devuelve la función que lo deshace. */
export function initDisciplineRing(gsap, ScrollTrigger) {
  const seccion = document.querySelector(".ring");
  const escenario = seccion?.querySelector(".ring__stage");
  const items = seccion ? [...seccion.querySelectorAll(".ring__item")] : [];
  if (!seccion || !escenario || items.length !== DISCIPLINAS.length) return () => {};

  const raiz = document.documentElement;
  const completo = () => (raiz.dataset.motion ?? readMotionMode()) === "full";
  const n = items.length;
  const centro = seccion.querySelector(".ring__mid");
  const numero = seccion.querySelector(".ring__n");
  const ventana = seccion.querySelector(".ring__peek");
  const imagenes = ventana.querySelector(".ring__peek-media");
  const nombre = ventana.querySelector(".ring__peek-name");
  const linea = ventana.querySelector(".ring__peek-line");
  const puntos = ventana.querySelector(".ring__peek-dots");
  const aros = [...seccion.querySelectorAll(".ring__circle")];

  let montado = false;
  let objetivo = 0;
  let actual = 0;
  let activa = -1;
  let ejemplo = 0;
  let temporizador = 0;
  let px = 0;
  let py = 0;
  let disparador = null;
  let enRango = false;

  // ---- ventanita
  const parar = () => {
    clearInterval(temporizador);
    temporizador = 0;
  };
  const mostrarEjemplo = (i) => {
    const fotos = [...imagenes.children];
    const lista = DISCIPLINAS[activa].examples;
    fotos.forEach((f) => {
      f.classList.toggle("out", f.classList.contains("on"));
      f.classList.remove("on");
    });
    fotos[i].classList.remove("out");
    void fotos[i].offsetWidth; // reinicia la transición
    fotos[i].classList.add("on");
    [...puntos.children].forEach((d, k) => d.classList.toggle("on", k === i));
    const e = lista[i];
    nombre.innerHTML = `<span lang="es">${e.es}</span><span lang="en">${e.en}</span>`;
    linea.innerHTML = `<span lang="es">${e.lineEs}</span><span lang="en">${e.lineEn}</span>`;
    ventana.setAttribute("href", e.href);
    ejemplo = i;
  };
  const abrir = (d) => {
    parar();
    activa = d;
    const lista = DISCIPLINAS[d].examples;
    ventana.classList.remove("is-show");
    imagenes.innerHTML = lista.map((e) => `<img src="${e.img}" alt="" decoding="async">`).join("");
    puntos.innerHTML = lista.map(() => "<i></i>").join("");
    mostrarEjemplo(0);
    setTimeout(() => activa === d && ventana.classList.add("is-show"), 90);
    if (lista.length > 1) temporizador = setInterval(() => mostrarEjemplo(nextExample(ejemplo, lista.length)), CADA);
  };
  const cerrar = () => {
    ventana.classList.remove("is-show");
    parar();
    activa = -1;
  };

  // ---- dibujo de cada fotograma
  const dibujar = () => {
    const w = escenario.clientWidth;
    const h = escenario.clientHeight;
    const compacto = w < 640;
    seccion.classList.toggle("is-compact", compacto);
    const cx = w * (compacto ? 0.5 : 0.62);
    const cy = h * (compacto ? 0.5 : 0.54);
    const R = compacto ? Math.min(w * 0.27, h * 0.25) : Math.min(w * 0.2, h * 0.34);
    aros.forEach((a, k) => {
      const r = k === 0 ? R : R * 0.62;
      Object.assign(a.style, { left: `${cx - r}px`, top: `${cy - r}px`, width: `${2 * r}px`, height: `${2 * r}px` });
    });
    centro.style.left = `${cx}px`;
    centro.style.top = `${cy}px`;

    // Los títulos se reparten en orden inverso para que, al bajar, se iluminen en el orden de la lista
    // (Branding primero): el anillo gira hacia el lado izquierdo y allí llega antes el de más abajo.
    const pos = ringPositions({ n, progress: actual, cx, cy, r: R, turns: VUELTAS });
    const lugar = (d) => pos[n - 1 - d];
    const luz = n - 1 - activeIndex(pos);
    const medidas = items.map((it, d) => {
      const { x, y } = lugar(d);
      const derecha = Math.cos(lugar(d).angle) > 0.15;
      const ancho = it.offsetWidth;
      // El título sale por fuera del anillo, pero nunca se corta contra el borde de la pantalla.
      const inicio = derecha ? Math.min(x + 14, w - 16 - ancho) : Math.max(x - 14 - ancho, 12);
      it.style.transform = `translate3d(${inicio}px,${y}px,0) translate(0,-50%)`;
      it.style.flexDirection = derecha ? "row" : "row-reverse";
      // Lo que pasaría por debajo del título de la sección se atenúa.
      it.style.opacity = !compacto && x < w * 0.36 && y < h * 0.46 ? "0.04" : "";
      it.classList.toggle("is-on", d === luz);
      return { x, y, derecha, ancho, inicio };
    });
    numero.textContent = String(DISCIPLINAS[luz].count);

    const dentro = actual > 0.03 && actual < 0.97;
    if (dentro && luz !== activa) abrir(luz);
    if (!dentro && activa !== -1) cerrar();

    // La ventanita sigue al título activo y sale justo debajo.
    const m = medidas[luz];
    const ancho = ventana.offsetWidth || Math.min(260, w * 0.3);
    const alto = ventana.offsetHeight;
    let tx = m.inicio;
    // Debajo del título; si no cabe (el título está abajo), encima, sin taparlo.
    let ty = m.y + 22 + alto > h - 12 ? m.y - 22 - alto : m.y + 22;
    if (compacto) {
      // En pantallas estrechas la ventanita se queda debajo del anillo, centrada, para no tapar el recuento.
      tx = (w - ancho) / 2;
      ty = Math.min(cy + R + 44, h - alto - 12);
    }
    tx = Math.max(12, Math.min(w - ancho - 12, tx));
    ty = Math.max(12, ty);
    ventana.style.setProperty("--origen", m.derecha ? "0%" : "30%");
    px += (tx - px) * 0.25;
    py += (ty - py) * 0.25;
    ventana.style.transform = `translate3d(${px}px,${py}px,0)`;
  };

  const cuadro = () => {
    if (!enRango) return;
    actual += (objetivo - actual) * 0.1;
    dibujar();
  };

  // ---- montaje: solo con movimiento completo y pantalla con alto suficiente
  const montar = () => {
    if (montado || !completo() || window.innerHeight < MIN_ALTO) return;
    montado = true;
    seccion.classList.add("is-ring");
    disparador = ScrollTrigger.create({
      trigger: seccion,
      start: "top top",
      end: () => `+=${window.innerHeight * TRAMO}`,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      refreshPriority: 5,
      onUpdate: (self) => {
        objetivo = self.progress;
      },
      onToggle: (self) => {
        enRango = self.isActive;
        if (enRango) gsap.ticker.add(cuadro);
        else {
          gsap.ticker.remove(cuadro);
          actual = objetivo;
          dibujar();
          if (objetivo <= 0.03 || objetivo >= 0.97) cerrar();
        }
      },
    });
    objetivo = actual = disparador.progress;
    enRango = disparador.isActive;
    if (enRango) gsap.ticker.add(cuadro);
    dibujar();
  };
  const desmontar = () => {
    if (!montado) return;
    montado = false;
    gsap.ticker.remove(cuadro);
    parar();
    cerrar();
    disparador?.kill();
    disparador = null;
    seccion.classList.remove("is-ring", "is-compact");
    [...items, centro, ventana, ...aros].forEach((el) => {
      el.removeAttribute("style");
    });
  };

  montar();
  const alCambiarModo = () => (completo() ? montar() : desmontar());
  const alRedimensionar = () => {
    if (!montado && completo()) montar();
    else if (montado && window.innerHeight < MIN_ALTO) desmontar();
  };
  document.addEventListener("mv:motion", alCambiarModo);
  window.addEventListener("resize", alRedimensionar);

  return () => {
    document.removeEventListener("mv:motion", alCambiarModo);
    window.removeEventListener("resize", alRedimensionar);
    desmontar();
  };
}
