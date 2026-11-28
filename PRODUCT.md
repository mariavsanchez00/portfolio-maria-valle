# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Equipos y agencias que contratan.** Responsables de diseño, marketing o selección que revisan el portfolio para decidir si María encaja en un puesto de marca, web, UX/UI o diseño digital. Tienen poco tiempo: quieren ver qué hizo, con qué criterio y qué resultado tuvo.
- **Clientes freelance.** Negocios pequeños o proyectos que buscan a una diseñadora para identidad, web, campañas o redes.
- Visitantes de España y de fuera: la web es bilingüe (ES/EN) y el idioma se elige con un interruptor.

## Product Purpose

Portfolio personal de María Valle, diseñadora de marca y digital. Muestra 16 casos reales (identidad de marca, web, campañas de pago, redes y print) para que quien lo vea entienda cómo trabaja y le escriba. Éxito: que le escriban o la contacten por email o LinkedIn desde los botones de contacto.

## Positioning

Periodismo y diseño en la misma persona: primero entiende la historia que quiere contar una marca y después la diseña. Y una sola persona cubre la cadena entera, de la primera idea a la pieza publicada, con la misma voz: identidad, web, campañas y redes. Lema de la portada: «marcas que se sienten en casa».

## Operating Context

- Web estática generada con Astro (`src/pages/`, el contenido de cada página en `src/content/pages/`); las URLs conservan el `.html` (`index.html`, `trabajo.html`, `sobre-mi.html` y una ficha por caso). Dependencias: `astro`, `gsap` y `lenis`, todas alojadas en la propia web. Se publica en Vercel (`https://maria-valle-portfolio.vercel.app/`) desde la rama `main`; el trabajo de la nueva experiencia (entrada con anillo, cursor lente, galería horizontal, anillo de disciplinas, fundido papel/índigo y transición circular entre páginas) va en la rama `experiencia-astro`.
- Movimiento: todo lo animado respeta `prefers-reduced-motion` y hay un interruptor «Pausar movimiento» en el pie. Sin JavaScript o con el movimiento pausado, la web se lee completa y sin animaciones.
- Cada texto existe en español e inglés (`lang="es"` / `lang="en"`) y el idioma se guarda en el navegador del visitante.
- Los casos se agrupan por disciplina (Branding, Web y UX/UI, Campañas, Redes, Print y editorial) y se pueden filtrar en `trabajo.html`.
- Contacto: email, LinkedIn y descarga del CV en PDF. No hay formularios.
- Cada ficha termina con anterior/siguiente en bucle y con el bloque de contacto.

## Capabilities and Constraints

- Contenido del portfolio y orden de los casos: los decide María; las cifras salen de resultados reales de cada caso. Si falta un dato, se marca como pendiente y no se inventa.
- Indicado por María en el encargo de contenidos de octubre de 2026: las fichas no nombran a ninguna empresa empleadora ni dicen dónde trabaja; en textos visibles no hay disponibilidad, modalidad ni ubicación (en metadatos solo «remoto» / «remote»); las imágenes con nombre o logo de empleadores se listan y no se editan sin que lo pida.
- Hay vídeos de presentación por idioma en varios casos (Yugo La Cartuja, Valldaura 66, Únio Madrid, Blink Málaga, Lavidda, Consultora inmobiliaria · redes, Marca en papel, y los brand films de Kroma Living y ArrayGo). Se reproducen al entrar en pantalla y respetan `prefers-reduced-motion`.
- Pendiente de decidir: tipografía de texto definitiva (la web usa DM Sans, marcada como sustitución en el sistema de diseño); y los datos legales del titular (ver `legal/negocio.json` cuando exista).

## Brand Commitments

- Nombre: María Valle. Rol visible: «diseñadora de marca y digital» / «brand and digital designer».
- Identidad y tokens: el sistema «María Valle Design System» (Claude) manda sobre el código: paleta Principal (`#29204F`, `#7775B5`) y Naranja (`#F1997B`, `#D4D2C7`), tipografía Syne para titulares, logo de script, isotipo y Mini María (mascota).
- Voz: directa, cercana y con propósito; sin palabrería corporativa ni adjetivos huecos.

## Evidence on Hand

- 16 casos publicados con resultados: Kroma Living, Yugo La Cartuja, ArrayGo, La Nucía ONE, Melendo, Marca en papel, Residencial Gregal, Ride the Wave, Residencial Bora, Hëlia, Blink Málaga (web y redes), Consultora inmobiliaria (redes), Lavidda (redes), Valldaura 66 y Únio Madrid. Imágenes, vídeos y brand books viven en `assets/`.
- Cifras que María muestra en la portada: +15 clientes a la vez; 4 marcas creadas desde cero + 1 rebranding; 5–10 campañas activas a la vez con sus creatividades.
- CV en PDF (`assets/CV-Maria-Valle-Diseno-y-Branding.pdf`), formación y idiomas en `sobre-mi.html`.
- No hay (y no se inventan): testimonios de clientes, premios o sellos, precios o tarifas, blog, formulario de contacto.

## Product Principles

1. **Cada caso se demuestra con un resultado real**, no con adjetivos: qué se hizo, por qué y qué pasó.
2. **Bilingüe de verdad**: todo texto, alt y etiqueta existe en ES y EN, y cambiar de idioma no rompe nada.
3. **Primero la historia, luego la forma**: el orden de lectura (qué es, qué hice, qué resultó) manda sobre el adorno.
4. **Lo que no se sabe se marca, no se inventa**: datos de clientes, cifras y datos legales.
5. **Ligera y respetuosa con la privacidad**: sin cookies de terceros ni servicios externos que no hagan falta.

## Accessibility & Inclusion

WCAG 2.2 AA (contraste, foco visible, uso con teclado, objetivos táctiles de 24 × 24 px, texto alternativo en las imágenes informativas) y `prefers-reduced-motion` respetado, según las reglas de `CLAUDE.md`.
