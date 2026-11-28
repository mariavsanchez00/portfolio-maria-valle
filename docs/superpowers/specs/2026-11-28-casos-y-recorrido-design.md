# Casos y recorrido — diseño

Fecha: 28 de noviembre de 2026. Aprobado por María sobre las maquetas `maquetas-casos-v1.html` («me gusta, sigue con el diseño y el plan»).
Parte de la rama `experiencia-astro` (sin subir). Se trabaja en una rama nueva, `casos-recorrido`, creada desde ella.

## Por qué

Las animaciones y transiciones de la experiencia nueva le gustan a María, pero el diseño se queda corto: las portadas de los proyectos no funcionan, hay 16 casos del mismo peso y se pierde el hilo, y navegar no se siente como un recorrido. La rueda le gusta como idea, pero no de diseño.

**Para quién:** agencias y equipos que contratan. **Qué tienen que llevarse:** que María sabe llevar una marca entera, de la primera idea a la pieza publicada.

## Objetivos

1. Seis casos completos delante, contados todos con la misma estructura, y el resto en un archivo compacto.
2. Una sola regla de portada para todos los casos: el color de la marca, su logo y una aplicación protagonista en vertical.
3. Tarjetas de destacados verticales (3:4).
4. Una rueda que, en vez de disciplinas, cuente las fases de llevar una marca con piezas reales.
5. Que cada caso lleve al siguiente, para que la web se recorra como una secuencia.

## No objetivos

- No se tocan la entrada, la lente, el fundido de tonos, la transición circular ni el sistema de apariciones: se reutilizan.
- No se rediseñan las fichas del archivo en esta fase: conservan su cuerpo actual (ver «Archivo»).
- No se cambia la identidad de María (colores, Syne, esquinas de 4 px).

## Anti-objetivos (sería un fracaso aunque funcione)

- Inventar datos: cifras, años, textos de cliente. Lo que no se sabe se marca y no se publica.
- Que la web publicada enseñe huecos rayados: los marcadores son solo de las maquetas.
- Romper un enlace que ya existe: toda URL que desaparece redirige.
- Nombrar a una empresa empleadora o decir dónde trabaja María.

## Enfoques considerados

1. **Seis casos completos y un archivo** (elegido). Lo que demuestra «marca entera» va delante y con la misma estructura; el resto sigue disponible sin diluir.
2. Mantener los 16 con filtros mejores: no resuelve la falta de hilo.
3. Agrupar por cliente: casi todos son inmobiliarios y saldrían bloques muy parecidos.

## Selección

**Destacados, en este orden:** 01 Kroma Living · 02 Residencial Bora · 03 Blink Málaga (web y redes juntas) · 04 ArrayGo · 05 Melendo · 06 Consultora inmobiliaria (redes y «Marca en papel» juntas).

**Archivo («Más trabajo»):** Yugo La Cartuja, Residencial Gregal, Valldaura 66, Únio Madrid, Lavidda, La Nucía ONE, Hëlia, Ride the Wave.

**Uniones y direcciones:**
- `blink-malaga.html` pasa a ser el caso completo de Blink; `blink-web.html` redirige a él.
- Nace `consultora-inmobiliaria.html`; `redes-consultora-inmobiliaria.html` y `marca-en-papel.html` redirigen a ella (y las redirecciones antiguas que apuntaban a esas dos, también, sin cadenas).
- Las redirecciones van en `vercel.json`, sin cadenas de más de un salto.

## Datos de los casos: una sola fuente

`src/data/casos.js` describe los 6 destacados y los 8 del archivo. Lo usan la portada, Trabajo, la rueda, la ficha y el «siguiente caso», para que no se contradigan. Por caso: `slug`, `nombre`, `orden`, `destacado`, colores (`fondo`, `tinta`, `acento`), `logo` (y si es claro u oscuro), `portada` (imagen vertical, `alt` ES/EN, `posicion` para el recorte), `portadaHover` opcional, `disciplinas` ES/EN, `anio`, `rol` ES/EN, `sector` ES/EN.

