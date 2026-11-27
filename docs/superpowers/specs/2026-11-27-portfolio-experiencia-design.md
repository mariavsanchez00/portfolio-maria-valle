# Portfolio de María Valle: de web de páginas a experiencia

Diseño **aprobado por María el 27 de noviembre de 2026**. Escrito para que quien construya pueda planificar sin volver a preguntar. Lo que María decidió está marcado como **decidido por María**; lo que he decidido yo, como **mi decisión**.

## 1. Intención

María quiere que su portfolio transmita **más profesionalidad sin perder la esencia de la marca** (papel cálido, Syne, lila, coral, el lema «marcas que se sienten en casa»). Hoy le da «sensación de dibujos animados»: lila, coral y arena a la vez en bloques pastel, píldoras y esquinas muy redondas, Syne muy pesado, mascota flotando y patrón de letras. Quiere:

- una **animación de entrada** especial al abrir la web;
- **animaciones de entrada** sofisticadas, suaves y originales en el resto;
- **distintos efectos de scroll**: movimientos horizontales y circulares, y que el color de fondo cambie con el scroll con fundido gradual;
- un **cursor propio**;
- que navegar sea **una experiencia**, con todo coherente: «que no parezcan parches puestos ahí juntos».

Referencias que ha dado: `c-na.dev/explore` (escritorio 3D, descartado: pesa demasiado y sus casos son imagen y vídeo), `worksruthi.com` (cursor propio, marquesinas, personalidad) y `almorecapital.com` (GSAP + ScrollTrigger + Lenis, escenas ancladas). El tercer enlace, de X, no se pudo abrir.

Público: equipos y agencias que contratan, y clientes freelance (ver `PRODUCT.md`). Éxito: que le escriban o la contacten.

## 2. Objetivos, no objetivos y antiobjetivos

**Objetivos**
- Sensación de estudio serio y cuidado, con humor medido, nunca infantil.
- Un solo lenguaje de movimiento, forma y color en toda la web.
- Contenido y URLs actuales conservados; los 16 casos siguen igual de completos.
- Accesible (WCAG 2.2 AA, `prefers-reduced-motion`, teclado) y ligera de verdad.

**No objetivos**
- No se reescriben los textos de los casos ni se cambia su contenido.
- No se añade 3D en tiempo real ni librerías pesadas.
- No se cambia el hosting (Vercel) ni el flujo de María (GitHub Desktop).

**Antiobjetivos** (fracaso aunque «funcione»)
- Que se perciba como un conjunto de efectos pegados sin relación.
- Que vuelva la sensación de dibujos: mascota animada, colores pastel en bloque, píldoras, Syne en 800.
- Que el movimiento estorbe la lectura de los casos o rompa en móvil, Safari o con «reducir movimiento».
- Perder contenido, URLs compartidas o textos bilingües al migrar.

## 3. Restricciones

- **Bilingüe ES/EN**: cada texto, `alt` y `aria-label` en los dos idiomas (`lang="es"/"en"`, `body[data-lang]`, `data-alt-es/en`). Todo texto nuevo también.
- **Sin servidores de terceros**: GSAP, ScrollTrigger y Lenis se **alojan en la propia web** (instalados con npm y empaquetados por Astro), nunca desde un CDN; fuentes en la propia web. Se anotan en `LICENCIAS.md` (GSAP: licencia sin coste vigente; Lenis: MIT). Comprobar la licencia vigente al instalar.
- **Privacidad**: la entrada guarda una marca por visita en `sessionStorage` (nueva, además de `mv-lang` en `localStorage`). Es una preferencia técnica y no requiere consentimiento, pero hay que reflejarla en `cookies.html` y en `legal/negocio.json` si procede.
- **Datos legales**: sigue la regla de `CLAUDE.md`: la compilación de producción falla mientras `legal/negocio.json` tenga `[PENDIENTE]`. Se conserva en la migración.
- **Repositorio público** (`mariavsanchez00/portfolio-maria-valle`): `LICENCIAS.md` no se sube hasta que María lo decida. Las notas del proyecto no deben publicarse en la web.
- **María sube con GitHub Desktop** (clon en `Documents\GitHub\portfolio-maria-valle`); `gh` no tiene acceso al repositorio. El flujo es: commit en la carpeta del proyecto y `git pull --ff-only` desde el clon. **No se hace push ni despliegue sin su confirmación.** Se trabaja en rama, nunca en `main`.
- **URLs públicas**: se conservan (`index.html`, `trabajo.html`, `sobre-mi.html` y cada ficha con su `.html`) y las redirecciones de `vercel.json`. Si Astro no permite conservarlas tal cual, redirecciones 301 desde las antiguas.
- **Sin nombres de empleadores** ni disponibilidad, modalidad o ubicación en textos visibles (reglas de `CLAUDE.md`).
- **Impeccable** está activo en el proyecto (hooks, `PRODUCT.md`, `DESIGN.md`): al terminar, `DESIGN.md` y `.impeccable/design.json` se actualizan a la dirección nueva.

