// Comprobación a mano de que navegar no deja nada colgado. Se pega entera en la consola del navegador con la
// vista previa abierta en la portada (`npm run build && npm run preview`, http://localhost:4321/) y se espera el informe.
//
// Hace diez veces el recorrido portada → (anillo de disciplinas) → Trabajo con filtro → ficha → (siguiente caso) →
// portada, pulsando
// enlaces de verdad (con el círculo de transición), y comprueba que:
//   - el número de disparadores de ScrollTrigger vuelve al de la portada recién cargada en cada regreso;
//   - nunca hay más de un temporizador de la ventanita del anillo a la vez, y no queda ninguno al salir;
//   - el idioma no cambia (ni siquiera un instante) con la navegación;
//   - el filtro de la dirección (`trabajo.html#web`) se aplica tras la navegación;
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

  // Temporizadores de 1700 ms (los de la ventanita): se cuentan los vivos y el máximo simultáneo.
  const vivos = new Set();
  let maximo = 0;
  const oSet = window.setInterval;
  const oClr = window.clearInterval;
  window.setInterval = function (fn, ms, ...resto) {
    const id = oSet.call(window, fn, ms, ...resto);
    if (ms === 1700) {
      vivos.add(id);
      maximo = Math.max(maximo, vivos.size);
    }
    return id;
  };
  window.clearInterval = function (id) {
    vivos.delete(id);
    return oClr.call(window, id);
  };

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

  const idioma = document.body.dataset.lang;
  const vigilarIdioma = new MutationObserver(() => {
    if (document.body.dataset.lang !== idioma) informe.idiomaCambio = true;
  });
  vigilarIdioma.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["data-lang"] });

  try {
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = "auto";
    informe.triggersPortada = await estable();
    for (let i = 1; i <= 10; i++) {
      // 1) En la portada se llega al anillo: la ventanita arranca su temporizador.
      const anillo = document.querySelector(".ring");
      const tramo = anillo.closest(".pin-spacer") ?? anillo;
      const arriba = tramo.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, Math.round(arriba + 0.3 * (tramo.getBoundingClientRect().height - innerHeight)));
      await hasta(() => anillo.querySelector(".ring__item.is-on") && vivos.size >= 1, "la ventanita del anillo", 4000);
      const temporizadoresEnElAnillo = vivos.size;
      const enlaceDisciplina = anillo.querySelector(".ring__item.is-on");
      const slug = enlaceDisciplina.getAttribute("href").split("#")[1];

      // 2) Del anillo a Trabajo con su filtro.
      enlaceDisciplina.click();
      await hasta(() => location.pathname.endsWith("trabajo.html") && document.querySelector(".filters"), "llegar a Trabajo");
      await estable();
      const filtro = document.querySelector(".filters .chip.is-active")?.dataset.f;
      const temporizadoresTrasSalir = vivos.size;

      // 3) De Trabajo a una ficha.
      document.querySelector(".grid .card:not([hidden])").click();
      await hasta(() => document.querySelector("article.case, article.cs"), "llegar a la ficha");
      const enFicha = await estable();
      const logoFicha = document.querySelector(".hdr")?.classList.contains("is-logo-hidden");

      // 3b) De un caso completo al siguiente («siguiente caso»): la escena anterior no deja disparadores.
      let enSiguiente = null;
      const siguiente = document.querySelector(".case-next");
      if (siguiente) {
        const destino = new URL(siguiente.href).pathname;
        siguiente.click();
        await hasta(() => location.pathname === destino && document.querySelector("article.cs"), "llegar al siguiente caso");
        enSiguiente = await estable();
      }

      // 4) De la ficha a la portada.
      document.querySelector(".hdr__logo")?.click();
      await hasta(() => enPortada() && document.querySelector(".work"), "volver a la portada");
      const regreso = await estable();
      informe.vueltas.push({
        vuelta: i,
        temporizadoresEnElAnillo,
        filtro: `${filtro} (esperado ${slug})`,
        filtroOk: filtro === slug,
        temporizadoresTrasSalir,
        triggersFicha: enFicha,
        triggersSiguiente: enSiguiente,
        triggersPortada: regreso,
        logoOcultoEnFicha: logoFicha,
        logoOcultoEnPortada: document.querySelector(".hdr")?.classList.contains("is-logo-hidden"),
        velo: velo(),
        idioma: document.body.dataset.lang,
      });
    }
  } catch (e) {
    informe.errores.push(String(e));
  } finally {
    vigilarIdioma.disconnect();
    window.setInterval = oSet;
    window.clearInterval = oClr;
  }

  informe.maximoTemporizadoresSimultaneos = maximo;
  informe.ok =
    !informe.errores.length &&
    !informe.idiomaCambio &&
    maximo === 1 &&
    informe.vueltas.length === 10 &&
    informe.vueltas.every(
      (v) =>
        v.triggersPortada === informe.triggersPortada &&
        v.triggersSiguiente === informe.vueltas[0].triggersSiguiente &&
        v.temporizadoresEnElAnillo === 1 &&
        v.temporizadoresTrasSalir === 0 &&
        v.filtroOk &&
        v.logoOcultoEnFicha === false &&
        v.logoOcultoEnPortada === true &&
        v.velo === "hidden" &&
        v.idioma === idioma,
    );
  console.log(JSON.stringify(informe, null, 1));
  return informe;
})();
