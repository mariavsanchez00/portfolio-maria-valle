// Script en línea mínimo de la cabecera de la portada. Se ejecuta antes de pintar y pone `mv-intro` en <html> solo
// cuando toca la entrada: así la capa de la entrada existe únicamente si hay JavaScript, y no hay un destello de
// portada antes de que empiece. Repite la regla de `shouldPlayIntro` (intro.js); un test comprueba que no se desvía.
// Si el script de la entrada nunca llega a ejecutarse, el temporizador de seguridad quita la clase y la web queda a la vista.
export const introGuard = `(function(){try{var h=document.documentElement,p=location.pathname;if((p==="/"||p==="/index.html")&&!sessionStorage.getItem("mv-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&localStorage.getItem("mv-motion")!=="pause"){h.classList.add("mv-intro");setTimeout(function(){h.classList.remove("mv-intro")},9000)}}catch(e){}})();`;
