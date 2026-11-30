# CLAUDE.md — Portfolio de María Valle

Web estática bilingüe (ES/EN) de María Valle, diseñadora de marca y digital, hecha con Astro (salida estática). Las únicas dependencias son `astro`, `gsap` y `lenis`, alojadas en la propia web (nada de CDN). Se publica en Vercel (`https://maria-valle-portfolio.vercel.app/`) desde la rama `main` del repositorio `mariavsanchez00/portfolio-maria-valle`: todo lo que entra en `main` se publica.

## Estructura y flujo

- `src/pages/*.astro`: una por URL pública. Astro genera `trabajo.html` (`build.format: "file"`) y Vercel lo sirve sin extensión (`cleanUrls` en `vercel.json`): los enlaces internos van sin `.html` («trabajo», «./» para la portada) y las direcciones antiguas con `.html` redirigen solas. Las redirecciones de páginas que ya no existen están en `vercel.json`, cada una con y sin `.html`.
- `src/content/pages/<nombre>.html`: el `<main>` de cada página, en bruto. Aquí se editan los textos y el marcado de la portada, Trabajo, Sobre mí y las ocho fichas del archivo. Donde la portada y Trabajo llevan un componente hecho con datos, el HTML tiene un marcador `<!-- slot:nombre -->` (`src/lib/slots.js`).
- Casos: `src/data/casos.js` es la única fuente (los seis destacados y los ocho del archivo, colores, portadas, orden y «siguiente caso»); el contenido de cada caso completo está en `src/content/casos/<slug>.js` (textos en `{ es, en }`). Las cifras salen siempre de las fichas anteriores (`tests/legacy/`) y `tests/casos-contenido.test.mjs` falla si alguna no está. Lo que falta pedir a María, en `docs/casos-recursos-pendientes.md`.
- `src/layouts/Base.astro` (cabeza, cuerpo, `site.js`) y `src/components/` (`Header`, `Footer`, `LegalPage`): lo común a todas las páginas. `src/styles/`: las hojas de estilo.
- `public/`: lo que se copia tal cual a `dist/` (`assets/`, `fonts/`, `melendo-web/`, `site.js`). Las notas del proyecto (`CLAUDE.md`, `PRODUCT.md`, `DESIGN.md`, `LICENCIAS.md`), los scripts y los datos legales en bruto no se publican porque no están ahí.
- `npm run dev` para trabajar, `npm run preview` para ver `dist/` y `npm test` para compilar y pasar las pruebas (`node --test`): paridad con la web anterior (`tests/legacy/`), URLs con `.html`, referencias a archivos que existen y textos legales.
- Vercel compila con `npm run build` y publica `dist/`. El trabajo de la nueva experiencia va en la rama `experiencia-astro`.
- `scripts/migracion/` guarda los scripts de un solo uso de la migración a Astro; no forman parte de la web.
- Antes de pedir a María que suba una rama: `npm test` en verde (incluye los presupuestos de peso), `VERCEL_ENV=production npm run build` (falla si `legal/negocio.json` tiene algún `[PENDIENTE`; hoy no tiene ninguno y compila), `tests/browser/navigation-check.js` en el navegador (sin disparadores sueltos al volver a la portada) y una pasada a mano con el movimiento pausado, con el sistema en movimiento reducido y sin JavaScript. Safari/iOS, Firefox y un móvil de gama media no se pueden probar desde aquí: se comprueban en la vista previa de Vercel.

## Cómo trabajamos aquí

- Los textos son bilingües: cada texto lleva su versión `lang="es"` y `lang="en"` (el interruptor de idioma usa `body[data-lang]`). Cualquier cambio de texto va en los dos idiomas.
- Los textos alternativos de las imágenes de proyecto llevan `alt` en español y `data-alt-es` / `data-alt-en` (`site.js` cambia el `alt` al cambiar de idioma).
- Los textos de la web no nombran a ninguna empresa empleadora ni dicen dónde trabaja María. Las imágenes de las piezas sí pueden mostrar la marca del cliente aunque sea esa empresa (decisión de María, 30 de noviembre de 2026). Disponibilidad, modalidad y ubicación no aparecen en textos visibles; en metadatos solo «remoto» / «remote».
- `_privado/` está en `.gitignore` y guarda originales y versiones anteriores. No se borra nada del usuario: se mueve ahí.
- No se hace push ni despliegue hasta que María lo confirme. Se trabaja en una rama; `main` solo se toca cuando ella lo diga.
- `gh` está iniciado con una cuenta que no tiene acceso a este repositorio. María sube con GitHub Desktop (clon en `Documents\GitHub\portfolio-maria-valle`); el flujo es: commit en esta carpeta y `git pull --ff-only` desde el clon.

## Pautas de trabajo

Pautas generales para reducir errores habituales al programar (adaptadas de `forrestchang/andrej-karpathy-skills`). Priorizan la cautela sobre la velocidad; en tareas triviales, criterio propio.

### 1. Pensar antes de programar
**No supongas. No ocultes la duda. Expón las alternativas.**
- Di tus suposiciones. Si hay duda, pregunta.
- Si hay varias interpretaciones, preséntalas; no elijas en silencio.
- Si existe un camino más simple, dilo y discrepa cuando toque.
- Si algo no está claro, para, nombra lo que confunde y pregunta.

### 2. Primero la simplicidad
**El mínimo código que resuelve el problema. Nada especulativo.**
- Nada más allá de lo pedido.
- Sin abstracciones para código de un solo uso.
- Sin «flexibilidad» ni configuración que nadie pidió.
- Sin manejo de errores para escenarios imposibles.
- Si escribes 200 líneas y podrían ser 50, reescribe.

