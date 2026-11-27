# Portfolio de María Valle: experiencia en Astro. Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrar el portfolio estático a Astro sin perder contenido y añadir entrada de anillo, cursor lente, scroll con fundido de color papel/índigo, galería horizontal anclada, anillo de disciplinas con ventanita y transición de círculo entre páginas.

**Architecture:** Astro (salida estática, `build.format: "file"`) con un layout común y el contenido de cada página como HTML en bruto (`src/content/pages/*.html`) inyectado con `set:html`, para que la migración sea idéntica antes de añadir movimiento. La lógica pura (tonos, anillo, galería, entrada, cursor) vive en módulos pequeños con pruebas de `node:test`; el movimiento usa GSAP + ScrollTrigger + Lenis alojados con npm. `ClientRouter` de Astro da la navegación continua.

**Tech Stack:** Astro, GSAP (con ScrollTrigger y CustomEase), Lenis, `node:test` (integrado en Node), JavaScript sin TypeScript obligatorio.

**Spec:** `docs/superpowers/specs/2026-11-27-portfolio-experiencia-design.md` (maquetas aprobadas en `docs/superpowers/specs/referencias/`).

## Global Constraints

- Dependencias del proyecto: solo `astro`, `gsap`, `lenis`. Nada más sin consultarlo. Pruebas con `node --test`, sin Playwright.
- Todo texto, `alt` y `aria-label` en ES y EN (`lang="es"/"en"`, `body[data-lang]`, `data-alt-es/en`).
- Sin servidores de terceros: ni CDN ni Google Fonts; fuentes en `public/fonts/`.
- Almacenamiento: `localStorage` `mv-lang` y `mv-motion`; `sessionStorage` `mv-intro`. Reflejarlos en `cookies.html`.
- La compilación con `VERCEL_ENV=production` falla mientras `legal/negocio.json` tenga `[PENDIENTE`.
- URLs públicas con `.html` conservadas (`index.html`, `trabajo.html`, `sobre-mi.html`, 16 fichas, `aviso-legal.html`, `privacidad.html`, `cookies.html`) y las redirecciones de `vercel.json`.
- Marco de movimiento: curva de entrada `cubic-bezier(.22,1,.36,1)`, de estado `cubic-bezier(.65,0,.35,1)`; entradas de 0,6 a 0,9 s, estados de 0,25 a 0,4 s, escalonado de 60 ms.
- Geometría: esquinas de 4 px, líneas de 1 px, Syne 600 en titulares. Sin eyebrows, sin Mini María, sin píldoras.
- Cursor lente: 22 px; 96 px sobre casos; 46 px sobre enlaces y botones; solo con puntero fino; Lenis solo con ratón y trackpad.
- `prefers-reduced-motion` y `mv-motion=pause`: sin entrada, sin escenas ancladas, vídeos con controles y póster, fundidos cortos.
- Sin nombres de empleadores ni disponibilidad, modalidad o ubicación en textos visibles.
- Trabajo en la rama `experiencia-astro`; nunca en `main`. **Sin push ni despliegue sin confirmación de María.** `LICENCIAS.md` no se sube a git. El repositorio es público.
- Cada commit termina con `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.

## Review Focus

1. Enlace directo a una ficha o con ancla (`trabajo.html#branding`) o recarga a mitad de scroll: sin entrada, filtro aplicado, tono correcto en la posición de carga y anclas con Lenis.
2. Cambio de idioma entre navegaciones: el idioma se mantiene y no parpadea el otro.
3. «Reducir movimiento», `mv-motion=pause` o JavaScript desactivado: todo el contenido visible, nada oculto con `opacity:0` sin script, vídeos con póster y controles.
4. Móvil táctil y pantallas estrechas (incluida la barra de iOS): sin cursor propio, sin scroll horizontal, galería y anillo con alternativa.
5. Navegar casa → ficha → casa diez veces y botón Atrás: sin disparadores duplicados, un solo temporizador de la ventanita, vídeos y Lenis limpios.

---

## Fase 0 y 1: Astro con páginas idénticas