## 4. Enfoques considerados

| | Qué es | Pros | Contras |
| --- | --- | --- | --- |
| A | Seguir con HTML estático y añadir GSAP + ScrollTrigger + Lenis | Cambio acotado; sin reescribir | Transiciones entre páginas con salto de carga; scripts y estados repetidos en 19 páginas |
| B | Todo a mano, sin librerías | Ligero, sin licencias | Cientos de líneas frágiles; Safari y móvil; ajustes lentos |
| **C** | **Astro (salida estática) + GSAP + ScrollTrigger + Lenis** | **Cabecera, cursor, capa de color y scroll suave persisten entre páginas; transición de círculo en todos los navegadores; un solo layout; despliegue limpio; las notas del proyecto no se publican** | **Hay que migrar 19 páginas; riesgo de regresiones; más herramientas (Node, npm, build)** |

**Elegido por María: C.** Recomendación mía: A. María prefiere C por las transiciones continuas y la base más sólida. Los riesgos de C se tratan con la estrategia de migración de la sección 7.

## 5. Diseño decidido

### 5.1 Principios de coherencia (mi decisión, para cumplir «sin parches»)
1. **El círculo es el hilo**: anillo de la entrada, cursor lente, rueda de disciplinas, transición de página. Ningún otro motivo decorativo.
2. **Un solo marco de movimiento**: los mismos tokens de tiempo y curva en todo (ver 5.9).
3. **Una sola forma de aparecer**: texto con máscara que sube; imágenes y vídeos que se destapan con `clip-path`; cifras que cuentan. Nada más.
4. **Una sola geometría**: esquinas de 4 px, líneas finas de 1 px, sin píldoras.
5. **El marco es casi neutro y el color lo ponen los casos** (principio de galería).

### 5.2 Forma y tipografía (decidido por María: componentes «sobrios y precisos»; resto, mi decisión)
- Syne 600 en titulares (no 800), con tracking negativo; texto en DM Sans (se aloja en `fonts/`, ver `LICENCIAS.md`).
- Esquinas de 4 px; líneas de 1 px; botones rectangulares de 3 a 4 px; enlaces con subrayado.
- Se **eliminan los eyebrows** (los textos pequeños en mayúsculas sobre los títulos) en toda la web. **Decidido por María.** Los números «01 · El reto» de las fichas pasan a ir en la misma línea que el título (mi decisión).
- Se **retira Mini María** de la interfaz animada (mi decisión, confirmada por María al no corregirla). El patrón de letras deja de usarse como fondo; puede quedar como textura mínima en el contacto si el constructor ve que encaja (mi decisión).
- Los bloques pastel de resultados (`--accent-soft` por caso) pasan a líneas finas sin relleno.
- **Fondo de las fichas** (mi decisión): hoy cada ficha tiñe toda la página con el color de su marca (por ejemplo `--b-bg` y `--so-bg`). Pasa a seguir el sistema de tonos (papel/índigo) como el resto de la web; el color de la marca del caso se aplica solo a su bloque de portada, a los mockups y a su propia paleta visible, no al fondo de página. Así las fichas son coherentes con la portada y el color lo ponen los casos, no el marco.

### 5.3 Color: ritmo papel e índigo con fundido ligado al scroll (decidido por María)
- Las secciones alternan **papel** (`#FAF8F3`, para leer y ver casos) e **índigo** (`#29204F`, para los momentos de impacto: el anillo, el contacto). Referencia: `referencias/color-opciones-v2.html`, opción C.
- Cada sección declara su tono (`data-tone="paper|ink"`). Una **capa de fondo fija** y las variables `--fg`, `--muted`, `--line`, `--accent` cambian **de forma gradual ligada al scroll** (`scrub`) en la zona de cambio entre secciones (aproximadamente el 25 % de la altura de pantalla alrededor del límite). **Nunca de golpe.** Cabecera, cursor lente y logo se adaptan a la vez.
- Coral solo como micro-acento (punto activo, subrayado, contador, progreso); lavanda solo como texto secundario sobre índigo y líneas. Los colores de cada caso viven dentro de su ficha.
- Con `prefers-reduced-motion`, el cambio de tono es un fundido corto al llegar a cada sección.

