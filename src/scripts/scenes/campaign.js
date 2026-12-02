// Campaña en una pantalla (CampaignScene.astro): con movimiento completo la sección se ancla y el scroll recorre la
// pista en horizontal. Cada elemento entra al acercarse por la derecha: las creatividades se destapan de abajo arriba
// con un leve zoom, las frases suben palabra a palabra y las cifras cuentan. Con movimiento reducido o sin JavaScript
// es una fila con scroll horizontal (campaign.css).

import { readMotionMode } from "../motion.js";
import { countText } from "../reveal.js";

/** Envuelve cada palabra de `el` en una máscara para que suba; devuelve las palabras y cómo deshacerlo. */
function partirPalabras(el) {
  const original = el.innerHTML;
  const palabras = [];
  for (const span of el.querySelectorAll(":scope > span[lang]")) {
    span.innerHTML = span.textContent
      .split(/(\s+)/)
      .map((t) => (/^\s+$/.test(t) || !t ? t : `<span class="camp__w"><span>${t}</span></span>`))
      .join("");
    palabras.push(...span.querySelectorAll(".camp__w > span"));
  }
  return { palabras, deshacer: () => (el.innerHTML = original) };
}

/** Pone en marcha la escena. Devuelve la función que lo deshace. */
export function initCampaign(gsap, ScrollTrigger) {
  const seccion = document.querySelector(".camp");
  if (!seccion) return () => {};
  const pin = seccion.querySelector(".camp__pin");
  const pista = seccion.querySelector(".camp__track");
  const raiz = document.documentElement;
  const completo = () => (raiz.dataset.motion ?? readMotionMode()) === "full";

  const anclar = () => {
    seccion.classList.add("is-live");
    const recorrido = () => Math.max(1, pista.scrollWidth - pin.clientWidth);
    const mover = gsap.to(pista, {
      x: () => -recorrido(),
      ease: "none",
      scrollTrigger: {
        trigger: seccion,
        start: "top top",
        end: () => `+=${recorrido()}`,
        pin: true,
        anticipatePin: 1,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (s) => seccion.style.setProperty("--p", s.progress.toFixed(4)),
      },
    });
    const entrada = (el) => ({ trigger: el, containerAnimation: mover, start: "left 95%", end: "left 55%", scrub: 0.5 });
    const deshacer = [];

    for (const el of seccion.querySelectorAll(".camp__media")) {
      gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)", rotate: 2 }, { clipPath: "inset(0% 0% 0% 0%)", rotate: 0, ease: "power2.out", scrollTrigger: entrada(el) });
      const dentro = el.querySelectorAll("img, video");
      gsap.fromTo(dentro, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: entrada(el) });
      deshacer.push(() => gsap.set([el, ...dentro], { clearProps: "clipPath,rotate,scale,transform" }));
    }
    for (const el of seccion.querySelectorAll(".camp__texto")) {
      const { palabras, deshacer: volver } = partirPalabras(el);
      gsap.fromTo(palabras, { yPercent: 110 }, { yPercent: 0, stagger: 0.08, ease: "power3.out", scrollTrigger: entrada(el) });
      deshacer.push(volver);
    }
    for (const el of seccion.querySelectorAll(".camp__cifra")) {
      const spans = [...el.querySelectorAll(".camp__n > span[lang]")].map((s) => ({ s, txt: s.textContent, lang: s.getAttribute("lang") }));
      const contar = (p) => spans.forEach(({ s, txt, lang }) => (s.textContent = countText(txt, p, lang)));
      ScrollTrigger.create({ ...entrada(el), onUpdate: (st) => contar(st.progress), onRefresh: (st) => contar(st.progress) });
      gsap.fromTo(el.querySelector(".camp__l"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, ease: "power2.out", scrollTrigger: entrada(el) });
      deshacer.push(() => spans.forEach(({ s, txt }) => (s.textContent = txt)));
    }

    return () => {
      // matchMedia revierte los tweens y disparadores creados aquí; queda devolver el texto y el estado.
      deshacer.forEach((f) => f());
      seccion.classList.remove("is-live");
      seccion.style.removeProperty("--p");
    };
  };

  const mm = gsap.matchMedia();
  const montar = () => mm.add("all", () => (completo() ? anclar() : undefined));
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