### Task 1: Proyecto Astro, `public/` y URLs

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tests/urls.test.mjs`, `tests/legacy/` (copia de los 19 HTML actuales)
- Modify: `.gitignore` (añadir `node_modules/`, `dist/`, `.astro/`), `vercel.json` (quitar `buildCommand`, `outputDirectory`, `framework`)
- Move (`git mv`): `assets/` → `public/assets/`, `fonts/` → `public/fonts/`, `melendo-web/` → `public/melendo-web/`, `site.js` → `public/site.js`; `colors_and_type.css`, `site.css`, `social.css`, `brandboard.css` → `src/styles/`

**Interfaces:**
- Produces: scripts `npm run dev | build | preview | test`; `npm test` ejecuta `astro build && node --test tests/`.

- [ ] **Step 1: Test** `tests/urls.test.mjs` con `node:test`: tras `astro build`, `dist/` contiene `index.html`, `trabajo.html`, `sobre-mi.html`, las 16 fichas (`kroma-living.html` … `unio-madrid.html`), `aviso-legal.html`, `privacidad.html`, `cookies.html`, y ningún `*/index.html` salvo `dist/index.html`.
- [ ] **Step 2:** `npm test` falla (no hay proyecto).
- [ ] **Step 3:** `npm init`, instalar `astro gsap lenis`; `engines.node >= 22`; `astro.config.mjs` con `output: "static"`, `build.format: "file"`, `trailingSlash: "never"`. En los CSS movidos, reescribir las URLs relativas (`fonts/…`, `assets/…`) a absolutas (`/fonts/…`, `/assets/…`) y quitar el `@import` muerto de Google Fonts.
- [ ] **Step 4:** Copiar los HTML raíz a `tests/legacy/` y dejar páginas mínimas para que el test de URLs pase (se sustituyen en las Tasks 3 y 4). `npm test` pasa.
- [ ] **Step 5: Commit** `chore: scaffold Astro and move static assets to public/`.

### Task 2: Layout base, cabecera y pie

**Files:**
- Create: `src/layouts/Base.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `tests/parity.test.mjs`
- Test: `tests/parity.test.mjs`

**Interfaces:**
- Produces: `Base.astro` con props `{ title: string; description: string; canonical: string; ogTitle?: string; bodyClass?: string; headerActive?: "trabajo" | "sobre-mi" | "" ; home?: boolean }`; `Header.astro` con props `{ active, home }` (la portada añade `is-logo-hidden`); `Footer.astro` sin props. Marcado idéntico al actual, incluidos los enlaces legales.
- Produces (test): `normalizeBody(html: string): string` que extrae `<body>`, quita `<script>…</script>`, colapsa espacios y quita el contenido de `<main>`.

- [ ] **Step 1: Test** en `tests/parity.test.mjs`: para `index`, `sobre-mi` y `kroma-living`, `normalizeBody(dist)` sin `<main>` es igual a `normalizeBody(legacy)` sin `<main>` (cabecera y pie idénticos).
- [ ] **Step 2:** Ejecutar; falla.
- [ ] **Step 3:** Implementar `Base`, `Header` y `Footer` copiando el marcado actual. `Base` carga las cuatro hojas de `src/styles/` y `<script is:inline src="/site.js">` más el de Vercel (`/_vercel/insights/script.js`, `defer`).
- [ ] **Step 4:** Ejecutar; pasa.
- [ ] **Step 5: Commit** `feat: base layout, header and footer`.

### Task 3: Migrar las 16 fichas y las 3 páginas principales

**Files:**
- Create: `scripts/migracion/migrar-paginas.mjs` (de un solo uso), `src/content/pages/<nombre>.html` (el `<main>` en bruto) y `src/pages/<nombre>.astro` por cada una de las 19 páginas
- Test: `tests/parity.test.mjs`

**Interfaces:**
- Consumes: `Base.astro` (Task 2).
- Produces: cada `src/pages/<nombre>.astro` importa `?raw` su contenido y lo inyecta con `<Fragment set:html={raw} />` dentro de `<Base …>`, con título, descripción, canonical y `bodyClass` tomados del HTML actual. Los `<script>` en línea del contenido pasan a `is:inline`.

- [ ] **Step 1: Test** `parity.test.mjs`: para las 19 páginas, `normalizeBody(dist/<p>.html) === normalizeBody(tests/legacy/<p>.html)` (cuerpo completo) y mismo `<title>` y `meta description`.
- [ ] **Step 2:** Ejecutar; falla (páginas mínimas de la Task 1).
- [ ] **Step 3:** Escribir `migrar-paginas.mjs`: lee cada HTML legacy, extrae meta y `<main>…</main>`, genera los archivos y marca como `is:inline` los scripts en línea. Ejecutarlo una vez.
- [ ] **Step 4:** Ejecutar `npm test`; corregir diferencias hasta que las 19 coincidan.
- [ ] **Step 5: Commit** `feat: migrate all pages to Astro with identical markup`.