### 5.4 Entrada (decidido por María: la opción «Anillo» y el logo viaja a la esquina)
Referencia: `referencias/intro-opciones-v4.html`, opción B, más el desplazamiento del logo de la opción A.
```
0,0 s  fondo índigo: un anillo se dibuja, el contador sube 000 → 100,
       un texto con el nombre gira alrededor
2,5 s  el anillo sale y se abre un círculo de papel que descubre la web
3,2 s  el logo, en el centro, viaja hasta su sitio de wordmark en la portada
3,6 s  entran el menú y el resto de la portada, escalonados
       (al bajar, el wordmark se acopla a la esquina de la cabecera)
```
- Texto del anillo: «María Valle · diseñadora de marca y digital · portfolio» (bilingüe).
- Mis decisiones: solo en la portada y la primera vez de cada visita (`sessionStorage`); se salta con clic o Esc; ~4 s en total; con «reducir movimiento» o JavaScript desactivado no hay entrada y la web aparece directamente; el contenido nunca queda oculto si falla el script.

### 5.5 Cursor «Lente» (decidido por María)
Referencia: `referencias/cursor-opciones.html`, opción 3. Un círculo (22 px) que invierte los colores de lo que tiene debajo (`mix-blend-mode: difference`), con ligero retraso; crece sobre los casos (~96 px) y se ajusta sobre enlaces y botones (~46 px). Sin texto. Solo con puntero fino (ratón); en móvil y tableta no hay cursor propio. Persiste entre páginas. Con `prefers-reduced-motion`, sin retraso. El cursor del sistema sigue visible sobre campos de texto y vídeos con controles (mi decisión).

### 5.6 Escenas de la portada (decididas por María; detalles, míos)
Referencias: `referencias/anillo-con-preview.html` y la escena de la galería del recorrido de scroll.
1. **Portada** (**decidido por María: conserva el wordmark**): el wordmark grande «María Valle» sigue siendo protagonista de la portada, con el titular «Marcas que se sienten en casa.», el rol y dos accesos (ver trabajo, descargar CV). Líneas que suben con máscara. Papel. Mi decisión sobre cómo encaja con la entrada: el logo de la entrada es el **mismo elemento** que luego es el wordmark de la portada (viaja del centro a su sitio en la portada) y, al bajar, **se encoge y se acopla a la esquina de la cabecera de forma ligada al scroll**; así no hay dos logos y se cumple el «logo que viaja a la esquina». El juego de desvelar el patrón con el ratón se **sustituye por la lente** (María no pidió conservarlo al responder; si lo quiere, se añade como detalle sobre el wordmark).
2. **Trabajo seleccionado** (se queda como destacado, **decidido por María**): galería **horizontal anclada**. La pantalla se fija y, al bajar, los casos pasan de lado a lado; las imágenes se mueven un poco más lento que su marco (profundidad); contador 01/06 y barra de progreso. Los 6 casos y su orden actuales. Papel.
3. **Por disciplina**: **anillo giratorio** (**decidido por María**) sobre índigo. Las cinco disciplinas giran con el scroll; la que queda a la izquierda se ilumina y muestra su número de proyectos. De su título sale una **ventanita** (**decidido por María**) con 2 o 3 ejemplos que van pasando uno a uno (aprox. cada 1,7 s; si María prefiere fijos, es un cambio pequeño) con imagen, nombre del caso, línea de resultado y puntos de progreso. Pulsar la ventanita abre el caso; pulsar el título va a `trabajo.html` con ese filtro. En móvil la ventanita se muestra al llegar cada categoría al centro. Ejemplos por categoría: ver la referencia y `trabajo.html`.
4. **Sobre mí (figuras)**: las tres cifras cuentan al entrar; el titular de la sección se ilumina palabra a palabra con el scroll (mi decisión). Papel.
5. **Contacto**: titular grande con la lente; botones rectangulares. Índigo.
6. **Pie**: sencillo, con los enlaces legales.

