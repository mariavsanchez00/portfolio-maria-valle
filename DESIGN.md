---
name: María Valle — Portfolio
description: Portfolio bilingüe de una diseñadora de marca y digital: la web alterna papel e índigo con un fundido ligado al scroll, titulares en Syne, esquinas de 4 px y un movimiento sobrio (anillo, lente y galería horizontal) que siempre se puede pausar.
colors:
  indigo-ink: "#29204F"
  indigo-700: "#3A2F6E"
  indigo-500: "#5A4FA0"
  lavender: "#7775B5"
  lavender-300: "#A8A6D2"
  lavender-100: "#DCDBEC"
  lilac-tint: "#EEEDF6"
  muted-text: "#645FA0"
  muted-text-on-ink: "#B7B5DD"
  tone-ink-muted: "#B5B3D6"
  coral: "#F1997B"
  coral-100: "#FBE3D8"
  sand: "#D4D2C7"
  paper: "#FAF8F3"
  fog: "#F2EFEA"
  ink-night: "#1A1535"
  shadow-violet: "#4A4358"
  stone: "#B6B1A6"
  border-soft: "#E6E2DA"
  border-default: "#CFCABE"
typography:
  display:
    fontFamily: "Syne, DM Serif Display, Georgia, serif"
    fontSize: "clamp(44px, 7.4vw, 116px)"
    fontWeight: 600
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Syne, DM Serif Display, Georgia, serif"
    fontSize: "clamp(32px, 4.2vw, 56px)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Syne, DM Serif Display, Georgia, serif"
    fontSize: "clamp(21px, 2vw, 27px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  body:
    fontFamily: "DM Sans, Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "DM Sans, Inter, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.04em"
rounded:
  sm: "3px"
  md: "4px"
  lg: "4px"
  xl: "4px"
  circle: "50%"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  xxl: "96px"
components:
  button-solid:
    backgroundColor: "{colors.indigo-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "15px 26px"
  button-solid-hover:
    backgroundColor: "{colors.indigo-700}"
    textColor: "#FFFFFF"
  button-line:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.indigo-ink}"
    rounded: "{rounded.md}"
    padding: "15px 26px"
  button-coral:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.ink-night}"
    rounded: "{rounded.md}"
    padding: "15px 26px"
  case-card:
    backgroundColor: "{colors.indigo-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "0"
  result-tile:
    backgroundColor: "transparent"
    textColor: "{colors.indigo-ink}"
    rounded: "{rounded.lg}"
    padding: "32px"
---

# Design System: María Valle — Portfolio

## Overview

**Creative North Star: "El cuaderno de una periodista que diseña, con luz de escenario"**

La web se lee como un cuaderno bien llevado: primero la historia, luego la forma. Sobre ese papel cálido se añade una sola idea de dirección: la página **alterna dos tonos, papel e índigo**, y cambia de uno a otro con un fundido ligado al scroll, no con un corte. El papel es para leer y ver casos; el índigo, para los momentos de impacto (la entrada, la rueda de disciplinas, el contacto). Todo lo demás es sobrio por función: color plano, hairlines de 1 px, esquinas de 4 px y movimiento con intención.

El movimiento es parte del diseño, pero nunca obligatorio: la web se lee completa sin JavaScript, con el sistema en «reducir movimiento» o con el interruptor «Pausar movimiento» del pie. Los colores de cada caso (los de la marca del cliente) entran solo dentro de sus propias fichas; la web no los toma prestados.

**Key Characteristics:**
- Dos tonos con fundido: papel (`#FAF8F3`) e índigo (`#29204F`); nunca blanco puro de fondo de página.
- Titulares en Syne 600 con tracking negativo; texto en 16 px. Sin etiquetas pequeñas sobre los titulares (nada de «eyebrows»).
- Una sola geometría: esquinas de 4 px como máximo y hairlines de 1 px. Los círculos solo son círculos (puntos, lente, anillo).
- Coral como único acento cálido; lavanda para estados y secundarios.
- Seis casos completos con la misma estructura (encargo, idea, sistema, piezas, resultado) y el resto en un archivo compacto; cada caso lleva al siguiente.
- Escenas con una forma de moverse cada una: galería horizontal anclada de tarjetas verticales, la cadena «Así llevo una marca», piezas en horizontal dentro de cada caso, cifras que cuentan y transición circular entre páginas.
- Cifras de resultado grandes, en una sola fila, siempre con su etiqueta.
- Bilingüe: cada bloque de texto existe en ES y EN con la misma jerarquía.