### Task 4: Páginas legales y bloqueo de producción

**Files:**
- Create: `src/pages/aviso-legal.astro`, `src/pages/privacidad.astro`, `src/pages/cookies.astro`, `src/lib/legal.js`, `tests/legal.test.mjs`
- Modify: `legal/negocio.json` (sin cambios de datos), `astro.config.mjs` (integración que falla la compilación)
- Delete: `scripts/generar-legal.mjs`, `scripts/construir.mjs`, `aviso-legal.html`, `privacidad.html`, `cookies.html` de la raíz

**Interfaces:**
- Produces: `src/lib/legal.js` exporta `pendientes(datos: object): string[]` (rutas de los campos que contienen `[PENDIENTE`), `renderLegal(pagina: "aviso-legal" | "privacidad" | "cookies", datos: object): { es: string; en: string }` con el texto de `scripts/generar-legal.mjs`, y `fechaLarga(iso: string, locale: "es-ES" | "en-GB"): string`.

- [ ] **Step 1: Test** `legal.test.mjs`: `pendientes({nif:"[PENDIENTE: x]", a:{b:"[PENDIENTE: y]"}, c:"ok"})` devuelve `["nif","a.b"]`; `renderLegal("cookies", datos).es` contiene `mv-lang`; con `VERCEL_ENV=production` `astro build` termina con código distinto de 0 mientras haya pendientes y con 0 cuando no los hay; todas las páginas de `dist/` enlazan `aviso-legal.html`, `privacidad.html` y `cookies.html`.
- [ ] **Step 2:** Ejecutar; falla.
- [ ] **Step 3:** Portar los textos de `scripts/generar-legal.mjs` a `src/lib/legal.js`; las tres páginas usan `Base`, el mismo marco y bloque de contacto. La integración de `astro.config.mjs` lanza el error en `astro:build:start` cuando `process.env.VERCEL_ENV === "production"` y `pendientes(...)` no está vacío. Retirar los scripts antiguos.
- [ ] **Step 4:** Ejecutar; pasa.
- [ ] **Step 5: Commit** `feat: legal pages from legal/negocio.json with production guard`.

### Task 5: Referencias y cierre de la fase 1

**Files:**
- Create: `tests/refs.test.mjs`
- Modify: `CLAUDE.md` (flujo Astro), `.vercelignore` no se usa

- [ ] **Step 1: Test** `refs.test.mjs`: cada `href`, `src`, `poster`, `data-src` relativo de `dist/**/*.html` y cada `url()` de los CSS de `dist/` existe en `dist/`; se permiten, como avisos y no como fallos, las rotas ya conocidas (`fonts/tan-pearl.otf` y las de `melendo-web/`).
- [ ] **Step 2:** Ejecutar; corregir rutas rotas que hubiera introducido la migración.
- [ ] **Step 3:** Verificación en el navegador (`npm run preview`): home, `trabajo.html`, una ficha `bb`, una `so` y `sobre-mi.html` a 1280×720 y 375×812, en ES y EN, sin errores de consola, sin scroll horizontal; filtros, vídeos y cambio de idioma funcionan.
- [ ] **Step 4:** Actualizar `CLAUDE.md` con el flujo (`npm test`, rama, qué se publica) y comprobar que `LICENCIAS.md` sigue fuera de git.
- [ ] **Step 5: Commit** `chore: phase 1 gate: identical pages on Astro`. **Parada para María:** confirmar la vista previa antes de continuar.

---

## Fase 2: base visual y de movimiento

### Task 6: Marco de movimiento y modo de movimiento

**Files:**
- Create: `src/scripts/motion.js`, `tests/motion.test.mjs`

**Interfaces:**
- Produces: `EASE = { enter: ".22,1,.36,1", state: ".65,0,.35,1" }`; `DUR = { enter: 0.8, state: 0.3, stagger: 0.06 }`; `registerEases(gsap: object, CustomEase: object): void` crea `mvEnter` y `mvState`; `motionMode(input: { prefersReduced: boolean; stored: "pause" | "play" | null }): "full" | "reduced"` (reducido si el sistema lo pide o si `stored === "pause"`; `play` no anula al sistema); `readMotionMode(): "full" | "reduced"` lee `matchMedia` y `localStorage["mv-motion"]`.

