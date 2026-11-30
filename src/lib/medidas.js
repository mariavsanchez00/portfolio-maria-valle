// Ancho y alto de una imagen de public/ leyendo su cabecera (WebP o PNG), sin dependencias. Lo usa CasePage.astro
// para dar a cada pieza su proporción real y no recortarla. La ruta es la que se publica: "assets/...".
import { readFileSync } from "node:fs";
import { join } from "node:path";

/** { ancho, alto } en píxeles de `public/<ruta>`. Lanza un error si el formato no es WebP, PNG ni MP4. */
export function medidas(ruta) {
  const b = readFileSync(join(process.cwd(), "public", ruta));
  if (b.toString("ascii", 1, 4) === "PNG") return { ancho: b.readUInt32BE(16), alto: b.readUInt32BE(20) };
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const tipo = b.toString("ascii", 12, 16);
    if (tipo === "VP8X") return { ancho: 1 + b.readUIntLE(24, 3), alto: 1 + b.readUIntLE(27, 3) };
    if (tipo === "VP8 ") return { ancho: b.readUInt16LE(26) & 0x3fff, alto: b.readUInt16LE(28) & 0x3fff };
    if (tipo === "VP8L") {
      const [b0, b1, b2, b3] = b.subarray(21, 25);
      return { ancho: 1 + (((b1 & 0x3f) << 8) | b0), alto: 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6)) };
    }
  }
  // MP4: la primera pista con tamaño (caja tkhd); ancho y alto en coma fija 16.16 al final de la caja.
  if (b.toString("ascii", 4, 8) === "ftyp") {
    for (let i = b.indexOf("tkhd"); i !== -1; i = b.indexOf("tkhd", i + 4)) {
      const off = i + 4 + (b[i + 4] === 1 ? 88 : 76);
      const ancho = Math.round(b.readUInt32BE(off) / 65536);
      const alto = Math.round(b.readUInt32BE(off + 4) / 65536);
      if (ancho && alto) return { ancho, alto };
    }
  }
  throw new Error(`medidas: formato desconocido en ${ruta}`);
}