## Colors

Paleta Principal (morados) como base y Naranja (coral y arena) como acento cálido, ambas del sistema «María Valle Design System». Los neutros son cálidos y teñidos de violeta, nunca grises fríos.

### Primary
- **Tinta índigo** (`#29204F`): texto principal sobre papel, titulares, botones sólidos, chip activo y fondo del tono índigo. Es el color de la voz.
- **Índigo 700** (`#3A2F6E`) e **índigo 500** (`#5A4FA0`): hover de botones sólidos y de enlaces.

### Secondary
- **Lavanda** (`#7775B5`): subrayado de enlaces, estados de foco y detalles de marca; no se usa para texto pequeño. Con `#A8A6D2`, `#DCDBEC` y `#EEEDF6` forma la rampa de lavados.
- **Lavanda de texto** (`#645FA0` sobre papel, `#B7B5DD` sobre índigo): texto secundario pequeño que llega a 4,5:1.

### Tertiary
- **Coral** (`#F1997B`): subrayado de los enlaces, selección de texto, puntos activos y el botón destacado del contacto. `#FBE3D8` para lavados cálidos.

### Neutral
- **Papel** (`#FAF8F3`): fondo del tono papel.
- **Niebla** (`#F2EFEA`): fondos hundidos y huecos de imagen.
- **Arena** (`#D4D2C7`): neutro cálido que acompaña al coral.
- **Tinta noche** (`#1A1535`): texto de lectura larga sobre papel.
- **Violeta sombra** (`#4A4358`) y **Piedra** (`#B6B1A6`): texto secundario y terciario sobre papel; sobre índigo, `#B5B3D6`.
- **Bordes** (`#E6E2DA` suave, `#CFCABE` por defecto): hairlines de 1 px.

### Tone system
`src/scripts/tone.js` define dos tonos y los mezcla canal a canal:

| Tono | Fondo | Texto | Secundario | Acento |
| --- | --- | --- | --- | --- |
| **papel** | `#FAF8F3` | `#29204F` | `#4A4358` | `#F1997B` |
| **ink** (índigo) | `#29204F` | `#FAF8F3` | `#B5B3D6` | `#F1997B` |

Cada sección declara `data-tone="paper|ink"`. El cambio ocupa el 25 % de la altura de la pantalla, centrado en el límite entre secciones. El texto cruza más deprisa que el fondo (curva suave entre 0,4 y 0,6) para que no se pierda en el punto medio. Las variables (`--bg`, `--fg`, `--muted`, `--accent`, `--line`, `--tone-t`) viven en `:root` y en la capa fija `#tone-bg`. Sin script, la página se queda en papel.

### Named Rules
**The One Warm Accent Rule.** El coral aparece en pequeñas dosis (subrayados, puntos, un botón por pantalla). Si un bloque necesita dos acentos cálidos, sobra uno.
**The Case Palette Rule.** Cada ficha puede definir su propia paleta (`--so-*`, `--b-*`, `--accent-soft`) para reflejar la marca del caso; esos colores no salen de su ficha ni sustituyen a los de María en cabecera, pie o contacto. El texto de acento de una ficha se mezcla con la tinta del caso (`color-mix` 45/55) para llegar a 4,5:1.
**The Readable Muted Rule.** El texto secundario pequeño usa `--muted-text` (`#645FA0`) o `--muted-text-on-ink`; el lavanda de marca queda para titulares grandes y líneas.

## Typography