- [ ] **Step 1: Test**: `motionMode({prefersReduced:false, stored:null})` → `"full"`; `({prefersReduced:true, stored:"play"})` → `"reduced"`; `({prefersReduced:false, stored:"pause"})` → `"reduced"`.
- [ ] **Step 2:** Ejecutar; falla.
- [ ] **Step 3:** Implementar `motion.js` con las firmas anteriores.
- [ ] **Step 4:** Ejecutar; pasa.
- [ ] **Step 5: Commit** `feat: motion tokens and motion mode`.

### Task 7: Forma, tipografía, accesibilidad y fondo de fichas

**Files:**
- Create: `tests/design-rules.test.mjs`, `src/components/SkipLink.astro`
- Modify: `src/styles/*.css`, `src/content/pages/*.html` (quitar eyebrows y mascota), `src/layouts/Base.astro`, `src/components/Footer.astro`

- [ ] **Step 1: Test** `design-rules.test.mjs` sobre `dist/`: ningún elemento con clase `eyebrow` ni `mascot`; el CSS no declara `border-radius` mayor de 4px en `.btn`, `.chip`, `.lang-switch`, `.card__media`, `.m`, `.res`; `h1` único visible por idioma y ningún salto de nivel (h1→h3, h2→h4); `<a href="#main">` de saltar al contenido y `main id="main"`; existe regla `:focus-visible`; ningún `.res` con `background` relleno.
- [ ] **Step 2:** Ejecutar; falla.
- [ ] **Step 3:** Quitar `.eyebrow` y los números de bloque como etiqueta aparte (pasan a la línea del título); retirar la mascota del HTML y su CSS/JS; botones, chips, selector de idioma y tarjetas a 4 px; Syne 600; `.res` con línea fina; token `--muted-text` con contraste ≥ 4,5:1 sobre papel e índigo (sustituye al lavanda pequeño); corregir niveles de encabezado y las iniciales de herramientas de `sobre-mi`; estilos `:focus-visible` (anillo de 3 px lavanda, 2 px de separación); `SkipLink`. Las fichas dejan de teñir el fondo de página con su color (queda en portada y mockups).
- [ ] **Step 4:** Ejecutar `npm test` y `impeccable detect` sobre `dist/*.html`: sin fallos de contraste ni de encabezados. El test de paridad se limita ahora a texto sin eyebrows (lista explícita de excepciones en el propio test).
- [ ] **Step 5: Commit** `feat: sober shapes, no eyebrows or mascot, accessibility fixes`.

### Task 8: Sistema de tonos con fundido ligado al scroll

**Files:**
- Create: `src/scripts/tone.js`, `src/styles/tone.css`, `tests/tone.test.mjs`
- Modify: `src/layouts/Base.astro` (capa fija `#tone-bg`), `src/content/pages/index.html` y fichas (`data-tone` en secciones)

**Interfaces:**
- Produces: `TONES = { paper: { bg: "#FAF8F3", fg: "#29204F", muted: "#4A4358", accent: "#F1997B" }, ink: { bg: "#29204F", fg: "#FAF8F3", muted: "#B5B3D6", accent: "#F1997B" } }`; `mixHex(a: string, b: string, t: number): string` (`#RRGGBB`, redondeo por canal); `blendAt(input: { scrollY: number; boundaryY: number; viewportH: number }): number` (0 a 1; la zona mide `0.25 * viewportH` centrada en `boundaryY` y se mide en el centro del viewport); `toneVars(from: "paper" | "ink", to: "paper" | "ink", t: number): Record<string, string>` con `--bg`, `--fg`, `--muted`, `--accent`, `--line` (`rgba` del `--fg` mezclado con alfa 0,16); `initTone(gsap: object, ScrollTrigger: object): () => void` devuelve la función de limpieza.

- [ ] **Step 1: Test**: `mixHex("#FAF8F3","#29204F",0)` → `"#FAF8F3"`; `(…,1)` → `"#29204F"`; `(…,0.5)` → `"#928CA1"`; `blendAt({scrollY: 600, boundaryY: 1000, viewportH: 800})` → `0.5`; con `scrollY: 500` → `0`; con `scrollY: 700` → `1`; `toneVars("paper","ink",0)["--line"]` → `"rgba(41,32,79,0.16)"`.
- [ ] **Step 2:** Ejecutar; falla.
- [ ] **Step 3:** Implementar las funciones puras; `initTone` busca `[data-tone]`, crea un `ScrollTrigger` con `scrub` por cada límite entre secciones de tono distinto y aplica `toneVars` a `document.documentElement` y a `#tone-bg`. Sin script, la página queda en papel.
- [ ] **Step 4:** Ejecutar; pasa. Verificación en el navegador: en la portada, al bajar de la galería (papel) al anillo (índigo) el fondo, el texto y la cabecera cambian gradualmente, nunca de golpe.
- [ ] **Step 5: Commit** `feat: scroll-linked paper/ink tone system`.

