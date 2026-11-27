// Sistema de apariciones: una sola forma de entrar para todos los textos, imágenes y cifras, con los tokens de
// motion.js. `data-reveal`: «lines» (texto con máscara que sube), «clip» (imagen o vídeo que se destapa),
// «count» (cifras que cuentan) y «fade» (bloques sueltos). Sin script, con movimiento reducido o si algo falla,
// todo es visible (ver motion.css).

import { SplitText } from "gsap/SplitText";
import { DUR, readMotionMode } from "./motion.js";

/** De 0 a `target` según `progress` (0 a 1, se limita), redondeado a `decimals` decimales. */
export function countValue(target, progress, decimals = 0) {
  const p = Math.min(1, Math.max(0, progress));
  const f = 10 ** decimals;
  return Math.round(target * p * f) / f;
}

const SEPARADORES = {
  es: { miles: ".", decimal: ",", numero: /\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g },
  en: { miles: ",", decimal: ".", numero: /\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g },
};

const conMiles = (n, sep) => n.replace(/\B(?=(\d{3})+(?!\d))/g, sep);

/**
 * Cuenta todos los números de `texto` (`+4.000 km`, `4 + 1`, `5–10`, `4,9 / 5`) según `progress` y deja el resto
 * como está. Respeta los miles y los decimales de cada idioma y el número de decimales de cada cifra.
 */
export function countText(texto, progress, lang = "es") {
  const { miles, decimal, numero } = SEPARADORES[lang === "en" ? "en" : "es"];
  const tieneMiles = new RegExp(`^\\d{1,3}(?:\\${miles}\\d{3})+`);
  return texto.replace(numero, (token) => {
    const [entera, fraccion = ""] = token.split(decimal);
    const valor = Number(`${entera.split(miles).join("")}${fraccion ? `.${fraccion}` : ""}`);
    const [e, f = ""] = countValue(valor, progress, fraccion.length).toFixed(fraccion.length).split(".");
    return (tieneMiles.test(token) ? conMiles(e, miles) : e) + (f ? decimal + f : "");
  });
}

/**
 * Aplica `[data-reveal]` con ScrollTrigger. Devuelve la función que lo deshace.
 * Los elementos de la portada esperan al evento `mv:intro-reveal` si la entrada está en marcha.
 */
export function initReveals(gsap, ScrollTrigger) {
  const raiz = document.documentElement;
  const reducido = () => (raiz.dataset.motion ?? readMotionMode()) === "reduced";
  const listo = document.fonts?.ready ?? Promise.resolve();
  const triggers = [];
  const esperandoEntrada = [];
  const pendientes = new Set();

  // Estado final: lo fija el atributo (CSS), no estilos en línea.
  const terminado = (el) => {
    pendientes.delete(el);
    el.setAttribute("data-revealed", "");
    gsap.set(el, { clearProps: "opacity,transform,clipPath" });
  };

  const animar = (el, retraso = 0) => {
    if (el.hasAttribute("data-revealed")) return;
    if (reducido()) return terminado(el);
    const comun = { duration: DUR.enter, ease: "mvEnter", delay: retraso };
    switch (el.dataset.reveal) {
      case "lines":
        listo.then(() => {
          gsap.set(el, { opacity: 1 });
          const trozos = SplitText.create(el, { type: "lines", mask: "lines" });
          gsap.from(trozos.lines, { ...comun, yPercent: 110, stagger: DUR.stagger, onComplete: () => { trozos.revert(); terminado(el); } });
        });
        break;
      case "clip":
        gsap.fromTo(el, { opacity: 1, clipPath: "inset(0 0 100% 0)" }, { ...comun, duration: DUR.enter * 1.25, clipPath: "inset(0 0 0% 0)", onComplete: () => terminado(el) });
        break;
      case "count": {
        const original = el.textContent;
        const lang = el.closest("[lang]")?.getAttribute("lang") ?? document.body.dataset.lang ?? "es";
        const avance = { p: 0 };
        el.textContent = countText(original, 0, lang);
        gsap.set(el, { opacity: 1 });
        gsap.to(avance, {
          p: 1,
          duration: 1.6,
          ease: "power2.out",
          delay: retraso,
          onUpdate: () => { el.textContent = countText(original, avance.p, lang); },
          onComplete: () => { el.textContent = original; terminado(el); },
        });
        break;
      }
      default:
        gsap.fromTo(el, { opacity: 0, y: 24 }, { ...comun, opacity: 1, y: 0, onComplete: () => terminado(el) });
    }
  };

  const entrarTodo = () => esperandoEntrada.splice(0).forEach((el, i) => animar(el, i * DUR.stagger * 2));
  const alAcabarLaEntrada = () => entrarTodo();

  const enEntrada = raiz.classList.contains("mv-intro");
  const visibles = [];
  for (const el of document.querySelectorAll("[data-reveal]:not([data-revealed])")) {
    pendientes.add(el);
    // Texto en el otro idioma: no se ve ahora; cuando se muestre ya estará en su estado final.
    if (!el.getClientRects().length) terminado(el);
    else if (enEntrada && el.closest(".hero")) esperandoEntrada.push(el);
    else visibles.push(el);
  }

  if (!reducido() && visibles.length) {
    triggers.push(
      ...ScrollTrigger.batch(visibles, {
        start: "top 88%",
        once: true,
        onEnter: (lote) => lote.forEach((el, i) => animar(el, i * DUR.stagger)),
      }),
    );
  } else visibles.forEach(terminado);

  let temporizador = 0;
  if (esperandoEntrada.length) {
    document.addEventListener("mv:intro-reveal", alAcabarLaEntrada, { once: true });
    temporizador = window.setTimeout(entrarTodo, 9500); // por si la entrada nunca llega a avisar
  }

  const alCambiarModo = () => {
    if (!reducido()) return;
    triggers.splice(0).forEach((t) => t.kill());
    gsap.killTweensOf([...pendientes]);
    [...pendientes].forEach(terminado);
  };
  document.addEventListener("mv:motion", alCambiarModo);
  // Un filtro cambia la altura de la página: lo que aún no ha entrado vuelve a medirse.
  const alCambiarLaDisposicion = () => ScrollTrigger.refresh();
  document.addEventListener("mv:layout", alCambiarLaDisposicion);

  raiz.classList.add("mv-ready");

  return () => {
    triggers.forEach((t) => t.kill());
    clearTimeout(temporizador);
    document.removeEventListener("mv:intro-reveal", alAcabarLaEntrada);
    document.removeEventListener("mv:motion", alCambiarModo);
    document.removeEventListener("mv:layout", alCambiarLaDisposicion);
  };
}
