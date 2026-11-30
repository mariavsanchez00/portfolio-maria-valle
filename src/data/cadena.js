// «Así llevo una marca» (BrandChain.astro): las piezas elegidas a mano para algunas fases. Las fases que no salen
// aquí se rellenan solas con las piezas de los casos destacados (piezasDeLaCadena, scenes/brand-chain.js).
// Las imágenes de public/assets/cadena/ están hechas a 3:4, la proporción de la casilla, para que no se corte nada.
import { CASOS } from "./casos.js";

const t = (es, en) => ({ es, en });
const nombre = (slug) => {
  const n = CASOS.find((c) => c.slug === slug).nombre;
  return typeof n === "string" ? t(n, n) : n;
};
const pieza = (fase, slug, imagen, pie) => {
  const n = nombre(slug);
  return { fase, slug, imagen, alt: t(`${n.es} · ${pie.es}`, `${n.en} · ${pie.en}`) };
};

export const ELEGIDAS_CADENA = {
  idea: [
    pieza("idea", "kroma-living", "assets/logofolio/kroma-brand-film-poster.webp", t("Brand film", "Brand film")),
    pieza("idea", "arraygo", "assets/cadena/arraygo-film.webp", t("Brand film", "Brand film")),
  ],
  identidad: [
    pieza("identidad", "kroma-living", "assets/cadena/kroma-iso.webp", t("Isotipo", "Symbol")),
    pieza("identidad", "melendo", "assets/cadena/melendo-logo.webp", t("Isotipo", "Symbol")),
  ],
  papel: [
    pieza("papel", "kroma-living", "assets/logofolio/kroma-bb-aplicaciones.webp", t("Manual de 32 páginas", "32-page brand book")),
    pieza("papel", "arraygo", "assets/cadena/arraygo-papeleria.webp", t("Papelería", "Stationery")),
  ],
  web: [
    pieza("web", "residencial-bora", "assets/bora/email-cine.webp", t("Email", "Email")),
    pieza("web", "la-nucia-one", "assets/cadena/nucia-movil.webp", t("Web en móvil", "Mobile website")),
  ],
};
