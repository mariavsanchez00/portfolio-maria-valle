// La portada y Trabajo siguen siendo HTML en bruto; donde va un componente generado con datos, el HTML lleva un
// marcador `<!-- slot:nombre -->`. `partirPorSlots` corta por esos marcadores para intercalar los componentes.

const MARCADOR = /<!--\s*slot:([\w-]+)\s*-->/g;

/**
 * Corta `html` por los marcadores. `antes` es lo que va antes del primero; `slots[nombre]` es lo que va después
 * de cada marcador hasta el siguiente. Falla si falta alguno de `nombres` o si un marcador se repite.
 */
export function partirPorSlots(html, nombres = []) {
  const partes = html.split(MARCADOR);
  const antes = partes[0];
  const slots = {};
  for (let i = 1; i < partes.length; i += 2) {
    const nombre = partes[i];
    if (nombre in slots) throw new Error(`El marcador «slot:${nombre}» está repetido`);
    slots[nombre] = partes[i + 1];
  }
  for (const n of nombres) if (!(n in slots)) throw new Error(`Falta el marcador «slot:${n}»`);
  return { antes, slots };
}
