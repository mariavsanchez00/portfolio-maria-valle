// Script de un solo uso (casos y recorrido, tarea 8): en las fichas del archivo, la miga pasa a «Trabajo / Más
// trabajo» y el bloque anterior/siguiente recorre solo el archivo, en bucle. Se ejecuta desde la raíz del proyecto:
//   node scripts/migracion/archivo-en-bucle.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { archivo, siguiente, anterior } from "../../src/data/casos.js";

const miga =
  '<nav class="crumbs" aria-label="Ruta"><a href="trabajo.html"><span lang="es">Trabajo</span><span lang="en">Work</span></a><span>/</span><a href="trabajo.html#mas-trabajo"><span lang="es">Más trabajo</span><span lang="en">More work</span></a></nav>';

const enlace = (clase, caso) => {
  const flecha = clase === "prev" ? ['<span lang="es">← Anterior</span><span lang="en">← Previous</span>'] : ['<span lang="es">Siguiente →</span><span lang="en">Next →</span>'];
  return `<a class="${clase}" href="${caso.slug}.html" data-reveal="fade"><figure class="m" style="background:${caso.colores.fondo}"><img src="${caso.portada.src}" alt="" loading="lazy" style="object-position:${caso.portada.posicion}"></figure><div><small>${flecha[0]}</small><b>${caso.nombre}</b></div></a>`;
};

for (const caso of archivo()) {
  const ruta = `src/content/pages/${caso.slug}.html`;
  let html = readFileSync(ruta, "utf8");
  const antes = html;
  html = html.replace(/<nav class="crumbs"[\s\S]*?<\/nav>/, miga);
  html = html.replace(/<nav class="wrap pn"[\s\S]*?<\/nav>/, `<nav class="wrap pn" aria-label="Proyectos">${enlace("prev", anterior(caso.slug))}${enlace("next", siguiente(caso.slug))}</nav>`);
  if (html === antes) throw new Error(`${ruta}: no se ha cambiado nada`);
  writeFileSync(ruta, html);
  console.log(`${caso.slug}: ← ${anterior(caso.slug).slug} · → ${siguiente(caso.slug).slug}`);
}
