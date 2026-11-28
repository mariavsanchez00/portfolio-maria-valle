# Casos y recorrido — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Seis casos completos con una plantilla común, tarjetas verticales, una rueda «Así llevo una marca» con piezas reales y un archivo compacto, para que la web se recorra como una secuencia.

**Architecture:** Una sola fuente de datos (`src/data/casos.js` y `src/content/casos/<slug>.js`) alimenta los componentes Astro nuevos: `CasePage`, `FeaturedCards`, `BrandChain` y `ArchiveList`. La portada y Trabajo siguen siendo HTML en bruto, partido por marcadores `<!-- slot:nombre -->` en los que `index.astro` y `trabajo.astro` insertan esos componentes. Los scripts nuevos siguen el patrón actual: funciones puras probadas con `node --test` e `init*(gsap, ScrollTrigger)` montado con `mount` en `boot.js`.

**Tech Stack:** Astro 7 (estático, `build.format: "file"`), GSAP 3.15 (ScrollTrigger), Lenis, `node --test`.

**Spec:** `docs/superpowers/specs/2026-11-28-casos-y-recorrido-design.md`

## Global Constraints

- Rama `casos-recorrido`, creada desde `experiencia-astro`. Nunca `main`. Sin push ni despliegue hasta que María lo confirme.
- Cada texto en ES y EN (`<span lang="es">…</span><span lang="en">…</span>`). Las imágenes informativas llevan `alt` en español y `data-alt-es` / `data-alt-en`.
- Sin nombres de empleadores. Sin disponibilidad, modalidad ni ubicación en textos visibles.
- No se inventan datos: toda cifra de `resultado` aparece ya en la ficha antigua (`tests/legacy/`). Si no hay año, no se muestra.
- Dependencias: solo `astro`, `gsap` y `lenis`. Nada de servidores de terceros.
- WCAG 2.2 AA:
  - Texto a 4,5:1 sobre el fondo de cada marca.
  - Foco visible; índice, anillo y filas usables con teclado.
  - Objetivos táctiles de 24 × 24 px.
  - Un solo `h1` por página y títulos en orden.
- Esquinas de 4 px como máximo, sin eyebrows. `html[data-motion="reduced"]` y sin JavaScript: todo visible y usable.
- Toda URL que desaparece redirige en `vercel.json`, en un solo salto.
- `LICENCIAS.md` no se sube. Commits terminan con `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Idioma:** al cambiar de idioma con la ficha nueva abierta, todos los textos, pies y `alt` cambian, incluidos los generados desde datos.
2. **Navegación:** al volver con Atrás a la portada desde una ficha nueva, la galería y la rueda se montan sin disparadores duplicados (`navigation-check.js`).
3. **Contraste:** el texto sobre el color de cada marca (portada de caso, tarjeta, «siguiente caso») llega a 4,5:1; ArrayGo (fondo negro, acento rosa) y Melendo (marrón) son los más justos.
4. **Enlaces viejos:** `trabajo.html#branding` y las URLs fusionadas (`blink-web.html`, `marca-en-papel.html`, `redes-consultora-inmobiliaria.html`, `/proyectos/activum-*.html`) acaban en una página que existe.
5. **Pantallas táctiles y bajas:** en móvil o con poca altura, las piezas y la rueda caen a su versión de lista o fila sin anclar, sin cortar contenido.

---

### Task 1: Rama y datos de los casos

**Files:**
- Create: `src/data/casos.js`
- Test: `tests/casos.test.mjs`

**Interfaces:**
- Produces:
  - `CASOS: Caso[]`, donde `Caso = { slug, nombre, destacado: boolean, orden: number, colores: { fondo, tinta, acento }, logo: { src, claro: boolean } | null, portada: { src, alt: {es,en}, posicion: string }, portadaHover: { src, alt } | null, disciplinas: {es,en}, anio: string | null, rol: {es,en}, sector: {es,en} }`.
  - `destacados(): Caso[]` (6, por `orden`) y `archivo(): Caso[]` (8, por `orden`).
  - `siguiente(slug): Caso`: el siguiente dentro de su propio grupo, en bucle.
  - `colorTexto(fondo): "#FAF8F3" | "#1A1535"`: el que más contraste da.
  - `FASES: { id, nombre: {es,en}, frase: {es,en} }[]` con los ids `idea, identidad, papel, espacio, web, redes`.