**Display Font:** Syne (variable, 400–800, alojada en `public/fonts/`) con *DM Serif Display* y *Georgia* de reserva.
**Body Font:** DM Sans está declarada con *Inter* y la fuente del sistema de reserva, pero no hay archivo de DM Sans: hoy el texto se ve con Inter o la fuente del sistema. Decidir si se aloja o se cambia la declaración está pendiente (ver `LICENCIAS.md`); no se carga nunca desde Google.
**Case fonts:** Outfit, Montserrat y MuseoModerno, alojadas en `public/fonts/` (`src/styles/brand-fonts.css`), solo para las muestras de tipografía de las fichas de Kroma, La Nucía y Melendo.

**Character:** Syne aporta geometría y carácter en los titulares; el cuerpo, calma y legibilidad. La jerarquía se consigue con tamaño y espacio, no apilando pesos.

### Hierarchy
- **Display** (600, `clamp(44px, 7.4vw, 116px)`, 0.94): título de cada caso y titular de la portada.
- **Headline** (600, `clamp(32px, 4.2vw, 56px)`, 1): títulos de sección.
- **Title** (600, `clamp(21px, 2vw, 27px)`, 1.1): nombre de cada tarjeta de proyecto.
- **Body** (400, 16 px, 1.55): texto corrido; entradillas de 18 a 24 px con medida máxima de 44 a 58 caracteres.
- **Label** (600, 12–14 px): etiquetas de ficha, contadores y números de bloque, sin mayúsculas forzadas ni sobre titulares.

### Named Rules
**The Tight Display Rule.** Los titulares de Syne llevan tracking negativo (-0.015em a -0.035em) y interlineado menor de 1,1; el cuerpo de texto nunca baja de 1,5.

## Layout

Contenedor centrado de 1280 px con márgenes laterales fluidos (`clamp(20px, 4vw, 48px)`). Las fichas usan bloques de dos columnas (etiqueta 4/12 y contenido 8/12) que pasan a una columna por debajo de 820 px; la galería es una rejilla de 12 columnas. Las tarjetas de proyecto van en 3 columnas, 2 por debajo de 980 px y 1 por debajo de 620 px. Separación vertical generosa entre secciones (`clamp(56px, 9vh, 110px)`), con escala base de 4 px. La cabecera es fija; al hacer scroll toma el tono vigente con un 90 % de opacidad y el logo se oculta mientras se ve el titular de la portada.

### Escenas de la portada
Cada escena funciona sin JavaScript (lista de enlaces, fila con scroll horizontal y snap) y el script solo la mejora, solo con puntero fino, pantalla ancha y movimiento completo:
- **Entrada:** un anillo que se cierra, el logo que se acopla a la cabecera y el titular que sube por líneas (`src/scripts/intro.js`). Solo en la primera carga del documento.
- **Marcas, de principio a fin:** galería horizontal anclada con las tarjetas verticales de los seis casos completos; pasan de lado a lado mientras se hace scroll, con un contador y una barra de avance (`FeaturedCards.astro`, `scenes/work-gallery.js`).
- **Así llevo una marca:** sobre índigo, un anillo de piezas reales de los casos gira con el scroll; la fase activa (idea, identidad, papel, espacio, web, redes) sale grande en el centro y sus piezas se encienden. Sin JavaScript es la lista de las seis fases con sus miniaturas (`BrandChain.astro`, `scenes/brand-chain.js`).
- **Más trabajo:** el archivo en filas (nombre, disciplinas, año); con ratón, la fila señalada enseña su miniatura (`ArchiveList.astro`, `scenes/archive-peek.js`).

### Ficha de caso completo
Una sola plantilla para los seis destacados (`CasePage.astro`, `src/styles/case.css`, `scenes/case-page.js`). Los datos viven en `src/data/casos.js` y el contenido en `src/content/casos/<slug>.js`.
1. **Portada** a pantalla completa con el color de la marca, nombre, una línea y tres datos; a la derecha, la imagen protagonista vertical.
2. **Índice lateral** fijo (01 El encargo, 02 La idea, 03 El sistema, 04 Las piezas, 05 El resultado) que marca la parte que se lee; en móvil, una fila fija bajo la cabecera.
3. **Las piezas** se anclan y pasan de lado a lado con el scroll en pantallas anchas; si no, fila con snap.
4. **Siguiente caso** a todo el ancho con su color y su portada; el sexto lleva al primero.