### Task 9: Interruptor «Pausar movimiento» y política de cookies

**Files:**
- Create: `src/components/MotionToggle.astro`, `src/scripts/motion-toggle.js`
- Modify: `src/components/Footer.astro`, `src/lib/legal.js`, `tests/legal.test.mjs`

**Interfaces:**
- Consumes: `readMotionMode` (Task 6).
- Produces: botón en el pie, bilingüe («Pausar movimiento» / «Pause motion»), `aria-pressed`, que guarda `mv-motion` (`"pause"` o `"play"`) y aplica `data-motion="reduced"` en `<html>`.

- [ ] **Step 1: Test**: `renderLegal("cookies", datos).es` y `.en` mencionan `mv-motion` y `mv-intro`.
- [ ] **Step 2:** Ejecutar; falla.
- [ ] **Step 3:** Implementar interruptor y texto legal; con `data-motion="reduced"` el CSS desactiva transiciones, animaciones y `autoplay` de vídeos (controles visibles).
- [ ] **Step 4:** Ejecutar; pasa. Verificación en el navegador: pulsar el interruptor detiene los vídeos y deja el contenido visible.
- [ ] **Step 5: Commit** `feat: pause-motion toggle and cookie policy update`.

---

## Fase 3: entrada y cabecera

### Task 10: Lenis y cursor lente

**Files:**
- Create: `src/scripts/lenis.js`, `src/scripts/cursor.js`, `tests/cursor.test.mjs`
- Modify: `src/layouts/Base.astro` (elemento `#lens` con `transition:persist`)

**Interfaces:**
- Produces: `lensSize(kind: "default" | "card" | "link"): number` (22, 96, 46); `lensKindFrom(el: { dataset: { lens?: string } } | null): "default" | "card" | "link"` (lee `data-lens`); `initCursor(): () => void` (solo con `matchMedia("(pointer: fine)")` y modo `full`; retraso del 18 % por fotograma; `mix-blend-mode: difference`; deja el cursor del sistema sobre campos y vídeos con controles); `initLenis(gsap, ScrollTrigger): () => void` (solo ratón y trackpad; sincroniza `ScrollTrigger.update`; respeta `#anclas`).

- [ ] **Step 1: Test**: `lensSize("card") === 96`, `lensSize("link") === 46`, `lensSize("otro") === 22`; `lensKindFrom({dataset:{lens:"card"}}) === "card"`; `lensKindFrom(null) === "default"`.
- [ ] **Step 2:** Ejecutar; falla.
- [ ] **Step 3:** Implementar; añadir `data-lens="card"` a las tarjetas y portadas de caso y `data-lens="link"` a enlaces y botones.
- [ ] **Step 4:** Ejecutar; pasa. Verificación: en pantalla táctil no aparece el cursor ni Lenis.
- [ ] **Step 5: Commit** `feat: lens cursor and smooth scrolling`.

### Task 11: Entrada del anillo y wordmark que se acopla

**Files:**
- Create: `src/scripts/intro.js`, `src/components/Intro.astro`, `tests/intro.test.mjs`
- Modify: `src/layouts/Base.astro`, `src/content/pages/index.html` (wordmark de portada como elemento compartido), `src/scripts/header-logo.js` (nuevo, sustituye al fragmento de `public/site.js`)

**Interfaces:**
- Produces: `shouldPlayIntro(input: { pathname: string; seen: boolean; mode: "full" | "reduced"; jsEnabled?: boolean }): boolean` (verdadero solo en `/` o `/index.html`, primera vez de la visita, modo `full`); `playIntro(gsap: object, opts: { onDone: () => void }): { skip: () => void }`; `dockLogo(gsap, ScrollTrigger): () => void` (el wordmark se encoge y se acopla a la esquina de la cabecera con el scroll, `scrub`).