- [ ] **Step 1:** Crear la rama: `git switch experiencia-astro && git switch -c casos-recorrido`.
- [ ] **Step 2: Write the failing test** `tests/casos.test.mjs`:
  - `destacados().map(c => c.slug)` es exactamente `["kroma-living","residencial-bora","blink-malaga","arraygo","melendo","consultora-inmobiliaria"]`.
  - `archivo().map(c => c.slug)` es exactamente `["yugo-la-cartuja","residencial-gregal","valldaura-66","unio-madrid","lavidda","la-nucia-one","helia","ride-the-wave"]`.
  - `siguiente("consultora-inmobiliaria").slug === "kroma-living"` y `siguiente("ride-the-wave").slug === "yugo-la-cartuja"`.
  - Cada `portada.src`, `portadaHover.src` y `logo.src` existe bajo `public/`.
  - Cada texto `{es,en}` tiene los dos idiomas sin vacíos.
  - `contraste(colorTexto(c.colores.fondo), c.colores.fondo) >= 4.5` para todos (helper `tests/helpers/contraste.mjs`).
  - Ningún texto contiene «Activum».
  - `FASES.length === 6`.
- [ ] **Step 3:** Run `node --test tests/casos.test.mjs`. Expected: FAIL (no existe `src/data/casos.js`).
- [ ] **Step 4:** Implementar `src/data/casos.js`.
  - **Colores:** los de cada ficha (`--b-*` / `--so-*`). Bora: verde oscuro tomado de `bora-verde-oscuro.webp`. Consultora: `--so-*`.
  - **Portadas:** las de la maqueta (Kroma `logofolio/kroma-edificio.webp`, Bora `bora/ad-story.webp`, Blink `rrss/blink-car-1.webp`, ArrayGo `logofolio/array-coffee.webp` con hover `array-tarjetas.webp`, Melendo `melendo/web-hero.webp` recortada, Consultora `periodico/periodico-portada-impresa.webp`). Para el archivo, la imagen actual de su tarjeta.
  - **Año, rol y sector:** copiados de la ficha actual; `null` si no hay.
  - **Textos de `FASES`:** los de la maqueta, en ES y EN.
- [ ] **Step 5:** Run `node --test tests/casos.test.mjs`. Expected: PASS.
- [ ] **Step 6:** Commit `feat: single source of case data`.

### Task 2: Contenido de los seis casos

**Files:**
- Create: `src/content/casos/{kroma-living,residencial-bora,blink-malaga,arraygo,melendo,consultora-inmobiliaria}.js`
- Test: `tests/casos-contenido.test.mjs`

**Interfaces:**
- Consumes: `FASES` (Task 1).
- Produces: cada módulo exporta por defecto `{ linea, encargo, idea, sistema: Muestra[], piezas: Pieza[], resultado: Cifra[], origen: string[] }`.
  - `Muestra = { imagen?, color?, etiqueta: {es,en} }`.
  - `Pieza = { imagen | video (con poster), alt: {es,en}, pie: {es,en}, fase }`.
  - `Cifra = { cifra: {es,en}, etiqueta: {es,en} }`.
  - `origen` lista las fichas antiguas de las que sale el contenido. Blink: `["blink-web","blink-malaga"]`. Consultora: `["marca-en-papel","redes-consultora-inmobiliaria"]`. El resto, su propio slug.

- [ ] **Step 1: Write the failing test** `tests/casos-contenido.test.mjs`, para cada caso:
  - Todos los textos con los dos idiomas.
  - De 3 a 4 muestras en `sistema` y al menos 4 `piezas`, todas con `fase` en `FASES` e imagen, vídeo o póster existente en `public/`.
  - `resultado.length <= 3`.
  - Cada `cifra.es`, quitando espacios, aparece en el texto de alguna de sus fichas de `origen` en `tests/legacy/` (no se inventan cifras).
  - Entre los seis casos, cada fase tiene al menos una pieza.