El contenido largo de los 6 destacados vive en `src/content/casos/<slug>.json` (o `.js`), todo texto en `{ es, en }`:
- `linea`: una frase de portada.
- `encargo`: qué pedían y por qué (2–3 líneas).
- `idea`: la historia o el concepto detrás de la marca.
- `sistema`: lista de muestras (logo, paleta, tipografía, recursos) con imagen o color.
- `piezas`: lista ordenada `{ imagen | video, alt, pie, fase }`, donde `fase` es una de las seis fases de la rueda.
- `resultado`: solo cifras que ya están publicadas en la ficha actual. Si hay menos de tres, se muestran las que haya.

**Textos:** los redacta Claude a partir de las fichas actuales, sin añadir hechos nuevos, y María los revisa antes de publicar.

## Plantilla de caso completo

Un componente, `CasePage.astro`, sustituye las tres plantillas actuales (tablero de marca, perfil de redes y bloques) en los 6 destacados:

1. **Portada a pantalla completa** con los colores de la marca: miga «Trabajo / 0N de 06», nombre en Syne grande, `linea` y tres datos (sector, año, mi rol). A la derecha (debajo en móvil), la imagen protagonista vertical. La sección es `data-tone="ink"` si el fondo de la marca es oscuro.
2. **Índice lateral fijo** con 01 El encargo · 02 La idea · 03 El sistema · 04 Las piezas · 05 El resultado. Marca la parte en pantalla y cada entrada es un enlace a su ancla. En móvil pasa a una barra fina arriba con el nombre de la parte actual.
3. **01 y 02** en dos columnas en escritorio.
4. **03 El sistema:** rejilla de 4 muestras cuadradas.
5. **04 Las piezas:** fila horizontal de piezas 3:4 con pie y fase. En escritorio, con puntero fino y movimiento completo, la sección se ancla y las piezas pasan de lado a lado con el scroll (el mismo patrón que la galería de la portada). Sin eso, es una fila con scroll horizontal y snap. Los vídeos de presentación que ya existen entran aquí como piezas.
6. **05 El resultado:** cifras con borde de 1 px y conteo (`data-reveal="count"`).
7. **Siguiente caso:** bloque a todo el ancho con el color, el nombre y la portada del siguiente destacado (en bucle: el 06 lleva al 01). Se entra con la transición circular.
8. Después, el bloque de contacto común.

Las apariciones usan el sistema `data-reveal` existente.

## Portada (`index.html`)

Orden: entrada y hero (sin cambios) → **Marcas, de principio a fin** (destacados) → **Así llevo una marca** (rueda) → **Más trabajo** (archivo) → Sobre mí → Contacto.

- **Destacados:** la galería horizontal anclada actual, con tarjetas verticales 3:4. Cada tarjeta tiene el fondo del color de la marca, la portada recortada, el logo arriba a la izquierda, el número arriba a la derecha y, debajo, el nombre y las disciplinas. Si hay `portadaHover`, al pasar el ratón la imagen cambia a esa pieza con un fundido. El contador y la barra se mantienen.
- **Rueda «Así llevo una marca»:** sustituye a «Por disciplina». Seis fases: La idea, Identidad, Papel, Espacio, Web, Redes, cada una con su frase. El anillo lo forman 12 casillas 3:4 con piezas reales (dos por fase, sacadas de `piezas` de los destacados). Cada casilla enlaza a su caso. Al hacer scroll el anillo gira, la fase activa aparece grande en el centro con su número, sus casillas se encienden (opacidad 1 y contorno coral) y las demás quedan atenuadas. La lista de fases se ve abajo a la izquierda. Fondo índigo. Sin JavaScript, con movimiento reducido o en pantallas bajas o estrechas, es una lista de las seis fases, cada una con su frase y sus dos miniaturas enlazadas.
- **Más trabajo:** filas con nombre (Syne), disciplinas y año. Con puntero fino, al pasar el ratón aparece una miniatura vertical que sigue a la fila. Cada fila enlaza a su ficha.

## Trabajo (`trabajo.html`)