- [ ] **Step 1: Test**: `shouldPlayIntro({pathname:"/",seen:false,mode:"full"})` → `true`; con `seen:true` → `false`; `pathname:"/kroma-living.html"` → `false`; `mode:"reduced"` → `false`; `jsEnabled:false` → `false`.
- [ ] **Step 2:** Ejecutar; falla.
- [ ] **Step 3:** Implementar la secuencia del diseño: 0,0 s anillo (SVG de radio 70, contador 000→100, texto «María Valle · diseñadora de marca y digital · portfolio» girando); 2,5 s círculo de papel que descubre la web (`clip-path: circle`); 3,2 s logo al sitio de wordmark; 3,6 s entrada escalonada del menú y la portada. Clic o Esc la saltan. Guarda `mv-intro` en `sessionStorage`. El overlay solo se muestra si hay JavaScript (clase en `<html>` añadida por un script en línea mínimo); si falla, el contenido nunca queda oculto.
- [ ] **Step 4:** Ejecutar; pasa. Verificación en el navegador: entrada completa a 1280×720 y 375×812, salto con Esc, segunda visita sin entrada, enlace directo a una ficha sin entrada.
- [ ] **Step 5: Commit** `feat: ring intro and docking wordmark`.

---

## Fase 4: escenas de la portada

### Task 12: Sistema de apariciones y portada

**Files:**
- Create: `src/scripts/reveal.js`, `tests/reveal.test.mjs`
- Modify: `src/content/pages/index.html`, `src/styles/motion.css`

**Interfaces:**
- Produces: `countValue(target: number, progress: number, decimals?: number): number` (0 a `target`, redondeado); `initReveals(gsap, ScrollTrigger): () => void` aplica `[data-reveal="lines"|"clip"|"count"|"fade"]` con los tokens de `motion.js`; sin script o en modo reducido, todo es visible.

- [ ] **Step 1: Test**: `countValue(450, 0.5)` → `225`; `countValue(15, 1)` → `15`; `countValue(4.9, 1, 1)` → `4.9`; con `progress: -1` → `0`.
- [ ] **Step 2:** Ejecutar; falla.
- [ ] **Step 3:** Implementar `reveal.js` y marcar la portada (líneas que suben con máscara, imágenes que se destapan, cifras que cuentan, wordmark protagonista). Un único bloque de código para todos los textos e imágenes.
- [ ] **Step 4:** Ejecutar; pasa.
- [ ] **Step 5: Commit** `feat: reveal system and animated hero`.

### Task 13: Galería horizontal anclada

**Files:**
- Create: `src/scripts/scenes/work-gallery.js`, `tests/gallery.test.mjs`
- Modify: `src/content/pages/index.html` (sección «Trabajo seleccionado» con los 6 casos actuales), `src/styles/motion.css`

**Interfaces:**
- Produces: `galleryShift(input: { progress: number; trackWidth: number; viewportWidth: number; padding: number }): number` (`-clamp(progress) * max(0, trackWidth - viewportWidth + padding)`); `galleryIndex(progress: number, n: number): number` (de 1 a `n`); `initWorkGallery(gsap, ScrollTrigger): () => void` (ancla, mueve la pista, parallax de imágenes un 11 %, contador 01/06 y barra; por debajo de 820 px o con puntero táctil usa `overflow-x: auto` con `scroll-snap-type: x mandatory`).

- [ ] **Step 1: Test**: `galleryShift({progress:0.5,trackWidth:2400,viewportWidth:1000,padding:50})` → `-725`; con `progress: 2` → `-1450`; `trackWidth` menor que el viewport → `0`; `galleryIndex(0,6)` → `1`; `galleryIndex(1,6)` → `6`; `galleryIndex(0.5,6)` → `4`.
- [ ] **Step 2:** Ejecutar; falla.
- [ ] **Step 3:** Implementar; ejemplos de casos: Kroma, Yugo, ArrayGo, La Nucía ONE, Melendo, Marca en papel (orden y líneas de resultado actuales de la portada).
- [ ] **Step 4:** Ejecutar; pasa. Verificación en el navegador a 1280×720: casos de lado a lado con profundidad; a 375×812: deslizamiento horizontal nativo, sin scroll horizontal de página.
- [ ] **Step 5: Commit** `feat: pinned horizontal work gallery`.

### Task 14: Anillo de disciplinas con ventanita

**Files:**
- Create: `src/data/disciplinas.js`, `src/scripts/scenes/discipline-ring.js`, `tests/ring.test.mjs`
- Modify: `src/content/pages/index.html` (sección «Por disciplina», tono `ink`), `src/styles/motion.css`