- [ ] **Step 2:** Run `node --test tests/casos-contenido.test.mjs`. Expected: FAIL (módulos inexistentes).
- [ ] **Step 3:** Escribir los seis módulos a partir de las fichas actuales (`src/content/pages/<origen>.html`).
  - **Textos:** `linea`, `encargo` e `idea` se reescriben con lo que ya dicen las fichas, sin hechos nuevos.
  - **Piezas:** van en orden de salida (idea → identidad → papel → espacio → web → redes). Los vídeos de presentación existentes entran como piezas.
- [ ] **Step 4:** Run `node --test tests/casos-contenido.test.mjs`. Expected: PASS.
- [ ] **Step 5:** Commit `content: six full cases rewritten from existing pages`.

### Task 3: Plantilla de caso, páginas y redirecciones

**Files:**
- Create: `src/components/CasePage.astro`, `src/styles/case.css`, `src/pages/consultora-inmobiliaria.astro`
- Modify:
  - Las páginas de los 6 casos (`src/pages/{kroma-living,residencial-bora,blink-malaga,arraygo,melendo}.astro`) pasan a ser `<CasePage slug="…"/>`.
  - `vercel.json`
  - `tests/helpers/paginas.mjs`, `tests/parity.test.mjs`, `tests/urls.test.mjs`
- Delete: `src/pages/{blink-web,marca-en-papel,redes-consultora-inmobiliaria}.astro`. Los HTML de `src/content/pages/` de los 6 casos y de los fusionados se mueven a `_privado/contenido-anterior/`, no se borran.
- Test: `tests/case-page.test.mjs`

**Interfaces:**
- Consumes: Task 1 y Task 2.
- Produces:
  - El marcado que leen los scripts del Task 4:
    - `.case-cover` con `data-tone="ink"` si `colorTexto(fondo)` es papel.
    - `nav.case-toc` con `a[href="#encargo|#idea|#sistema|#piezas|#resultado"]`.
    - `section#piezas .case-pieces` con `.case-pieces__viewport` y `.case-pieces__track`.
    - `a.case-next[href="<siguiente>.html"]`.
  - `tests/helpers/paginas.mjs` exporta `fichas` (todas las URLs de caso actuales), `rediseñadas` (los 6 casos, `index` y `trabajo`) y `fusionadas` (`blink-web`, `marca-en-papel`, `redes-consultora-inmobiliaria`).

- [ ] **Step 1: Write the failing test** `tests/case-page.test.mjs`, sobre `dist/` y para cada destacado:
  - **Estructura:**
    - Un solo `h1`, con el nombre del caso.
    - `section#encargo`, `#idea`, `#sistema`, `#piezas` y `#resultado` presentes y en ese orden.
    - El índice enlaza a las cinco anclas.
    - `.case-next` apunta a `siguiente(slug)`.
    - La miga dice «0N de 06».
  - **Idioma:** cada `<span lang="es">` tiene su `<span lang="en">` hermano. Toda `img` informativa lleva `data-alt-es` y `data-alt-en`.
  - **Comunes:** el bloque de contacto y los enlaces legales están.
  - **Redirecciones** (en `vercel.json`):
    - `/blink-web.html → /blink-malaga.html`.
    - `/marca-en-papel.html` y `/redes-consultora-inmobiliaria.html` llevan a `/consultora-inmobiliaria.html`.
    - Las `/proyectos/activum-*.html` y `/activum-en-papel.html` llevan directamente a `/consultora-inmobiliaria.html`.
    - Ningún `destination` es a su vez un `source`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL en `case-page.test.mjs`.
