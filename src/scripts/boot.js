// Arranque de la web (punto de entrada de Base.astro). Registra GSAP y pone en marcha lo que ya existe;
// la tarea de ciclo de vida lo sustituirá por montar/desmontar en cada navegación.

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { readMotionMode, registerEases } from "./motion.js";
import { initTone } from "./tone.js";
import { initMotionToggle } from "./motion-toggle.js";
import { initCursor } from "./cursor.js";
import { initLenis } from "./lenis.js";
import { playIntro, shouldPlayIntro } from "./intro.js";
import { dockLogo } from "./header-logo.js";
import { initReveals } from "./reveal.js";
import { initWorkGallery } from "./scenes/work-gallery.js";
import { initDisciplineRing } from "./scenes/discipline-ring.js";
import { initAbout } from "./scenes/about.js";

gsap.registerPlugin(ScrollTrigger);
registerEases(gsap, CustomEase);
initMotionToggle();
initLenis(gsap, ScrollTrigger);
initCursor();
initTone(gsap, ScrollTrigger);
initReveals(gsap, ScrollTrigger); // antes de la entrada: así oye su aviso
initWorkGallery(gsap, ScrollTrigger);
initDisciplineRing(gsap, ScrollTrigger);
initAbout(gsap, ScrollTrigger);

// Entrada de la portada: el script de la cabecera ya puso `mv-intro` si tocaba; aquí se confirma con la misma regla.
const raiz = document.documentElement;
let visto = false;
try {
  visto = sessionStorage.getItem("mv-intro") !== null;
} catch {
  visto = true; // sin almacenamiento no se puede recordar: mejor no repetirla en cada carga
}
if (raiz.classList.contains("mv-intro") && shouldPlayIntro({ pathname: location.pathname, seen: visto, mode: readMotionMode() })) {
  playIntro(gsap, { onDone: () => ScrollTrigger.refresh() });
} else {
  raiz.classList.remove("mv-intro");
  document.getElementById("intro")?.remove();
}

// El wordmark de la portada se acopla a la cabecera con el scroll. Si falla, el logo de la cabecera se queda a la vista.
try {
  dockLogo(gsap, ScrollTrigger);
} catch {
  document.querySelector(".hdr")?.classList.remove("is-logo-hidden");
}
