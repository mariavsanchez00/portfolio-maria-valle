// Arranque de la web (punto de entrada de Base.astro). Registra GSAP y pone en marcha lo que ya existe;
// la tarea de ciclo de vida lo sustituirá por montar/desmontar en cada navegación.

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { registerEases } from "./motion.js";
import { initTone } from "./tone.js";
import { initMotionToggle } from "./motion-toggle.js";
import { initCursor } from "./cursor.js";
import { initLenis } from "./lenis.js";

gsap.registerPlugin(ScrollTrigger);
registerEases(gsap, CustomEase);
initMotionToggle();
initLenis(gsap, ScrollTrigger);
initCursor();
initTone(gsap, ScrollTrigger);
