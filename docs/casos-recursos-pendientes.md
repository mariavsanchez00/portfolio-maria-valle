# Casos: lo que falta de María

Con lo que hay en `public/assets/` la web ya se monta. Esto es lo que haría que los seis casos completos quedaran de verdad bien. Cuando llegue cada archivo, se guarda en la ruta indicada, se cambia la línea correspondiente de `src/data/casos.js` (portada o logo) o de `src/content/casos/<slug>.js` (piezas) y se anota su origen y licencia en `LICENCIAS.md` antes de publicar.

## Por caso

| Caso | Imagen protagonista vertical | Logo en SVG | Piezas que faltan para «Las piezas» |
| --- | --- | --- | --- |
| Kroma Living | Hecha (`portadas/kroma-living.webp`) | Ya no hace falta en la tarjeta: la portada lleva la marca | Cartelería o espacio; la landing en móvil; 2–3 posts |
| Residencial Bora | Hecha (`portadas/residencial-bora.webp`) | Ya no hace falta en la tarjeta | La landing en móvil; foto del dossier impreso |
| Blink Málaga | Hecha (`portadas/blink-malaga.webp`, la web en un móvil) | **Pendiente** (no hay ninguno) | La web en móvil |
| ArrayGo | Hecha (`portadas/arraygo.webp`) | Ya no hace falta en la tarjeta | La web en móvil |
| Melendo | Hecha (`portadas/melendo.webp`, misma escena que Blink en espejo; cuando haya saldo de Canva, mejor una propia). La web melendo.app está despublicada: el caso ya no la enlaza | Ya no hace falta en la tarjeta | Alguna aplicación en papel o espacio, si existe |
| Consultora inmobiliaria | Hecha (`portadas/consultora-inmobiliaria.webp`, dossier sin logo) | — (la empresa no se nombra) | Sus piezas muestran la marca de la empresa en las imágenes y se quedan así (decisión de María). **Pendiente**: el packaging del 30 aniversario |

Las portadas nuevas siguen un mismo estilo: escena fotográfica generada en Canva (travertino claro, luz de ventana con sombra de hojas, picado de unos 40°, 3:4) y el diseño real montado encima con `_privado/portadas-prueba/montar.py`. Canva Free solo exporta a 1080 × 1440.

Opcional para todos: un vídeo de 5 a 8 s sin sonido para cuando se pasa el ratón por la tarjeta.

## Rutas

- Imagen protagonista: `public/assets/portadas/<slug>.webp`, vertical, de al menos 1600 × 2000 px, en WebP.
- Logo: `public/assets/logos/<slug>.svg` (versión clara para fondos oscuros).
- Piezas nuevas: en la carpeta del caso que ya existe en `public/assets/`.

## Textos para revisar

Los textos de «La línea», «El encargo» y «La idea» de cada caso (`src/content/casos/<slug>.js`) los redactó Claude a partir de las fichas anteriores, sin añadir hechos. También son suyos los nombres de algunos colores (Melendo: «Azul pizarra», «Cobre», «Crema») y la frase de Trabajo «Seis marcas llevadas de principio a fin y, debajo, más trabajo.». María los revisa y corrige antes de publicar.