**Interfaces:**
- Produces: `ringPositions(input: { n: number; progress: number; cx: number; cy: number; r: number; turns?: number }): Array<{ x: number; y: number; angle: number }>` con `angle_i = (i/n)*2π + progress*2π*turns - π/2` (turns por defecto 0,82) normalizado a [0, 2π); `activeIndex(positions): number` (el más cercano a π, el lado izquierdo); `nextExample(index: number, len: number): number`; `DISCIPLINAS: Array<{ slug: string; es: string; en: string; count: number; examples: Array<{ href: string; img: string; es: string; en: string; lineEs: string; lineEn: string }> }>` (5 disciplinas, hasta 3 ejemplos); `initDisciplineRing(gsap, ScrollTrigger): () => void` (limpia su `setInterval` de 1700 ms).

- [ ] **Step 1: Test**: con `n: 5, progress: 0, cx: 0, cy: 0, r: 100`, `positions[0].angle` ≈ `3π/2` (parte superior) y `activeIndex(positions)` → `4`; `nextExample(2,3)` → `0`; en `DISCIPLINAS`, `count` coincide con las tarjetas de `src/content/pages/trabajo.html` por `data-cats` (`branding` 5, `web` 7, `campanas` 5, `redes` 4, `print` 2).
- [ ] **Step 2:** Ejecutar; falla.
- [ ] **Step 3:** Implementar anillo giratorio, centro con número de proyectos y ventanita bajo el título activo (imagen, nombre, línea de resultado, puntos; entra con `scale` y `opacity`, ejemplos que se deslizan); pulsar la ventanita abre el caso y pulsar el título va a `trabajo.html#<slug>`. En móvil la ventanita aparece al llegar cada categoría al centro; etiquetas cortas y radio menor.
- [ ] **Step 4:** Ejecutar; pasa. Verificación en el navegador: ventanita sigue al título, un solo temporizador activo, sin recortes a 1280×720 y 375×812.
- [ ] **Step 5: Commit** `feat: discipline ring with preview window`.

### Task 15: Sobre mí en la portada y contacto

**Files:**
- Create: `src/scripts/scenes/about.js`, `tests/about.test.mjs`
- Modify: `src/content/pages/index.html`

**Interfaces:**
- Produces: `litWords(progress: number, total: number): number` (`round(clamp(progress) * total)`); `initAbout(gsap, ScrollTrigger): () => void` (cifras que cuentan con `countValue`; titular que se ilumina palabra a palabra; contacto en tono `ink` con la lente).

- [ ] **Step 1: Test**: `litWords(0.5, 10)` → `5`; `litWords(1.4, 10)` → `10`; `litWords(-1, 10)` → `0`.
- [ ] **Step 2:** Ejecutar; falla.
- [ ] **Step 3:** Implementar; botones rectangulares; pie con los enlaces legales.
- [ ] **Step 4:** Ejecutar; pasa.
- [ ] **Step 5: Commit** `feat: about figures, word highlight and contact scene`.

---

## Fase 5: navegación continua y resto de páginas

### Task 16: `ClientRouter`, círculo entre páginas y ciclo de vida

**Files:**
- Create: `src/scripts/transitions.js`, `src/scripts/lifecycle.js`, `tests/transitions.test.mjs`, `tests/browser/navigation-check.js`
- Modify: `src/layouts/Base.astro` (`<ClientRouter />`, `transition:persist` en cabecera, `#lens` y `#tone-bg`), `public/site.js` (retirar lo ya portado: idioma, filtros, `fitFigures`, `lazyVideos`, `playInView` pasan a `src/scripts/*.js` sin cambiar su comportamiento)

**Interfaces:**
- Produces: `circleRadius(input: { x: number; y: number; width: number; height: number }): number` (`hypot(max(x, width - x), max(y, height - y))`); `initTransitions(gsap): () => void` (en `astro:before-preparation` abre un círculo desde el punto del clic con el marco de movimiento y en `astro:after-swap` lo cierra; en modo reducido, fundido de 0,2 s); `lifecycle.js` exporta `mount(fn: () => () => void): void` que ejecuta `fn` en `astro:page-load` y su limpieza en `astro:before-swap`; en `astro:after-swap` reaplica `body[data-lang]` desde `mv-lang`; notifica la vista a Vercel Analytics.
- Consumes: todos los `init*` anteriores, registrados con `mount`.

