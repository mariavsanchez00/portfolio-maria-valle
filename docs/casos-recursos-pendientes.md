# Casos: lo que falta de María

Con lo que hay en `public/assets/` la web ya se monta. Esto es lo que haría que los seis casos completos quedaran de verdad bien. Cuando llegue cada archivo, se guarda en la ruta indicada, se cambia la línea correspondiente de `src/data/casos.js` (portada o logo) o de `src/content/casos/<slug>.js` (piezas) y se anota su origen y licencia en `LICENCIAS.md` antes de publicar.

## Por caso

| Caso | Imagen protagonista vertical | Logo en SVG | Piezas que faltan para «Las piezas» |
| --- | --- | --- | --- |
| Kroma Living | **Pendiente.** Hoy: la fachada (`logofolio/kroma-edificio.webp`) | **Pendiente.** Hoy: `logofolio/kroma-logo-blanco.webp` | Cartelería o espacio; la landing en móvil; 2–3 posts |
| Residencial Bora | **Pendiente.** Hoy: el anuncio en story (`bora/ad-story.webp`) | **Pendiente.** Hoy: `bora/bora-blanco.webp` | La landing en móvil; foto del dossier impreso |
| Blink Málaga | Sirve el carrusel (`rrss/blink-car-1.webp`) | **Pendiente** (no hay ninguno) | La web en móvil |
| ArrayGo | Sirven la taza o las tarjetas | **Pendiente.** Hoy: `logofolio/array-logo-blanco.webp` | La web en móvil |
| Melendo | **Pendiente.** Solo hay imágenes horizontales (hoy: `melendo/web-hero.webp`) | Ya está (`melendo/iso.svg`); falta una versión clara para fondos oscuros | Alguna aplicación en papel o espacio, si existe |
| Consultora inmobiliaria | Sirve el periódico impreso | — (la empresa no se nombra) | El dossier abierto; una pieza de cartelería |

Opcional para todos: un vídeo de 5 a 8 s sin sonido para cuando se pasa el ratón por la tarjeta.

## Rutas

- Imagen protagonista: `public/assets/portadas/<slug>.webp`, vertical, de al menos 1600 × 2000 px, en WebP.
- Logo: `public/assets/logos/<slug>.svg` (versión clara para fondos oscuros).
- Piezas nuevas: en la carpeta del caso que ya existe en `public/assets/`.

## Textos para revisar

Los textos de «La línea», «El encargo» y «La idea» de cada caso (`src/content/casos/<slug>.js`) los redactó Claude a partir de las fichas anteriores, sin añadir hechos. También son suyos los nombres de algunos colores (Melendo: «Azul pizarra», «Cobre», «Crema») y la frase de Trabajo «Seis marcas llevadas de principio a fin y, debajo, más trabajo.». María los revisa y corrige antes de publicar.