- [ ] **Step 3:** Implementar `CasePage.astro`, sus estilos en `case.css` y las páginas, y actualizar las redirecciones.
  - **Portada del caso:** 100svh en escritorio. Fondo `colores.fondo` y texto `colorTexto`. Imagen con `object-fit: cover` y `object-position` de `portada.posicion`.
  - **Índice:** fijo en el lateral. En móvil (< 820 px), barra fija arriba con el nombre de la parte.
  - **Apariciones:** `data-reveal="lines"` en titulares, `clip` en imágenes y `count` en cifras.
  - **Pruebas:** en `paridad`, quitar de la lista las páginas `rediseñadas` y las `fusionadas`. En `urls`, la lista pública cambia: entra `consultora-inmobiliaria` y salen las tres fusionadas. `refs`, `legal` y `design-rules` siguen recorriendo todas las páginas.
- [ ] **Step 4:** Run `npm test`. Expected: PASS (todas).
- [ ] **Step 5:** Commit `feat: shared case template, merged cases and redirects`.

### Task 4: Índice que sigue al scroll y piezas en horizontal

**Files:**
- Create: `src/scripts/scenes/case-page.js`
- Modify: `src/scripts/boot.js` (un `mount` más), `tests/browser/navigation-check.js` (añadir una ficha nueva al recorrido)
- Test: `tests/case-scenes.test.mjs`

**Interfaces:**
- Consumes: el marcado del Task 3 y `galleryShift({ progress, trackWidth, viewportWidth, padding })` de `work-gallery.js`.
- Produces:
  - `seccionActiva(tops: number[], scrollY: number, offset: number): number`: el índice de la última sección cuyo `top` es menor o igual que `scrollY + offset`, o 0.
  - `initCasePage(gsap, ScrollTrigger): () => void`.

- [ ] **Step 1: Write the failing test:**
  - `seccionActiva([0, 800, 1600], 0, 120) === 0`.
  - `seccionActiva([0, 800, 1600], 700, 120) === 1`.
  - `seccionActiva([0, 800, 1600], 5000, 120) === 2`.
  - `seccionActiva([400, 800], 0, 120) === 0`.
  - Además, comprobar en `dist/` que el índice no lleva `aria-current` fijo en el HTML (lo pone el script).
- [ ] **Step 2:** Run `node --test tests/case-scenes.test.mjs`. Expected: FAIL.
- [ ] **Step 3:** Implementar `initCasePage`:
  - **Índice:** marca la entrada con `aria-current="true"` y la clase `is-on`.
  - **Piezas:** se anclan solo con `(min-width: 820px) and (pointer: fine)`, altura de al menos 640 px y movimiento completo, usando `gsap.matchMedia` y reevaluándose con `mv:motion`. Si no, fila con snap.
  - **Limpieza:** la función que devuelve mata sus disparadores.
- [ ] **Step 4:** Run `npm test`. Expected: PASS. En el navegador, `navigation-check.js` (portada → caso nuevo → Atrás) sin disparadores de más.
- [ ] **Step 5:** Commit `feat: case index scroll-spy and pinned pieces`.

### Task 5: Tarjetas verticales de destacados

**Files:**
- Create: `src/components/FeaturedCards.astro`
- Modify:
  - `src/content/pages/index.html`: la sección `work` se cambia por `<!-- slot:destacados -->`.
  - `src/pages/index.astro`: parte el HTML por los marcadores e inserta los componentes.
  - `src/styles/scenes.css`, `src/scripts/scenes/work-gallery.js` (si la tarjeta nueva lo pide).
- Test: `tests/featured.test.mjs`, y actualizar `tests/gallery.test.mjs`.

**Interfaces:**
- Consumes: `destacados()` y `colorTexto` (Task 1).
- Produces:
  - `FeaturedCards.astro` con la prop `variante: "galeria" | "rejilla"`. Cada tarjeta es `a.card.card--v[data-lens="card"]` con `.card__media` (3:4, fondo de marca), logo, número, nombre `h2` (en `galeria` y `rejilla`), disciplinas y, si existe, `img.card__alt` del hover.
  - Helper de pruebas `partirPorSlots(html): { antes, slots: Record<string,string> }` en `src/lib/slots.js`, que usan `index.astro` y `trabajo.astro`.