- [ ] **Step 1: Test**: `circleRadius({x:0,y:0,width:1000,height:800})` → `Math.hypot(1000,800)`; `circleRadius({x:500,y:400,width:1000,height:800})` → `Math.hypot(500,400)`. `navigation-check.js` (para pegar en el navegador): navega home → ficha → home diez veces, cuenta `ScrollTrigger.getAll().length`, temporizadores de la ventanita y que `document.body.dataset.lang` no cambia.
- [ ] **Step 2:** Ejecutar `node --test`; falla.
- [ ] **Step 3:** Implementar; el idioma no parpadea, `trabajo.html#branding` aplica el filtro tras la navegación, el botón Atrás restaura la posición.
- [ ] **Step 4:** Ejecutar; pasa. Verificación en el navegador con `navigation-check.js`: el número de disparadores vuelve al valor inicial en cada regreso a la portada.
- [ ] **Step 5: Commit** `feat: circle page transitions and lifecycle cleanup`.

### Task 17: Fichas, Trabajo, Sobre mí y páginas legales

**Files:**
- Modify: `src/content/pages/*.html`, `src/styles/motion.css`, `src/scripts/filters.js`

- [ ] **Step 1: Test**: ampliar `tests/design-rules.test.mjs`: todas las fichas tienen su bloque de resultados con `data-reveal` y su cierre con `data-tone="ink"` en el bloque de contacto; `tests/parity.test.mjs` sigue comprobando que el texto visible por idioma no cambia salvo la lista de excepciones (eyebrows).
- [ ] **Step 2:** Ejecutar; falla.
- [ ] **Step 3:** Aplicar el lenguaje común: título con máscara, imágenes y vídeos que se destapan, cifras que cuentan, «anterior/siguiente» que se desliza; Trabajo con tarjetas escalonadas y filtros con su estado en la dirección; Sobre mí y páginas legales sobrias. Se conservan vídeos de presentación por idioma, mockups, galerías y cifras con los colores de cada caso.
- [ ] **Step 4:** Ejecutar; pasa. Verificación de tres fichas (`bb`, `so`, estándar) y de `trabajo.html` a 1280×720 y 375×812, en ES y EN.
- [ ] **Step 5: Commit** `feat: unified motion on case, work, about and legal pages`.

---

## Fase 6: revisión y cierre

### Task 18: Presupuestos, accesibilidad y navegadores

**Files:**
- Create: `tests/budget.test.mjs`

- [ ] **Step 1: Test** `budget.test.mjs`: la suma gzip de los JavaScript de `dist/_astro/` es de menos de 150 KB; `dist/index.html` pesa menos de 120 KB; ningún JavaScript de terceros referenciado en `dist/`.
- [ ] **Step 2:** Ejecutar; ajustar importaciones (solo `ScrollTrigger` y `CustomEase` de GSAP).
- [ ] **Step 3:** Revisión manual en el navegador de pruebas: teclado completo (Tab, espacio, flechas, Esc), «reducir movimiento» y `mv-motion=pause`, JavaScript desactivado, 60 fps de las escenas ancladas con CPU ralentizada, enlace directo con ancla, y comprobación en Safari/iOS y Firefox si María puede probarlas.
- [ ] **Step 4:** `impeccable detect` sobre `dist/*.html`: sin fallos de contraste ni encabezados.
- [ ] **Step 5: Commit** `test: bundle budgets and accessibility review`.

### Task 19: Documentación, licencias y entrega

**Files:**
- Modify: `LICENCIAS.md` (no se sube), `DESIGN.md`, `PRODUCT.md`, `.impeccable/design.json`, `CLAUDE.md`

- [ ] **Step 1:** Anotar en `LICENCIAS.md` GSAP, ScrollTrigger, CustomEase y Lenis con la licencia vigente verificada al instalar (leer `node_modules/*/LICENSE`).
- [ ] **Step 2:** Actualizar `DESIGN.md` y `.impeccable/design.json` a la dirección nueva (papel/índigo con fundido, esquinas de 4 px, Syne 600, lente y anillo como hilo); `PRODUCT.md` solo si cambia algo del producto.
- [ ] **Step 3:** `CLAUDE.md`: flujo Astro, rama, qué se publica, qué probar antes de pedir un push.
- [ ] **Step 4:** `npm test` completo y compilación con `VERCEL_ENV=production` (debe fallar por los `[PENDIENTE]`, como estaba previsto).
- [ ] **Step 5: Commit** `docs: update design context, claude.md and licences`; después, sincronizar el clon de GitHub Desktop con `git fetch` desde la carpeta del proyecto y pedir a María que suba la rama.