### 3. Cambios quirúrgicos
**Toca solo lo necesario. Limpia solo tu propio desorden.**
- No «mejores» código, comentarios o formato contiguos.
- No refactorices lo que no está roto.
- Respeta el estilo existente aunque harías otra cosa.
- Si ves código muerto ajeno, menciónalo; no lo borres.
- Elimina lo que TUS cambios hayan dejado sin uso.
- Cada línea cambiada debe salir directamente de lo que se pidió.

### 4. Ejecución guiada por objetivos
**Define criterios de éxito y repite hasta comprobarlos.**
- «Añadir validación» → «comprobar entradas inválidas y que se rechacen».
- «Arreglar el fallo» → «reproducirlo y comprobar que desaparece».
- En tareas de varios pasos, un plan breve: `1. [paso] → comprobar: [cómo]`.

---

# Reglas legales y de accesibilidad de maria-valle-portfolio.vercel.app

Se aplican a todo cambio en esta web. Marco: España y UE (LSSI-CE, RGPD y LOPDGDD, guía de cookies de la AEPD, Ley de Competencia Desleal, Ley General para la Defensa de los Consumidores, WCAG 2.2 AA). Los textos legales son un borrador cuidado, no asesoramiento jurídico: los cambios de fondo se revisan con una asesoría.

## Datos del negocio
- Los datos legales viven en un solo archivo, `legal/negocio.json`. `src/lib/legal.js` escribe de ahí los textos y `aviso-legal`, `privacidad` y `cookies` (`src/pages/`) los muestran con el componente `LegalPage`. Nunca se inventan datos. NIF y domicilio no se publican por decisión de María (30 de noviembre de 2026, la web es su portfolio); el aviso legal solo los muestra si están en el archivo.
- Mientras quede un `[PENDIENTE: …]` en `legal/negocio.json`, la compilación de producción de Vercel falla a propósito (`VERCEL_ENV=production`, integración `guardiaLegal` de `astro.config.mjs`). No se quita ese bloqueo para publicar.
- Cada página enlaza al aviso legal, la privacidad y las cookies; `tests/legal.test.mjs` falla si alguna página no los enlaza.
- Las tres páginas legales toman su bloque de contacto de `src/content/pages/sobre-mi.html`, así que siempre van con él.
- Todo lo que forma parte de la web vive en `public/` o lo generan las páginas. Si añades una carpeta o un tipo de archivo nuevo, va en `public/`; `tests/refs.test.mjs` falla si una página o una hoja de estilo enlaza a algo que no existe en `dist/` (las rutas ya rotas desde antes, `fonts/tan-pearl.otf` y las de `melendo-web/`, solo avisan).
- El repositorio es público: `LICENCIAS.md` no se sube a git mientras María no lo decida.

## Cookies, analítica y servicios externos
- Antes de añadir cualquier script, widget, fuente o servicio externo (Google Fonts o Maps, YouTube, píxeles de Meta o Google, chats, formularios de terceros), comprobar en el navegador si instala cookies o guarda datos en el dispositivo. Si lo hace y no es técnicamente imprescindible: banner de consentimiento previo con «Aceptar» y «Rechazar» igual de fáciles, nada se carga antes de aceptar, y se actualizan las políticas de cookies y de privacidad (incluidos proveedor, país y transferencias).
- Las fuentes se alojan en la propia web (`public/fonts/`), nunca desde servidores de terceros.

## Formularios
- Pedir solo los datos necesarios.
- Junto al botón, la primera capa de información: responsable, finalidad, base legal, derechos y enlace a la política de privacidad.
- Casilla sin marcar para aceptar la política de privacidad; si hay newsletter u otra finalidad, una casilla aparte para cada una.
- El botón dice lo que hace («Enviar consulta», «Pedir presupuesto»), nunca «Enviar» a secas ni «Aceptar».
- Errores con texto que diga qué falla y cómo arreglarlo, asociados al campo.

## Ventas y pagos
- Si la web vende o cobra online: condiciones de contratación, precios con IVA, derecho de desistimiento de 14 días para consumidores y política de devoluciones y reembolsos, antes de publicar.

## Contenido y publicidad
- Nada de reseñas, testimonios, logos de clientes, casos, cifras, premios o sellos sin prueba y permiso por escrito.
- Ninguna afirmación que no se pueda demostrar («los mejores», «resultados garantizados», porcentajes sin fuente).

## Imágenes, tipografías e iconos
- Solo con licencia comprobada para uso comercial. Antes de publicar, anotar origen y licencia en `LICENCIAS.md`; si no se sabe de dónde viene, no se publica.
- Las imágenes generadas con IA se anotan como tales y no muestran personas, marcas u obras reconocibles de terceros.

## Accesibilidad (WCAG 2.2 AA)
- Contraste mínimo 4,5:1 en texto normal y 3:1 en texto grande (24 px, o 18,66 px en negrita) y en bordes, iconos y anillos de foco. Sobre fotos o texturas se mide el peor punto bajo el texto en móvil, tableta y escritorio; si no llega, cápsula o bloque de color liso debajo.
- Imágenes informativas con texto alternativo que diga lo que muestran; las decorativas con `alt=""` o como fondo CSS. Un logo que enlaza a la portada se anuncia como «María Valle, ir a la portada».
- Foco visible siempre, con al menos 3:1 sobre su fondo, y todo usable con teclado.
- Objetivos táctiles de al menos 24 × 24 px.
- `lang="es"`, un solo `h1` por página y títulos en orden.
- Nada de alto fijo que recorte contenido al ampliar el texto; respetar `prefers-reduced-motion`.