- [ ] **Step 1: Write the failing test:**
  - En `dist/index.html`, la sección de destacados tiene 6 `a.card--v` en el orden de `destacados()`, cada una a su `slug.html` y con nombre, número «01» a «06» y `alt` bilingüe.
  - No queda ningún `<!-- slot:` en `dist`.
  - `partirPorSlots` devuelve las partes en orden y falla si falta un marcador.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implementar.
  - **Galería anclada:** `--card-w: min(30vw, calc(60vh * .75))`; la tarjeta es vertical.
  - **Hover:** fundido de `.card__alt` (opacidad, 0,5 s, `mvState`), solo con `(hover: hover)`. Con movimiento reducido, sin fundido.
  - **Textos:** el título de la sección pasa a ser «Marcas, de principio a fin» / «Brands, start to finish».
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: vertical featured cards from case data`.

### Task 6: Rueda «Así llevo una marca»

**Files:**
- Create: `src/components/BrandChain.astro`, `src/scripts/scenes/brand-chain.js`
- Modify:
  - `index.html`: la sección `ring` se cambia por `<!-- slot:cadena -->`.
  - `src/scripts/boot.js`: se cambia `initDisciplineRing` por `initBrandChain`.
  - `src/styles/scenes.css`.
- Delete: `src/scripts/scenes/discipline-ring.js`, `src/data/disciplinas.js` (los mueve `git rm`; se recuperan desde git).
- Test: `tests/chain.test.mjs` (sustituye a `tests/ring.test.mjs`).

**Interfaces:**
- Consumes: `FASES`, `destacados()` y las `piezas` de cada caso (dos por fase, la primera de cada caso en orden de `destacados()`).
- Produces:
  - `chainState(progress: number, nFases: number): { fase: number, giro: number }`. `fase` es `floor(progress * nFases)`, limitado a `nFases - 1`. `giro` está en grados, `-progress * 360 * (nFases - 1) / nFases`.
  - `piezasDeLaCadena(destacados, contenidos, FASES): { fase, slug, imagen, alt }[]`: dos por fase como máximo, una como mínimo.
  - `initBrandChain(gsap, ScrollTrigger): () => void`.

- [ ] **Step 1: Write the failing test:**
  - `chainState(0,6)` da `{fase:0,giro:0}`.
  - `chainState(1,6).fase === 5`.
  - `chainState(0.5,6).fase === 3`.
  - `piezasDeLaCadena` devuelve entre 6 y 12 piezas, ninguna fase sin pieza y cada una enlazando a un destacado.
  - En `dist/index.html`:
    - La sección tiene `data-tone="ink"`.
    - La lista de las seis fases es visible sin JavaScript (`ol.chain__list > li` con nombre y frase en los dos idiomas) y cada miniatura enlaza a su caso.
    - No hay rastro de `por-disciplina` ni `ring__`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implementar.
  - **Activación:** con JavaScript, pantalla de al menos 820 × 640 y movimiento completo, la sección se ancla (`+=` seis alturas de pantalla) y añade `.is-chain`.
  - **Giro:** las casillas se colocan en el círculo, el anillo gira con `giro` y las casillas se contragiran para quedar derechas.
  - **Fase activa:** el centro muestra número, nombre y frase. Las casillas de la fase llevan `is-on` y las demás, opacidad .42. El texto del centro y de la lista llega a 4,5:1 sobre índigo.
  - **Teclado:** cada casilla es un enlace enfocable y, al recibir el foco, lleva el scroll a su fase.
  - **Limpieza:** la función que devuelve mata sus disparadores y temporizadores.
- [ ] **Step 4:** Run `npm test`. Expected: PASS. `navigation-check.js` con 0 disparadores tras salir de la portada.
- [ ] **Step 5:** Commit `feat: brand chain wheel replaces discipline ring`.

### Task 7: Archivo «Más trabajo» y Trabajo

**Files:**
- Create: `src/components/ArchiveList.astro`, `src/scripts/scenes/archive-peek.js`
- Modify:
  - `index.html`: `<!-- slot:archivo -->` después de la cadena.
  - `src/content/pages/trabajo.html`: la rejilla y los filtros se cambian por `<!-- slot:destacados -->` y `<!-- slot:archivo -->`.
  - `src/pages/trabajo.astro`.
  - `src/scripts/boot.js`: fuera `initFilters` y dentro `initArchivePeek`.
- Delete: `src/scripts/filters.js` (`git rm`).
- Test: `tests/archive.test.mjs`

**Interfaces:**
- Consumes: `archivo()`, `destacados()` y `FeaturedCards variante="rejilla"`.
- Produces:
  - `ArchiveList.astro`: `ul.archive > li > a.archive__row[href]` con nombre (`h3` en portada y `h2` en Trabajo, según la prop `nivel`), disciplinas, año si existe y `img.archive__peek` con `alt=""` y `loading="lazy"`.
  - `peekPosition({ pointerY, rowTop, rowHeight, peekHeight, viewportH }): number`: la `y` de la miniatura, centrada en la fila y sin salirse de la pantalla.
  - `initArchivePeek(): () => void`, solo con `(pointer: fine)` y movimiento completo.

- [ ] **Step 1: Write the failing test:**
  - `peekPosition` centra en la fila y se limita a `[0, viewportH - peekHeight]`.
  - `dist/index.html` y `dist/trabajo.html` tienen las 8 filas en el orden de `archivo()`.
  - `dist/trabajo.html` tiene los 6 destacados en rejilla y ninguna `.filters` ni `.chip`.
  - Los títulos siguen en orden en las dos páginas.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implementar. La miniatura es decorativa (`alt=""`) porque la fila ya dice el nombre.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: archive list and simplified work page`.

