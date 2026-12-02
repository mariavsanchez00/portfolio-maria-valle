// Punto de entrada de la web (Base.astro). Se ejecuta una sola vez por visita; con ClientRouter las páginas cambian sin
// recargar, así que lo que depende del contenido de cada página se registra con `mount` (lifecycle.js) y lo que
// vive entre páginas (cursor, scroll suave, velo de transición, cabecera, idioma) se pone en marcha aquí, una vez.

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { readMotionMode, registerEases } from "./motion.js";
import { esPrimeraCarga, mount, onMounted } from "./lifecycle.js";
import { initHeader } from "./header.js";
import { initLang } from "./lang.js";
import { initTransitions } from "./transitions.js";
import { initLenis } from "./lenis.js";
import { initCursor } from "./cursor.js";
import { initMotionToggle } from "./motion-toggle.js";
import { initTone } from "./tone.js";
import { initReveals } from "./reveal.js";
import { initVideos } from "./videos.js";
import { initLightbox } from "./lightbox.js";
import { initFitFigures } from "./fit-figures.js";
import { initLiveFrames } from "./live-frames.js";
import { initCarousels } from "./carousels.js";
import { initToolsMarquee } from "./tools-marquee.js";
import { playIntro, shouldPlayIntro } from "./intro.js";
import { dockLogo } from "./header-logo.js";
import { initWorkGallery } from "./scenes/work-gallery.js";
import { initCasePage } from "./scenes/case-page.js";
import { initBox3D } from "./scenes/box3d.js";
import { initManual3D } from "./scenes/manual3d.js";
import { initWebShow } from "./scenes/webshow.js";
import { initCampaign } from "./scenes/campaign.js";
import { initBrandChain } from "./scenes/brand-chain.js";
import { initArchivePeek } from "./scenes/archive-peek.js";
import { initAbout } from "./scenes/about.js";

gsap.registerPlugin(ScrollTrigger);
registerEases(gsap, CustomEase);

// ---- una vez por visita: lo que persiste entre páginas
// Analítica de Vercel (sin cookies): se carga una sola vez. Con una etiqueta fija en cada página, el router la volvería
// a pedir en cada navegación; las vistas siguientes las notifica lifecycle.js.
const analitica = document.createElement("script");
analitica.defer = true;
analitica.src = "/_vercel/insights/script.js";
document.head.append(analitica);
initHeader();
initLang();
initTransitions(gsap);
initLenis(gsap, ScrollTrigger);
initCursor();

// ---- en cada página (el orden importa: las escenas ancladas se crean de arriba abajo)
mount(() => initMotionToggle());
mount(() => initTone(gsap, ScrollTrigger));
mount(() => initReveals(gsap, ScrollTrigger)); // antes de la entrada: así oye su aviso
mount(() => initArchivePeek());
mount(() => initVideos());
mount(() => initLightbox());
mount(() => initFitFigures());
mount(() => initLiveFrames());
mount(() => initCarousels());
mount(() => initToolsMarquee());
mount(() => initWorkGallery(gsap, ScrollTrigger));
mount(() => initWebShow(gsap, ScrollTrigger)); // antes de las piezas: va encima de ellas en la página
mount(() => initCasePage(gsap, ScrollTrigger));
mount(() => initCampaign(gsap, ScrollTrigger));
mount(() => initManual3D(gsap, ScrollTrigger)); // después de las piezas: su anclaje va debajo
mount(() => initBox3D(gsap, ScrollTrigger));
mount(() => initBrandChain(gsap, ScrollTrigger));
mount(() => initAbout(gsap, ScrollTrigger));

// Entrada de la portada: solo en la primera carga del documento (nunca tras una navegación dentro de la web) y solo si
// el script de la cabecera ya puso `mv-intro`; aquí se confirma con la misma regla.
mount(() => {
  const raiz = document.documentElement;
  let visto = false;
  try {
    visto = sessionStorage.getItem("mv-intro") !== null;
  } catch {
    visto = true; // sin almacenamiento no se puede recordar: mejor no repetirla en cada carga
  }
  if (esPrimeraCarga() && raiz.classList.contains("mv-intro") && shouldPlayIntro({ pathname: location.pathname, seen: visto, mode: readMotionMode() })) {
    return playIntro(gsap, { onDone: () => ScrollTrigger.refresh() }).skip;
  }
  raiz.classList.remove("mv-intro");
  document.getElementById("intro")?.remove();
  return undefined;
});

// El wordmark de la portada se acopla a la cabecera con el scroll. Si falla, el logo de la cabecera se queda a la vista.
mount(() => {
  try {
    return dockLogo(gsap, ScrollTrigger);
  } catch {
    document.querySelector(".hdr")?.classList.remove("is-logo-hidden");
    return undefined;
  }
});

// Con todas las escenas montadas se recalcula la posición de cada disparador.
onMounted(() => ScrollTrigger.refresh());

// Para comprobar a mano que navegar no deja nada colgado (tests/browser/navigation-check.js).
window.__mv = { triggers: () => ScrollTrigger.getAll().length };
