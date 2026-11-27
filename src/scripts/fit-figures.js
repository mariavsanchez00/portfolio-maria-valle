// Las cifras de resultado de las fichas se ajustan para que quepan en su caja sin partirse (cifras por un lado,
// textos por otro, todas del mismo tamaño dentro de cada bloque de resultados).

/** Reajusta el tamaño de todas las cifras `.res__n` de la página. */
export function fitFigures() {
  document.querySelectorAll(".results").forEach((grupo) => {
    [false, true].forEach((texto) => {
      const els = [...grupo.querySelectorAll(texto ? ".res__n.is-text" : ".res__n:not(.is-text)")];
      if (!els.length) return;
      els.forEach((e) => {
        e.style.fontSize = "";
      });
      let minimo = Infinity;
      els.forEach((e) => {
        const fs = parseFloat(getComputedStyle(e).fontSize);
        const disponible = e.clientWidth;
        const necesario = e.scrollWidth;
        if (necesario > disponible + 0.5) minimo = Math.min(minimo, Math.floor(((fs * disponible) / necesario) * 0.97));
      });
      if (minimo !== Infinity) {
        els.forEach((e) => {
          e.style.fontSize = `${minimo}px`;
        });
      }
    });
  });
}

/** Ajusta las cifras ahora, al cargarse las tipografías y al cambiar el tamaño de la ventana. */
export function initFitFigures() {
  fitFigures();
  document.fonts?.ready.then(fitFigures);
  let temporizador = 0;
  const alRedimensionar = () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(fitFigures, 120);
  };
  window.addEventListener("resize", alRedimensionar);
  return () => {
    clearTimeout(temporizador);
    window.removeEventListener("resize", alRedimensionar);
  };
}
