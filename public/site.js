// Arranque temprano: corre síncrono al final del <body>, antes del primer pintado. Todo lo demás vive en los
// módulos de src/scripts/ (punto de entrada: boot.js).
(function () {
  "use strict";
  var h = document.documentElement;
  // Con JavaScript, lo que espera su aparición se esconde (ver motion.css); sin él, todo se ve.
  h.classList.add("mvjs");
  // Red de seguridad: si los módulos no llegan a arrancar (mv-ready), nada se queda oculto esperando una animación.
  setTimeout(function () { if (!h.classList.contains("mv-ready")) h.classList.add("mv-failed"); }, 5000);
  // Modo de movimiento: reducido si el sistema lo pide o si la visitante pulsó «Pausar movimiento» (mv-motion = pause).
  // Misma regla que src/scripts/motion.js; el resultado vive en <html data-motion="reduced|full">.
  var reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try { if (localStorage.getItem("mv-motion") === "pause") reducido = true; } catch (e) {}
  h.dataset.motion = reducido ? "reduced" : "full";
  // Idioma guardado, aplicado antes de pintar para que no parpadee el otro (el resto lo hace src/scripts/lang.js).
  var lang = "es";
  try { lang = localStorage.getItem("mv-lang") || "es"; } catch (e) {}
  document.body.dataset.lang = lang;
  h.lang = lang;
})();