Título, los 6 destacados en rejilla de tarjetas verticales (3 columnas, 2 por debajo de 980 px y 1 por debajo de 620 px) y, debajo, el mismo archivo en filas. Los filtros por disciplina se retiran: con seis casos no hacen falta. Las direcciones antiguas con ancla de filtro (`trabajo.html#branding`) siguen cargando la página sin error.

## Archivo

Las 8 fichas del archivo conservan su cuerpo actual en esta fase. Cambian dos cosas:
- La miga dice «Trabajo / Más trabajo».
- El final («anterior / siguiente») recorre solo el archivo, en bucle.

Rediseñarlas con la plantilla nueva queda para otra fase.

## Imágenes

Mientras María no entregue las nuevas, cada caso usa la mejor imagen que ya existe (las de la maqueta). Las rutas viven en `casos.js`, así que cambiar una portada es cambiar un archivo o una línea.

Las nuevas van en `public/assets/portadas/<slug>.webp`, verticales, de al menos 1600 × 2000, en WebP.

Lo pedido a María queda en `docs/casos-recursos-pendientes.md`:

| Caso | Imagen protagonista vertical | Logo en SVG | Piezas que faltan |
| --- | --- | --- | --- |
| Kroma Living | Pendiente (hoy la fachada) | Pendiente | Cartelería o espacio, landing en móvil, 2–3 posts |
| Residencial Bora | Pendiente (hoy el anuncio en story) | Pendiente | Landing en móvil, foto del dossier impreso |
| Blink Málaga | Sirve el carrusel | Pendiente | Web en móvil |
| ArrayGo | Sirven la taza o las tarjetas | Pendiente | Web en móvil |
| Melendo | Pendiente (solo hay horizontales) | Ya está (`iso.svg`) | Aplicación en papel o espacio, si existe |
| Consultora | Sirve el periódico impreso | — (no se nombra) | Dossier abierto, cartelería |

Opcional para todos: un vídeo de 5 a 8 s sin sonido para el hover de cada tarjeta.

Toda imagen nueva se anota en `LICENCIAS.md` antes de publicarse.

## Restricciones (se mantienen)

- Cada texto en ES y EN. `alt` de las imágenes informativas en los dos idiomas.
- Sin nombres de empleadores. Sin disponibilidad, modalidad ni ubicación en textos visibles.
- Dependencias: solo `astro`, `gsap` y `lenis`. Nada de servidores de terceros.
- WCAG 2.2 AA:
  - Texto sobre el color de cada marca a 4,5:1 como mínimo; si no llega, se usa la tinta de la marca o papel.
  - Foco visible, índice y anillo usables con teclado, objetivos táctiles de 24 × 24 px.
  - Un solo `h1` por página.
- Esquinas de 4 px, sin eyebrows, `data-motion="reduced"` respetado, todo visible sin JavaScript.
- Sin push ni despliegue hasta que María lo confirme. `LICENCIAS.md` no se sube.
- Pruebas con `node --test`. El test de paridad con la web antigua deja de aplicarse a las páginas rediseñadas (los 6 casos, la portada y Trabajo) y lo sustituyen pruebas de contenido: textos en pares ES/EN, estructura de la plantilla, enlaces y redirecciones.

## Decisiones que tomé yo (María puede corregirlas)

- **URL nueva para la consultora:** `consultora-inmobiliaria.html`, y Blink se queda en `blink-malaga.html`.
- **Filtros de Trabajo:** se retiran.
- **Fichas del archivo:** se quedan con su cuerpo actual en esta fase.
- **Rueda:** las piezas de cada fase se eligen de las fichas actuales; si una fase no tiene dos piezas reales, lleva una.
- **Textos nuevos:** los redacto yo a partir de las fichas y quedan pendientes de su revisión.
- **Años:** salen de las fichas actuales; si una ficha no lo dice, la fila del archivo no muestra año.

## Lo que queda a quien lo construya

Nombres de clases y estructura interna de los componentes; el radio exacto del anillo y el tamaño de las casillas en cada pantalla; el recorte (`object-position`) de cada portada; el diseño del índice en móvil dentro de lo descrito.
