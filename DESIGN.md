---
name: María Valle — Portfolio
description: Portfolio bilingüe de una diseñadora de marca y digital: papel cálido, titulares en Syne y píldoras suaves, con la historia delante de la forma.
colors:
  indigo-ink: "#29204F"
  lavender: "#7775B5"
  lavender-300: "#A8A6D2"
  lavender-100: "#DCDBEC"
  lilac-tint: "#EEEDF6"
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
    letterSpacing: "0.18em"
rounded:
  sm: "6px"
  md: "12px"
  lg: "20px"
  xl: "32px"
  pill: "999px"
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
    rounded: "{rounded.pill}"
    padding: "15px 26px"
  button-solid-hover:
    backgroundColor: "{colors.lavender}"
    textColor: "#FFFFFF"
  button-line:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.indigo-ink}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
  button-coral:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.ink-night}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
  chip:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.indigo-ink}"
    rounded: "{rounded.pill}"
    padding: "11px 16px"
  chip-active:
    backgroundColor: "{colors.indigo-ink}"
    textColor: "{colors.paper}"
  result-tile:
    backgroundColor: "{colors.lilac-tint}"
    textColor: "{colors.ink-night}"
    rounded: "{rounded.lg}"
    padding: "32px"
---

# Design System: María Valle — Portfolio

## Overview

**Creative North Star: "El cuaderno de una periodista que diseña"**

La web se lee como las páginas de un cuaderno bien llevado: primero la historia, luego la forma. Papel cálido de fondo, titulares grandes en Syne con el interlineado casi pegado, texto corrido en DM Sans y mucho aire entre bloques. Cada caso sigue el mismo orden (qué es, qué hice, qué resultó) para que se pueda escanear en un minuto y leer a fondo si interesa.

El tono visual es **editorial y cuidado**, con un toque de juego medido: Mini María (la mascota) y el patrón de letras son los únicos elementos lúdicos. El resto es sobrio por función: color plano, hairlines de 1 px y una sola mano de coral como acento. Los colores de cada caso (los de la marca del cliente) entran solo dentro de sus propias fichas; la web no los toma prestados.

**Key Characteristics:**
- Papel crudo (`#FAF8F3`) como lienzo; nunca blanco puro de fondo de página.
- Titulares en Syne 600 con tracking negativo; texto en DM Sans 16 px.
- Píldoras y radios generosos (20–32 px); hairlines de 1 px, nunca bordes pesados.
- Coral como único acento cálido; lavanda para estados y secundarios.
- Cifras de resultado grandes, en una sola fila, siempre con su etiqueta.
- Bilingüe: cada bloque de texto existe en ES y EN con la misma jerarquía.

## Colors

Paleta Principal (morados) como base y Naranja (coral y arena) como acento cálido, ambas del sistema «María Valle Design System». Los neutros son cálidos y teñidos de violeta, nunca grises fríos.

### Primary
- **Tinta índigo** (`#29204F`): texto principal, titulares, botones sólidos, chip activo y fondo de las bandas oscuras. Es el color de la voz.

### Secondary
- **Lavanda** (`#7775B5`): estados hover, eyebrows y detalles de marca. Con `#A8A6D2`, `#DCDBEC` y `#EEEDF6` forma la rampa de lavados para fondos de bloque.

### Tertiary
- **Coral** (`#F1997B`): subrayado de los enlaces, selección de texto, puntito de las líneas de resultado y botón destacado del bloque de contacto. `#FBE3D8` para lavados cálidos.

### Neutral
- **Papel** (`#FAF8F3`): fondo de página.
- **Niebla** (`#F2EFEA`): fondos hundidos y huecos de imagen.
- **Arena** (`#D4D2C7`): neutro cálido que acompaña al coral.
- **Tinta noche** (`#1A1535`): texto de lectura larga sobre papel.
- **Violeta sombra** (`#4A4358`) y **Piedra** (`#B6B1A6`): texto secundario y terciario.
- **Bordes** (`#E6E2DA` suave, `#CFCABE` por defecto): hairlines de 1 px.

### Named Rules
**The One Warm Accent Rule.** El coral aparece en pequeñas dosis (subrayados, puntos, un botón por pantalla). Si un bloque necesita dos acentos cálidos, sobra uno.
**The Case Palette Rule.** Cada ficha puede definir su propia paleta (`--so-*`, `--b-*`, `--accent-soft`) para reflejar la marca del caso; esos colores no salen de su ficha ni sustituyen a los de María en cabecera, pie o contacto.

## Typography

**Display Font:** Syne (variable, 400–800, alojada en `fonts/`) con *DM Serif Display* y *Georgia* de reserva.
**Body Font:** DM Sans con *Inter* y la fuente del sistema de reserva (hoy cargada desde Google Fonts; ver nota en Do's and Don'ts).
**Label/Mono Font:** DM Sans en versalitas espaciadas; JetBrains Mono solo para código.

**Character:** Syne aporta geometría y carácter en los titulares; DM Sans, calma y legibilidad. La jerarquía se consigue con tamaño y espacio, no apilando pesos.

### Hierarchy
- **Display** (600, `clamp(44px, 7.4vw, 116px)`, 0.94): título de cada caso y wordmark de la portada.
- **Headline** (600, `clamp(32px, 4.2vw, 56px)`, 1): títulos de sección.
- **Title** (600, `clamp(21px, 2vw, 27px)`, 1.1): nombre de cada tarjeta de proyecto.
- **Body** (400, 16 px, 1.55): texto corrido; entradillas de 18 a 24 px con medida máxima de 44 a 58 caracteres.
- **Label** (600, 12 px, 0.18em, mayúsculas): eyebrows («por disciplina»), etiquetas de ficha y números de bloque.