Las fichas del archivo conservan su cuerpo y su miga es «Trabajo / Más trabajo»; su anterior/siguiente recorre solo el archivo.
- **Sobre mí:** palabras que se encienden con el scroll (`scenes/about.js`).

## Elevation & Depth

Casi plana. La profundidad se transmite con el cambio de tono (papel, índigo), capas tonales (niebla, lavados de lavanda) y hairlines; la sombra solo responde a estado o flota por encima del contenido, siempre teñida de violeta.

### Shadow Vocabulary
- **Apenas** (`0 1px 2px rgba(41,32,79,.06)`): cabecera al hacer scroll y selector de idioma.
- **Reposo** (`0 2px 6px rgba(41,32,79,.08)`): tarjetas en reposo.
- **Flotante** (`0 8px 24px rgba(41,32,79,.10)`): paneles y teléfonos de mockup.
- **Miniatura** (`0 18px 48px rgba(41,32,79,.14)`): la miniatura de las filas de «Más trabajo».

### Named Rules
**The Tinted Shadow Rule.** Ninguna sombra es gris neutro: siempre `rgba(41, 32, 79, …)`.

## Shapes

Una sola geometría: esquinas de **4 px** en botones, chips, tarjetas, fichas, cifras, vídeos y selector de idioma (`--r-md`, `--r-lg`, `--r-xl` y `--r-pill` valen 4 px; `--r-sm`, 3 px). Los círculos (50 %) se reservan a puntos, la lente del cursor y el anillo de disciplinas. Bordes de 1 px (`#E6E2DA` suave, `#CFCABE` por defecto); el de 1,5 px solo en botones de contorno. Las imágenes de proyecto se recortan con esos mismos radios.

## Motion

Los tokens viven en `src/scripts/motion.js` y, para CSS, en `colors_and_type.css`.

- **Curvas:** de entrada `cubic-bezier(.22,1,.36,1)` (`mvEnter`: llegan y se posan) y de estado `cubic-bezier(.65,0,.35,1)` (`mvState`: pasan de un estado a otro). Muelle `cubic-bezier(.34,1.56,.64,1)` solo para las flechas de los botones.
- **Duraciones:** entradas de 0,8 s, estados de 0,3 s, escalonado de 60 ms; transiciones de estado en CSS de 140, 240 y 420 ms.
- **Sistema de apariciones (`data-reveal`):** `lines` (texto con máscara que sube), `clip` (imagen o vídeo que se destapa), `count` (cifras que cuentan respetando miles y decimales de cada idioma) y `fade` (bloques sueltos). Con movimiento reducido o si el script falla, todo es visible.
- **Lente (cursor):** círculo de 22 px con `mix-blend-mode: difference` que pasa a 46 px sobre enlaces y botones y a 96 px sobre las tarjetas de caso. Solo con puntero fino y movimiento completo; el cursor del sistema se oculta salvo en campos de texto y vídeos con controles.
- **Transición entre páginas:** un velo índigo circular que se abre desde el punto pulsado; la cabecera, la lente y el fondo de tono persisten entre páginas (`ClientRouter` de Astro).
- **Pausa del movimiento:** `<html data-motion="reduced">` se activa si el sistema pide reducir el movimiento o si la visitante pulsa «Pausar movimiento» en el pie (se guarda en `localStorage["mv-motion"]`). La preferencia del sistema nunca se anula. En ese modo no hay animaciones ni transiciones, el scroll es nativo y todo el contenido se ve; el cambio de tono pasa a un fundido corto.

## Components