### 5.7 Transición entre páginas (mi decisión)
Un **círculo** se abre desde el punto donde se pulsa, cubre la pantalla, se cambia el contenido y se cierra. Se hace con la navegación de Astro (`ClientRouter`) y una animación propia, para que sea igual en todos los navegadores, incluido Firefox. Persisten entre páginas: cabecera, cursor, capa de color y Lenis. Con «reducir movimiento», fundido corto.

### 5.8 Resto de páginas (mi decisión)
- **Fichas de caso**: título que sube con máscara; imágenes y vídeos que se destapan al llegar; cifras de resultado que cuentan; bloque «anterior/siguiente» que se desliza. Sin anclar ni horizontal: la ficha se lee. Los tonos papel/índigo se aplican con el mismo mecanismo (por ejemplo, el bloque de resultados o el cierre en índigo).
- **Trabajo**: las tarjetas entran escalonadas; los filtros mantienen su comportamiento y el estado en la dirección (`#branding`).
- **Sobre mí** y **páginas legales**: título con máscara y bloques que aparecen; las legales, lo más sobrias.
- Se conservan los vídeos de presentación por idioma, los mockups de teléfono, las galerías y las cifras de cada ficha, con sus propios colores.

### 5.9 Marco de movimiento (mi decisión; valores iniciales, ajustables en una sola hoja de tokens)
- Curva de entrada: `cubic-bezier(.22, 1, .36, 1)`. Curva de cambios de estado: `cubic-bezier(.65, 0, .35, 1)`.
- Duraciones: 0,6 a 0,9 s en entradas; 0,25 a 0,4 s en estados; escalonado de 60 ms.
- El mismo bloque de código y las mismas clases para todos los textos y todas las imágenes que aparecen.
- Respetar `prefers-reduced-motion`. Además, un interruptor «Pausar movimiento / Pause motion» en el pie (mi decisión, por WCAG 2.2.2: los vídeos que se reproducen solos más de 5 s necesitan poder pausarse). Activa el mismo modo que «reducir movimiento»: sin entrada, sin anillo ni escenas ancladas, vídeos con controles y póster, fundidos cortos. Se guarda en `localStorage` como `mv-motion` y se refleja en `cookies.html`.
- Lenis solo con ratón y trackpad; en pantallas táctiles, scroll nativo. Los anclajes (`#contacto`, `#branding`) y el teclado (espacio, flechas, Tab) deben seguir funcionando.

### 5.10 Mobile
Sin cursor propio. Galería horizontal anclada solo si funciona a 60 fps en un móvil de gama media; si no, pasa a deslizamiento horizontal nativo con `scroll-snap`. Anillo adaptado al ancho (etiquetas cortas y radio menor).

## 6. Arquitectura (mi decisión)

- **Astro**, salida estática (`output: "static"`), `build.format: "file"` para conservar las URLs con `.html` (el constructor lo verifica en `dev` y en `build`; si no, ver restricciones).
- `src/pages/` con una página por URL actual; `src/layouts/Base.astro` con `<head>`, cabecera, pie, capa de color, cursor y scripts persistentes (`transition:persist`); `src/components/` para lo que se repita (cabecera, pie, ventanita, anillo, galería).
- `public/` contiene lo que hoy es `assets/`, `fonts/` y `melendo-web/`, con las mismas rutas.
- `src/scripts/` (JavaScript sin TypeScript obligatorio): `motion.js` (tokens y utilidades), `lenis.js`, `tone.js` (cambio de tono con el scroll), `cursor.js`, `intro.js`, `transitions.js`, `scenes/*.js`. Reiniciar todo lo necesario en `astro:page-load` y limpiar en `astro:before-swap` (ScrollTrigger, intervalos, observadores).
- **Idioma**: `body[data-lang]` y `mv-lang` se reaplican en `astro:after-swap` para que el idioma no parpadee al navegar.
- **Datos legales**: las tres páginas legales se generan a partir de `legal/negocio.json` durante la compilación; en `VERCEL_ENV=production` la compilación falla si queda algún `[PENDIENTE]`. Sustituye a `scripts/generar-legal.mjs` y `scripts/construir.mjs` (se retiran cuando Astro los reemplace; sus comprobaciones —enlaces legales en todas las páginas y referencias que existen— se conservan como pruebas).
- **Vercel**: preset Astro; `vercel.json` conserva solo las redirecciones; se eliminan `buildCommand` y `outputDirectory` actuales. Las notas del proyecto quedan fuera de `public/`, así que no se publican.
- Dependencias: `astro`, `gsap` (con ScrollTrigger), `lenis`. Nada más sin consultarlo.
- **Analítica**: se mantiene el script de Vercel Web Analytics (`/_vercel/insights/script.js`) sin cookies. Con la navegación sin recarga de Astro, cada página visitada debe seguir contándose; el constructor lo comprueba y, si hace falta, notifica la vista en `astro:page-load`.
- **`site.js` se desmonta en módulos.** Se portan tal cual: cambio de idioma (`mv-lang`, alt y `aria-label` bilingües), filtros de Trabajo, `fitFigures`, `lazyVideos`, `playInView` y el logo de cabecera. Se sustituyen: `reveal`, `parallax` y la animación del hero. Se retiran: `blink` (mascota), `hoverTag` y el efecto de patrón que sigue al ratón si el hero no lo conserva (ver 5.6, punto 1).

