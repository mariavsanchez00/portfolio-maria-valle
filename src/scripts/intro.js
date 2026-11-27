// Entrada de la portada: un anillo se dibuja sobre índigo con un contador de 000 a 100 y un texto que gira; sale
// y un círculo de papel descubre la web; el logo del centro viaja a su sitio de wordmark en la portada y entran el
// menú y el resto de la portada, escalonados. Unos 4 s. Solo en la portada, la primera vez de cada visita; se salta
// con clic o Esc. Con movimiento reducido o sin JavaScript no existe.

import { DUR } from "./motion.js";

/** ¿Toca la entrada? Solo en `/` o `/index.html`, la primera vez de la visita, con movimiento completo y JavaScript. */
export function shouldPlayIntro({ pathname, seen, mode, jsEnabled = true }) {
  return jsEnabled && !seen && mode === "full" && (pathname === "/" || pathname === "/index.html");
}

const TECLAS_DE_SCROLL = new Set([" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "End", "Home"]);

/**
 * Reproduce la entrada. `onDone` se llama una sola vez, cuando termina o cuando se salta.
 * Devuelve `{ skip }` para saltarla desde fuera.
 */
export function playIntro(gsap, { onDone }) {
  const raiz = document.documentElement;
  const capa = document.getElementById("intro");
  const palabra = document.querySelector(".hero__wordmark");
  if (!capa || !palabra) {
    raiz.classList.remove("mv-intro");
    capa?.remove();
    onDone();
    return { skip() {} };
  }

  const q = (s) => capa.querySelector(s);
  const [arco, cuenta, logo, papel, anillo, texto] = [".intro__arc", ".intro__count", ".intro__logo", ".intro__paper", ".intro__ring", ".intro__text"].map(q);
  // El menú entra a mano; el texto de la portada, con el sistema de apariciones (reveal.js) al oír `mv:intro-reveal`.
  const menu = document.querySelector(".hdr");
  const largo = arco.getTotalLength?.() ?? 440;
  const contador = { n: 0 };
  let terminada = false;
  let textoAvisado = false;
  const avisarTexto = () => {
    if (textoAvisado) return;
    textoAvisado = true;
    document.dispatchEvent(new Event("mv:intro-reveal"));
  };

  try {
    sessionStorage.setItem("mv-intro", "1");
  } catch {
    /* sin almacenamiento: la entrada se repetiría en cada carga, pero no rompe nada */
  }
  window.scrollTo(0, 0);

  gsap.set(arco, { strokeDasharray: largo, strokeDashoffset: largo });
  gsap.set([anillo, logo], { xPercent: -50, yPercent: -50 });
  gsap.set(logo, { opacity: 0 });
  gsap.set(capa, { "--intro-t": 1 });

  const girar = gsap.to(texto, { rotation: 360, svgOrigin: "100 100", duration: 9, ease: "none", repeat: -1 });

  // Hacia dónde viaja el logo: el centro del wordmark de la portada (que sigue oculto hasta que llega).
  const destino = () => {
    const a = logo.getBoundingClientRect();
    const b = palabra.getBoundingClientRect();
    return { x: b.left + b.width / 2 - (a.left + a.width / 2), y: b.top + b.height / 2 - (a.top + a.height / 2), escala: b.width / a.width };
  };
  let ruta = null;

  const bloquear = (e) => e.preventDefault();
  const bloquearTeclas = (e) => {
    if (TECLAS_DE_SCROLL.has(e.key)) e.preventDefault();
  };
  const alTeclado = (e) => {
    if (e.key === "Escape") terminar();
  };

  function terminar() {
    if (terminada) return;
    terminada = true;
    tl.kill();
    girar.kill();
    gsap.killTweensOf([arco, anillo, cuenta, logo, papel, capa, contador, menu, palabra]);
    window.removeEventListener("wheel", bloquear);
    window.removeEventListener("touchmove", bloquear);
    window.removeEventListener("keydown", bloquearTeclas);
    window.removeEventListener("keydown", alTeclado);
    capa.removeEventListener("pointerdown", terminar);
    // Primero se suelta la clase (todo vuelve a verse) y luego se limpian los estilos que puso la entrada.
    raiz.classList.remove("mv-intro");
    gsap.set([menu, palabra], { clearProps: "opacity,transform,visibility" });
    palabra.setAttribute("data-revealed", "");
    capa.remove();
    avisarTexto();
    onDone();
  }

  const tl = gsap.timeline({ defaults: { ease: "mvEnter" }, onComplete: terminar });
  // 0,0 s: el anillo se dibuja y sube el contador.
  tl.to(arco, { strokeDashoffset: 0, duration: 2.2, ease: "power1.inOut" }, 0);
  tl.to(contador, {
    n: 100,
    duration: 2.2,
    ease: "power1.inOut",
    onUpdate: () => {
      cuenta.textContent = String(Math.round(contador.n)).padStart(3, "0");
    },
  }, 0);
  // 2,2 s: el contador deja su sitio al logo.
  tl.to(cuenta, { opacity: 0, duration: 0.25, ease: "mvState" }, 2.2);
  tl.to(logo, { opacity: 1, duration: 0.35 }, 2.2);
  // 2,5 s: el anillo sale y un círculo de papel descubre la web; el logo pasa de claro a índigo.
  tl.to([anillo], { scale: 1.3, opacity: 0, duration: 0.5, ease: "mvState" }, 2.5);
  tl.fromTo(papel, { clipPath: "circle(0px at 50% 50%)" }, { clipPath: "circle(150vmax at 50% 50%)", duration: 0.9 }, 2.5);
  tl.to(capa, { "--intro-t": 0, duration: 0.5, ease: "mvState" }, 2.55);
  // 3,4 s: el papel ya lo cubre todo y es igual que el fondo de la web: se retira para dejar ver la portada.
  tl.set([papel, capa], { backgroundColor: "transparent", clipPath: "none" }, 3.4);
  tl.set(papel, { autoAlpha: 0 }, 3.4);
  // 3,2 s: el logo viaja a su sitio de wordmark.
  tl.to(logo, {
    x: () => (ruta = ruta ?? destino()).x,
    y: () => (ruta = ruta ?? destino()).y,
    scale: () => (ruta = ruta ?? destino()).escala,
    duration: 0.7,
    immediateRender: false,
  }, 3.2);
  // 3,6 s: entran el menú y el texto de la portada, escalonados.
  tl.fromTo(menu, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: DUR.enter, immediateRender: false }, 3.6);
  tl.add(avisarTexto, 3.6);
  // 3,9 s: el logo llega; el wordmark de la portada toma el relevo sin que se note.
  tl.add(() => {
    gsap.set(palabra, { opacity: 1 });
    palabra.setAttribute("data-revealed", "");
    gsap.set(logo, { autoAlpha: 0 });
  }, 3.9);
  tl.to({}, { duration: 0.05 }, 4.5);

  window.addEventListener("wheel", bloquear, { passive: false });
  window.addEventListener("touchmove", bloquear, { passive: false });
  window.addEventListener("keydown", bloquearTeclas);
  window.addEventListener("keydown", alTeclado);
  capa.addEventListener("pointerdown", terminar);

  return { skip: terminar };
}