### Buttons
- **Shape:** esquinas de 4 px, 15/26 px de relleno, texto 600 de 15 px.
- **Primary (`btn--solid`):** índigo con texto papel; hover en índigo 700 con texto blanco.
- **Line (`btn--line`):** fondo blanco, borde 1,5 px `#CFCABE`; hover pasa el borde a índigo.
- **Coral (`btn--coral`):** coral con texto tinta noche; hover a papel. Solo en el contacto.
- **Ghost (`btn--ghost`):** borde y texto papel sobre fondos índigo.
- **Press:** `scale(.97)`. La flecha avanza 3 px con curva de muelle.

### Cards (casos completos)
- **Shape:** vertical 3:4, 4 px de esquina, fondo del color de la marca, portada recortada con su `object-position`, logo arriba a la izquierda y número arriba a la derecha. El zoom de la imagen es lento (1 s).
- **Hover:** con ratón, la portada cambia a una segunda pieza con un fundido de 0,5 s; con movimiento reducido no hay fundido.
- **Body:** nombre en Syne 600, flecha que se desplaza 5 px y disciplinas con el año.
- **Size:** en la galería anclada, `min(30vw, 56vh × 0,75)` de ancho; en Trabajo, rejilla de 3, 2 y 1 columnas.

### Archive rows (Más trabajo)
- Filas con hairline de 1 px: nombre en Syne 600 (20–28 px), disciplinas y año en el color secundario. El nombre se desplaza 8 px al señalar la fila; la miniatura 3:4 es decorativa (`alt=""`).

### Result tiles (cifras)
- **Style:** borde de 1 px, 4 px de esquina y sin relleno; cifra en Syne que se ajusta al ancho del contenedor para no partirse, etiqueta de 15 px debajo. Las cifras cuentan al entrar en pantalla.

### Navigation
- Enlaces de 15 px 600 con subrayado coral que crece en hover; el CV es un botón del tono vigente (`--fg` sobre `--bg`). Selector ES/EN con las mismas esquinas de 4 px. En móvil la navegación pasa a una segunda fila.

### Language switch and videos
- El texto cambia con `body[data-lang]`; los vídeos de presentación (16:9, 4 px, fondo del color del caso) se reproducen solo al entrar en pantalla y, con movimiento reducido, muestran póster y controles.

### Pausar movimiento
- Botón de 13 px en el pie (`aria-pressed`) que activa y desactiva el modo reducido. Siempre alcanzable por teclado.

## Do's and Don'ts

### Do:
- **Do** alternar papel e índigo con el fundido ligado al scroll, nunca con un corte.
- **Do** usar Syne 600 con tracking negativo en titulares y reservar el blanco para superficies de tarjeta y botones de contorno.
- **Do** dar a cada ficha la misma estructura: título, línea de resumen, ficha técnica, bloques numerados y resultado.
- **Do** mantener las cifras de resultado en una sola fila y con etiqueta.
- **Do** alojar las fuentes en `public/fonts/` y respetar `prefers-reduced-motion` y el interruptor de pausa en toda animación.
- **Do** dar a cada escena una versión sin JavaScript que sea una página completa (lista, fila con snap, texto visible).
- **Do** escribir cada texto en ES y EN, con `alt` bilingüe en las imágenes informativas.

### Don't:
- **Don't** usar píldoras ni radios mayores de 4 px; las formas redondas son solo círculos.
- **Don't** poner etiquetas pequeñas en mayúsculas encima de los titulares (eyebrows).
- **Don't** usar gradientes de marca, degradados de texto, brillos de color ni sombras grises neutras sobre papel.
- **Don't** mezclar morado y coral como colores co-protagonistas en la misma composición.
- **Don't** poner el patrón de letras como fondo repetido de página completa.
- **Don't** usar emoji como icono de interfaz.
- **Don't** cargar fuentes ni scripts de servidores de terceros; todo se aloja en la propia web.
- **Don't** usar efecto cristal (`backdrop-filter`) en superficies nuevas: la cabecera y el selector de idioma actuales lo usan.
- **Don't** hacer que el movimiento sea la única forma de llegar a un contenido.