## 7. Estrategia de migración y fases

La migración es el mayor riesgo. **Regla: primero las páginas idénticas, después el movimiento.**

0. **Rama y herramientas** (`experiencia-astro`, desde `setup-claude-code`): proyecto Astro, `public/`, scripts y vista previa.
1. **Migración fiel.** Cada página actual pasa a Astro con su contenido tal cual, dentro del layout común. Se compara con la web actual: texto visible por idioma, número de imágenes y `alt`, enlaces, vídeos, tamaños a 1280×720 y 375×812. Hasta que las 19 páginas coincidan, no se añade movimiento. Se conservan `?v=` solo si hace falta.
2. **Base visual**: tokens, esquinas de 4 px, líneas de 1 px, Syne 600, eyebrows fuera, Mini María fuera, resultados sin relleno; sistema de tonos con fundido ligado al scroll; marco de movimiento y reducir movimiento.
3. **Entrada y cabecera**: la entrada del anillo, el logo que viaja, la cabecera que cambia con el tono y el cursor lente.
4. **Escenas de la portada**: portada, galería anclada, anillo con ventanita, cifras y titular que se ilumina, contacto.
5. **Transiciones y resto de páginas**: círculo entre páginas; fichas, Trabajo, Sobre mí y legales.
6. **Revisión**: accesibilidad, rendimiento, navegadores (Chrome, Edge, Safari/iOS, Firefox), `prefers-reduced-motion`, bilingüe, `LICENCIAS.md`, política de cookies, `DESIGN.md` y `PRODUCT.md`.

**Verificación por fase**: antes de cada commit, comparación con la web actual (fase 1) o con las referencias aprobadas (resto), a 1280×720 y 375×812, en ES y EN, sin scroll horizontal ni errores en consola. Rendimiento: puntuación de Lighthouse de rendimiento y accesibilidad no peor que hoy en móvil, y movimiento a 60 fps en las escenas ancladas en un perfil de CPU ralentizada.

## 8. Lo que queda para el constructor

- Elegir los tamaños finales (tipografía, espacios, esquinas exactas dentro de 3 a 4 px) y ajustar tiempos dentro del marco de movimiento.
- Decidir qué fichas llevan el cierre en índigo (mínimo el bloque de contacto).
- Los ejemplos concretos de cada categoría en la ventanita (hasta 3), usando los casos y sus imágenes actuales.
- Cómo conservar las URLs `.html` en Astro, y alternativa con redirecciones si no hay otra.
- Si el patrón de letras se queda como textura mínima en el contacto.
- Mantener o rehacer la demo `melendo-web` (hoy enlaza a archivos que no existen: `assets/logo-mark.png`, `assets/logo-word.png`, fuentes Neue y MuseoModerno, y marcadores de plantilla `{{ … }}`); mínimo: no empeorarla, y señalar lo que siga roto.
- Corregir lo que el detector de accesibilidad ya señaló, dentro de esta reforma: texto lavanda pequeño con contraste 3,95 a 4,2:1 (pasa a un tono que llegue a 4,5:1), iniciales de herramientas en `sobre-mi` (3,1:1), saltos de encabezado (h1 → h3, h2 → h4), foco visible y enlace «saltar al contenido».
- El `fonts/tan-pearl.otf` que no existe: o se retira la regla `@font-face` o se señala.

## 9. Referencias guardadas

`docs/superpowers/specs/referencias/`: maquetas interactivas aprobadas, con las mismas imágenes y fuente de la web: `intro-opciones-v4.html`, `cursor-opciones.html`, `anillo-con-preview.html` y `color-opciones-v2.html`. Sirven de guía de movimiento y proporciones; no son código de producción.