### Named Rules
**The Tight Display Rule.** Los titulares de Syne llevan tracking negativo (-0.015em a -0.035em) y interlineado menor de 1,1; el cuerpo de texto nunca baja de 1,5.

## Layout

Contenedor centrado de 1280 px con márgenes laterales fluidos (`clamp(20px, 4vw, 48px)`). Las fichas usan bloques de dos columnas (etiqueta 4/12 y contenido 8/12) que pasan a una columna por debajo de 820 px; la galería es una rejilla de 12 columnas con huecos de `clamp(12px, 1.6vw, 20px)`. Las tarjetas de proyecto van en 3 columnas, 2 por debajo de 980 px y 1 por debajo de 620 px. Separación vertical generosa entre secciones (`clamp(56px, 9vh, 110px)`), con escala base de 4 px. La cabecera es fija y translúcida (64 px, 104 px en móvil) y el logo se oculta mientras se ve el wordmark de la portada.

## Elevation & Depth

Casi plana. La profundidad se transmite con capas tonales (papel, niebla, lavados de lavanda) y hairlines; la sombra solo responde a estado o flota por encima del contenido, siempre teñida de violeta.

### Shadow Vocabulary
- **Apenas** (`0 1px 2px rgba(41,32,79,.06)`): cabecera al hacer scroll y selector de idioma.
- **Reposo** (`0 2px 6px rgba(41,32,79,.08)`): tarjetas en reposo.
- **Flotante** (`0 8px 24px rgba(41,32,79,.10)`): paneles y teléfonos de mockup.
- **Brillo coral** (`0 12px 32px rgba(241,153,123,.35)`): reservada al botón coral del contacto.

### Named Rules
**The Tinted Shadow Rule.** Ninguna sombra es gris neutro: siempre `rgba(41, 32, 79, …)` o coral.

## Shapes

Lenguaje de formas blando: píldoras para botones, chips y selector de idioma; 20 px para tarjetas, fichas y cifras de resultado; 32 px para portadas, vídeos y bandas grandes; 12 px para campos. Bordes de 1 px (`#E6E2DA`); el borde de 1,5 px solo en botones de contorno. Las imágenes de proyecto se recortan con esos mismos radios.

## Components

### Buttons
- **Shape:** píldora (999 px), 15/26 px de relleno, texto DM Sans 600 de 15 px.
- **Primary (`btn--solid`):** índigo con texto papel; hover en lavanda con texto blanco.
- **Line (`btn--line`):** fondo blanco, borde 1,5 px `#CFCABE`; hover pasa el borde a índigo.
- **Coral (`btn--coral`):** coral con texto tinta noche y brillo coral; hover a papel. Solo en el contacto.
- **Press:** `scale(.97)`. La flecha avanza 3 px con curva de muelle.

### Chips (filtros)
- **Style:** píldora blanca con borde `#CFCABE`, 14 px 600; el contador va en 12 px.
- **State:** activo en índigo con texto papel; el filtro se anuncia con `aria-pressed`.

### Cards (proyectos)
- **Corner Style:** 20 px sobre una imagen 4:3; el zoom de la imagen (1.035) es lento (1 s).
- **Body:** nombre en Syne 600, flecha que se desplaza 5 px, meta en gris y una línea de resultado con puntito coral.
- **Border / Shadow:** sin borde; sin sombra en reposo.

### Result tiles (cifras)
- **Style:** lavado del color de la ficha, 20 px, cifra en Syne que se ajusta al ancho para no partirse, etiqueta de 15 px debajo.

### Navigation
- Enlaces DM Sans 600 de 15 px con subrayado coral que crece en hover; el CV es una píldora índigo. Selector ES/EN en píldora translúcida. En móvil la navegación pasa a una segunda fila.

### Language switch and videos
- El texto cambia con `body[data-lang]`; los vídeos de presentación (16:9, 20–32 px, fondo del color del caso) se reproducen solo al entrar en pantalla y respetan `prefers-reduced-motion`.

### Mini María (mascota)
- Flota despacio y parpadea; es la única animación lúdica. Nunca menor de 48 px.

> **Dirección declarada pendiente.** María ha descrito los componentes como «sobrios y precisos». La web actual usa píldoras y radios generosos, que son los del sistema «María Valle Design System». No se ha rediseñado nada: cualquier cambio de forma pasa por una decisión expresa.

## Do's and Don'ts

### Do:
- **Do** mantener el papel `#FAF8F3` como fondo de página y reservar el blanco para superficies de tarjeta.
- **Do** usar Syne 600 con tracking negativo en titulares y DM Sans en el resto.
- **Do** dar a cada ficha la misma estructura: título, línea de resumen, ficha técnica, bloques numerados y resultado.
- **Do** mantener las cifras de resultado en una sola fila y con etiqueta.
- **Do** alojar las fuentes en `fonts/` y respetar `prefers-reduced-motion` en toda animación.
- **Do** escribir cada texto en ES y EN, con `alt` bilingüe en las imágenes informativas.

### Don't:
- **Don't** usar gradientes de marca, degradados de texto ni sombras grises neutras.
- **Don't** mezclar morado y coral como colores co-protagonistas en la misma composición.
- **Don't** poner el patrón de letras como fondo repetido de página completa.
- **Don't** usar emoji como icono de interfaz.
- **Don't** cargar fuentes ni scripts de servidores de terceros: hoy `colors_and_type.css` importa DM Sans de Google Fonts y debe alojarse en la propia web.
- **Don't** usar efecto cristal (`backdrop-filter`) en superficies nuevas: el sistema de marca lo marca como ajeno, aunque la cabecera y el selector de idioma actuales lo usan.