### Task 8: Fichas del archivo en bucle

**Files:**
- Modify: `src/content/pages/{yugo-la-cartuja,residencial-gregal,valldaura-66,unio-madrid,lavidda,la-nucia-one,helia,ride-the-wave}.html`, que cambian la miga y el bloque anterior/siguiente.
- Test: `tests/archive-pages.test.mjs`

**Interfaces:**
- Consumes: `archivo()` y `siguiente(slug)`.

- [ ] **Step 1: Write the failing test.** Para cada página del archivo en `dist/`:
  - La miga contiene «Más trabajo» / «More work».
  - El enlace «siguiente» va a `siguiente(slug)` y el «anterior», al caso previo del archivo.
  - Ninguna enlaza a una de las URLs fusionadas.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Editar los 8 HTML (mismo marcado de anterior/siguiente que ya usan).
- [ ] **Step 4:** Run `npm test`. Expected: PASS. La paridad de estas 8 páginas sigue en pie con la miga y el pie como excepción explícita en `paridad.mjs`.
- [ ] **Step 5:** Commit `feat: archive pages loop within the archive`.

### Task 9: Recursos pendientes, documentación y comprobación final

**Files:**
- Create: `docs/casos-recursos-pendientes.md` (la tabla del spec, con la ruta exacta a la que va cada archivo: `public/assets/portadas/<slug>.webp` y `public/assets/logos/<slug>.svg`).
- Modify: `DESIGN.md` (tarjeta vertical, plantilla de caso, cadena y archivo; fuera la rueda de disciplinas y los chips), `.impeccable/design.json`, `CLAUDE.md` (dónde viven los datos y el contenido de los casos).

- [ ] **Step 1:** Escribir los documentos.
- [ ] **Step 2:** Run `npm test`. Expected: PASS. Run `VERCEL_ENV=production npm run build`. Expected: falla por los `[PENDIENTE` de `legal/negocio.json`.
- [ ] **Step 3:** Run `bash .claude/skills/impeccable/scripts/impeccable detect dist/*.html`. Expected: sin hallazgos de contraste ni de títulos.
- [ ] **Step 4:** En el navegador, a 375, 820 y 1440 px de ancho:
  - Recorrido portada → caso → siguiente caso → Atrás, en ES y EN.
  - Con «Pausar movimiento».
  - Sin JavaScript (iframe con `sandbox`).
  - `navigation-check.js` en verde.
- [ ] **Step 5:** Commit `docs: case template, chain and pending assets`.
