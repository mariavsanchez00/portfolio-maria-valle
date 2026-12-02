// Script de un solo uso (campañas en una pantalla): escribe src/content/campanas/<slug>.js con la secuencia de la
// escena horizontal (CampaignScene.astro) y deja en la ficha solo la miga, el marcador <!-- slot:campana -->, el
// anterior/siguiente y el contacto. Piezas, textos alternativos, datos y cifras salen de la ficha actual; las frases
// cortas y las cifras de Valldaura y Únio (recuentos de lo que dicen sus textos) se escriben aquí.
// Se ejecuta desde la raíz del proyecto: node scripts/migracion/campanas.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const T = (es, en) => ["t", es, en];
const C = (es, en, les, len) => ["c", es, en, les, len];
const P = (src) => ["p", src];
const V = "v"; // el vídeo de presentación de la portada

const SECUENCIAS = {
  "yugo-la-cartuja": [
    V,
    T("Dos meses. Una campaña casi cada semana.", "Two months. A campaign almost every week."),
    P("assets/yugo/promo-junio.webp"), P("assets/yugo/open-day-04jul.webp"), P("assets/yugo/open-day-17jul.webp"),
    C("1.036", "1,036", "leads captados en la campaña paid", "leads captured by the paid campaign"),
    P("assets/yugo/promo-flashweek-1.webp"), P("assets/yugo/promo-flashweek-2.webp"),
    T("La landing cambiaba con cada promoción.", "The landing page changed with every promotion."),
    P("assets/yugo/reel-musica.mp4"), P("assets/yugo/reel-resenas.mp4"),
    C("4,90 €", "€4.90", "coste medio por lead", "average cost per lead"),
    P("assets/yugo/email-visita-reserva-gana.webp"), P("assets/yugo/landing-final.webp"),
    C("66 %", "66%", "de ocupación, partiendo de un 50 %", "occupancy, up from 50%"),
  ],
  "residencial-gregal": [
    T("Un solo objetivo por página.", "One goal per page."),
    P("assets/gregal/ad-vertical-comodidades.webp"),
    C("81", "81", "leads captados", "leads captured"),
    T("Anuncio y landing, la misma pieza.", "Ad and landing page, one and the same."),
    P("assets/gregal/ad-video.mp4"),
    C("6,15 %", "6.15%", "de tasa de conversión", "conversion rate"),
    P("assets/gregal/ad-cuadrado-ubicaciones.webp"),
    C("4,32 €", "€4.32", "coste por lead", "cost per lead"),
  ],
  "valldaura-66": [
    V,
    C("4", "4", "fases de venta, una campaña para cada una", "sales phases, one campaign for each"),
    P("assets/valldaura/v-post-portada.webp"), P("assets/valldaura/v-story-portada.webp"), P("assets/valldaura/v-post-bajos.webp"),
    T("Cambia el mensaje, no el sistema.", "The message changes, the system doesn’t."),
    P("assets/valldaura/v-post-interiores.webp"), P("assets/valldaura/v-story-interiores.webp"), P("assets/valldaura/v-post-dark.webp"),
    P("assets/valldaura/v-ad-mayo.mp4"), P("assets/valldaura/v-story-mayo.mp4"),
    T("Últimas viviendas, visitas al showroom.", "Last homes, showroom visits."),
    P("assets/valldaura/v-showroom-post.webp"), P("assets/valldaura/v-showroom-story.webp"),
    P("assets/valldaura/v-banner-600.webp"), P("assets/valldaura/v-mpu-1.webp"),
    T("Del feed al papel.", "From the feed to print."),
    C("2", "2", "flyers A4 con el mismo sistema", "A4 flyers in the same system"),
    P("assets/valldaura/v-flyer-1.webp"), P("assets/valldaura/v-flyer-2.webp"),
  ],
  "unio-madrid": [
    V,
    T("Rent. Enjoy.", "Rent. Enjoy."),
    P("assets/unio/unio-c1-3.webp"), P("assets/unio/unio-c1-5.webp"), P("assets/unio/unio-c1-6.webp"),
    C("4", "4", "espacios para un mismo lema: home, coworking, gym y Madrid Río", "spaces under one tagline: home, coworking, gym and Madrid Río"),
    P("assets/unio/unio-c1-7.webp"), P("assets/unio/unio-c1-1.webp"),
    T("Un gancho distinto cada mes.", "A different hook every month."),
    C("3", "3", "ganchos: meses gratis, plan amigo y el sorteo de un iPhone 16", "hooks: free months, refer-a-friend and an iPhone 16 prize draw"),
    P("assets/unio/unio-c2-2.webp"), P("assets/unio/unio-c2-3.webp"), P("assets/unio/unio-c2-4.webp"),
    T("Una pieza por vivienda.", "One ad per home."),
    P("assets/unio/unio-2d-1.webp"), P("assets/unio/unio-2d-2.webp"), P("assets/unio/unio-2d-3.webp"), P("assets/unio/unio-2d-6.webp"),
    P("assets/unio/unio-google.webp"), P("assets/unio/unio-confidencial.mp4"),
  ],
};

