const luminancia = (hex) => {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** Relación de contraste WCAG entre dos colores `#RRGGBB`. */
export function contraste(a, b) {
  const [claro, oscuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (oscuro + 0.05);
}

/** Igual que `color-mix(in srgb, a (1-pb), b pb)`: mezcla `#RRGGBB` componente a componente. */
export function mezclar(a, b, pb) {
  const par = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [ca, cb] = [par(a), par(b)];
  return "#" + ca.map((v, i) => Math.round(v * (1 - pb) + cb[i] * pb).toString(16).padStart(2, "0")).join("");
}
