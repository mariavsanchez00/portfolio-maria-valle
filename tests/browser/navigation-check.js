// Comprobación a mano de que navegar no deja nada colgado. Se pega entera en la consola del navegador con la
// vista previa abierta en la portada (`npm run build && npm run preview`, http://localhost:4321/) y se espera el informe.
//
// Hace diez veces el recorrido portada → «Así llevo una marca» (una pieza de la fase activa) → su caso → siguiente
// caso → Trabajo → una fila del archivo (si existe) → portada, pulsando enlaces de verdad (con el círculo de
// transición), y comprueba que:
//   - el número de disparadores de ScrollTrigger vuelve al de la portada recién cargada en cada regreso, y cada
//     página da siempre el mismo número cada vez que se visita;
//   - el idioma no cambia (ni siquiera un instante) con la navegación;
//   - la cabecera conserva el logo coherente (oculto en la portada, visible en las demás páginas) y el velo acaba cerrado.
(async () => {
  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
  const hasta = async (condicion, etiqueta, max = 8000) => {
    const t0 = performance.now();
    while (!condicion()) {
      if (performance.now() - t0 > max) throw new Error(`tiempo agotado esperando: ${etiqueta}`);
      await esperar(50);
    }
  };
  const triggers = () => window.__mv.triggers();
  const velo = () => getComputedStyle(document.getElementById("veil")).visibility;
  const informe = { vueltas: [], idiomaCambio: false, errores: [] };
  const enPortada = () => location.pathname === "/" || location.pathname.endsWith("/index.html");
  // El número de disparadores se da por bueno cuando no cambia durante medio segundo y el velo está cerrado.
  const estable = async () => {
    let previo = -1;
    for (let i = 0; i < 40; i++) {
      await esperar(250);
      const ahora = triggers();
      if (ahora === previo && velo() === "hidden") return ahora;
      previo = ahora;
    }
    return triggers();
  };
  // Cada página distinta tiene su número de disparadores (uno por aparición): se exige que cada una dé siempre el mismo.
  const porRuta = {};
  const ir = async (enlace, condicion, etiqueta) => {
    enlace.click();
    await hasta(condicion, etiqueta);
    const n = await estable();
    (porRuta[location.pathname] ??= new Set()).add(n);
    return n;
  };

  const idioma = document.body.dataset.lang;
  const vigilarIdioma = new MutationObserver(() => {
    if (document.body.dataset.lang !== idioma) informe.idiomaCambio = true;
  });
  vigilarIdioma.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["data-lang"] });
  const logoOculto = () => document.querySelector(".hdr")?.classList.contains("is-logo-hidden");

  try {
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = "auto";
    informe.triggersPortada = await estable();
    for (let i = 1; i <= 10; i++) {
      // 1) En la portada se llega a la cadena y se pulsa una pieza de la fase activa (o una miniatura de la lista).
      const cadena = document.querySelector(".chain");
      const tramo = cadena.closest(".pin-spacer") ?? cadena;
      const arriba = tramo.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, Math.round(arriba + ((i % 6) / 6 + 0.05) * Math.max(0, tramo.getBoundingClientRect().height - innerHeight)));
      await esperar(400);
      const pieza = cadena.querySelector(".chain__tile.is-on") ?? cadena.querySelector(".chain__thumbs a");
      const caso = new URL(pieza.href).pathname;
      const enCaso = await ir(pieza, () => location.pathname === caso && document.querySelector("article.cs"), "llegar al caso");
      const logoCaso = logoOculto();

      // 2) Del caso al siguiente.
      const siguiente = document.querySelector(".case-next");
      const destino = new URL(siguiente.href).pathname;
      const enSiguiente = await ir(siguiente, () => location.pathname === destino && document.querySelector("article.cs"), "llegar al siguiente caso");

      // 3) A Trabajo desde la cabecera y, si hay archivo, a una de sus fichas.
      const enTrabajo = await ir(document.querySelector('.hdr a[href$="trabajo.html"]'), () => location.pathname.endsWith("trabajo.html"), "llegar a Trabajo");
      let enArchivo = null;
      const fila = document.querySelectorAll(".archive__row")[i % 8];
      if (fila) {
        const ficha = new URL(fila.href).pathname;
        enArchivo = await ir(fila, () => location.pathname === ficha && document.querySelector("article.case"), "llegar a la ficha del archivo");
      }

      // 4) A la portada por el logo.
      const regreso = await ir(document.querySelector(".hdr__logo"), () => enPortada() && document.querySelector(".chain"), "volver a la portada");
      informe.vueltas.push({
        vuelta: i,
        caso,
        triggersCaso: enCaso,
        triggersSiguiente: enSiguiente,
        triggersTrabajo: enTrabajo,
        triggersArchivo: enArchivo,
        triggersPortada: regreso,
        logoOcultoEnCaso: logoCaso,
        logoOcultoEnPortada: logoOculto(),
        velo: velo(),
        idioma: document.body.dataset.lang,
      });
    }
  } catch (e) {
    informe.errores.push(String(e));
  } finally {
    vigilarIdioma.disconnect();
  }
  informe.disparadoresPorRuta = Object.fromEntries(Object.entries(porRuta).map(([r, v]) => [r, [...v]]));
  informe.ok =
    !informe.errores.length &&
    !informe.idiomaCambio &&
    informe.vueltas.length === 10 &&
    Object.values(porRuta).every((v) => v.size === 1) &&
    informe.vueltas.every(
      (v) =>
        v.triggersPortada === informe.triggersPortada &&
        v.logoOcultoEnCaso === false &&
        v.logoOcultoEnPortada === true &&
        v.velo === "hidden" &&
        v.idioma === idioma,
    );
  console.log(JSON.stringify(informe, null, 1));
  return informe;
})();