const lit = (s) => JSON.stringify(s);

for (const [slug, secuencia] of Object.entries(SECUENCIAS)) {
  const ruta = `src/content/pages/${slug}.html`;
  const html = readFileSync(ruta, "utf8");
  const piezas = new Map();
  for (const [li] of html.matchAll(/<li class="piece"[\s\S]*?<\/li>/g)) {
    const src = li.match(/(?:<img[^>]*\ssrc|<source src)="(assets\/[^"]+)"/)[1];
    if (/<video/.test(li)) {
      const es = li.match(/<video lang="es"[^>]*aria-label="([^"]*)"/)[1];
      const en = li.match(/<video lang="en"[^>]*aria-label="([^"]*)"/)[1];
      piezas.set(src, { video: true, es, en });
    } else {
      piezas.set(src, { es: li.match(/data-alt-es="([^"]*)"/)[1], en: li.match(/data-alt-en="([^"]*)"/)[1] });
    }
  }
  const portada = html.match(/<div[^>]*class="case__cover"[\s\S]*?<\/figure><\/div>/)?.[0] ?? "";
  const video = (l) => {
    const v = portada.match(new RegExp(`<figure class="m"[^>]*lang="${l}"[\\s\\S]*?<\\/figure>`))?.[0];
    if (!v) return null;
    return { src: v.match(/<source src="([^"]+)"/)[1], poster: v.match(/poster="([^"]+)"/)[1], label: v.match(/aria-label="([^"]*)"/)[1] };
  };
  const linea = { es: html.match(/<p class="case__line" lang="es"[^>]*>([^<]*)<\/p>/)[1], en: html.match(/<p class="case__line" lang="en"[^>]*>([^<]*)<\/p>/)[1] };
  const titulo = html.match(/<h1 class="case__title"[^>]*>([^<]*)<\/h1>/)[1];
  const facts = html.match(/<dl class="facts"[\s\S]*?<\/dl>/)[0];
  const enlaces = html.match(/<div class="case__links"[\s\S]*?<\/div>/)?.[0] ?? "";

  const items = secuencia.map((e) => {
    if (e === V) {
      const es = video("es");
      const en = video("en");
      if (!es || !en) throw new Error(`${slug}: no hay vídeo de presentación`);
      return `{ tipo: "presentacion", es: ${lit(es)}, en: ${lit(en)} }`;
    }
    if (e[0] === "t") return `{ tipo: "texto", es: ${lit(e[1])}, en: ${lit(e[2])} }`;
    if (e[0] === "c") return `{ tipo: "cifra", cifra: t(${lit(e[1])}, ${lit(e[2])}), etiqueta: t(${lit(e[3])}, ${lit(e[4])}) }`;
    const p = piezas.get(e[1]);
    if (!p) throw new Error(`${slug}: ${e[1]} no está en la ficha`);
    return p.video ? `{ tipo: "video", src: ${lit(e[1])}, alt: t(${lit(p.es)}, ${lit(p.en)}) }` : `{ tipo: "pieza", src: ${lit(e[1])}, alt: t(${lit(p.es)}, ${lit(p.en)}) }`;
  });
  const usadas = new Set(secuencia.filter((e) => e[0] === "p").map((e) => e[1]));
  const sueltas = [...piezas.keys()].filter((s) => !usadas.has(s));
  if (sueltas.length) console.log(`  ${slug}: no entran ${sueltas.join(", ")}`);

  mkdirSync("src/content/campanas", { recursive: true });
  writeFileSync(
    `src/content/campanas/${slug}.js`,
    `// ${titulo}: escena horizontal de la campaña (CampaignScene.astro). Generado por scripts/migracion/campanas.mjs a
// partir de la ficha anterior; las frases cortas y las cifras se pueden editar aquí.
const t = (es, en) => ({ es, en });

export default {
  titulo: ${lit(titulo)},
  linea: ${lit(linea)},
  facts: ${lit(facts)},
  enlaces: ${lit(enlaces)},
  secuencia: [
    ${items.join(",\n    ")},
  ],
};
`,
  );
  // La ficha se queda con la miga, el marcador, anterior/siguiente y el contacto.
  const miga = html.match(/<nav class="crumbs"[\s\S]*?<\/nav>/)[0];
  const resto = html.slice(html.indexOf('<nav class="wrap pn"'));
  writeFileSync(ruta, `<div class="wrap camp__crumbs">${miga}</div><!-- slot:campana -->${resto}`);
  console.log(`${slug}: ${items.length} elementos`);
}
