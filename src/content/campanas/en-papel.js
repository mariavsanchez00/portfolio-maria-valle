// En papel: las piezas impresas de todo el portfolio en una escena horizontal (CampaignScene.astro), para que una
// imprenta vea de un vistazo qué hago para papel. Los mockups de assets/impresos/ son escenas generadas con IA (Canva)
// con los diseños reales encima (LICENCIAS.md); el resto son los mockups que ya estaban en cada proyecto.
// Cada pieza lleva su altura (`s`, sobre la altura base de la escena) y su desvío vertical (`y`, en vh) para que
// la fila no vaya alineada al centro. Las cifras cuentan lo que hay en esta página: 10 marcas y 11 formatos. Aquí solo va lo que se ha impreso
// de verdad (la papelería de ArrayGo se quitó por eso).
const t = (es, en) => ({ es, en });
const pieza = (src, s, y, alt) => ({ tipo: "pieza", src, s, y, alt });

export default {
  titulo: t("En papel", "In print"),
  linea: t(
    "Roll-ups, lonas, tarjetas, carteles, flyers, trípticos, carpetas, dossieres, un periódico, manuales y packaging: todo lo que he diseñado para imprimir, en un solo sitio.",
    "Roll-ups, banners, business cards, posters, flyers, trifolds, folders, brochures, a newspaper, brand books and packaging: everything I’ve designed for print, in one place.",
  ),
  facts: "<dl class=\"facts\"><div><dt><span lang=\"es\">Qué es</span><span lang=\"en\">What it is</span></dt><dd><span lang=\"es\">Las piezas impresas de varios proyectos</span><span lang=\"en\">The printed pieces from several projects</span></dd></div><div><dt><span lang=\"es\">Año</span><span lang=\"en\">Year</span></dt><dd>2025–26</dd></div><div><dt><span lang=\"es\">Mi rol</span><span lang=\"en\">My role</span></dt><dd><span lang=\"es\">Diseño de cada pieza</span><span lang=\"en\">Design of every piece</span></dd></div><div><dt><span lang=\"es\">Imágenes</span><span lang=\"en\">Images</span></dt><dd><span lang=\"es\">Los diseños reales, en maquetas fotográficas</span><span lang=\"en\">The real designs, in photo mockups</span></dd></div></dl>",
  enlaces: "<div class=\"case__links\"><a class=\"btn btn--solid\" href=\"trabajo\"><span lang=\"es\">Todo el trabajo</span><span lang=\"en\">All work</span> <span class=\"arr\">→</span></a><a class=\"btn btn--line\" href=\"#contacto\"><span lang=\"es\">Hablemos</span><span lang=\"en\">Let’s talk</span> <span class=\"arr\">↓</span></a></div>",
  secuencia: [
    { tipo: "texto", es: "Lo que se imprime no se corrige después.", en: "What goes to print can’t be fixed afterwards." },
    pieza("assets/impresos/iberhogar-rollup.webp", 1.22, -3, t("Roll-up de IberHogar, «Raíces que crean hogar», en el vestíbulo de una promoción", "IberHogar roll-up, “Roots that make a home”, in the lobby of a development")),
    pieza("assets/impresos/iberhogar-tarjetas.webp", 0.82, 9, t("Tarjetas de visita de IberHogar, azul noche con el logo en blanco y en dorado, sobre travertino", "IberHogar business cards, midnight blue with the logo in white and gold, on travertine")),
    { tipo: "cifra", cifra: t("10", "10"), etiqueta: t("marcas, cada una con su propia voz en papel", "brands, each with its own voice on paper") },
    pieza("assets/impresos/iberhogar-lona.webp", 1, -7, t("Lona de Còrsega Residencial, de IberHogar, en la valla de una obra", "Còrsega Residencial banner for IberHogar on a construction site fence")),
    pieza("assets/impresos/ridethewave-carteles.webp", 0.95, 6, t("Los dos carteles de Ride the Wave pegados en una pared de hormigón", "The two Ride the Wave posters pasted on a concrete wall")),
    pieza("assets/impresos/bora-valldaura-carteles.webp", 0.86, -4, t("El cartel de la noche de cine de Residencial Bora y un flyer de Valldaura 66, en una pared", "The Residencial Bora movie night poster and a Valldaura 66 flyer on a wall")),
    pieza("assets/impresos/lavidda-valldaura-flyers.webp", 1.08, 5, t("Cartel de Lavidda para sus pisos de alquiler en Sevilla y el flyer del showroom de Valldaura 66, sobre lino", "Lavidda poster for its rental homes in Seville and the Valldaura 66 showroom flyer, on linen")),
    { tipo: "texto", es: "Cada formato tiene sus reglas. La marca, las suyas.", en: "Every format has its rules. So does the brand." },
    pieza("assets/impresos/consultora-carpeta.webp", 1.12, -5, t("Carpeta corporativa de la consultora inmobiliaria sobre una mesa de travertino", "The real estate consultancy’s corporate folder on a travertine table")),
    pieza("assets/dossier/dossier-cover.webp", 0.78, 8, t("Dossier general de la consultora, portada y lomo", "The consultancy’s general brochure, cover and spine")),
    pieza("assets/periodico/periodico-portada-impresa.webp", 1.18, -2, t("Portada del periódico corporativo, impreso", "Front page of the corporate newspaper, printed")),
    pieza("assets/periodico/periodico-doble-pagina-impresa.webp", 0.92, 7, t("Doble página del periódico corporativo, impreso", "Corporate newspaper spread, printed")),
    { tipo: "cifra", cifra: t("11", "11"), etiqueta: t("formatos distintos, de la lona a la caja regalo", "different formats, from banner to gift box") },
    pieza("assets/impresos/blink-flyer-triptico.webp", 1.1, -6, t("Flyer, tríptico abierto y tarjetas de visita de B/Link, en verde y amarillo lima", "B/Link flyer, open trifold and business cards, in green and lime yellow")),
    pieza("assets/impresos/skypark-flyer.webp", 0.9, 6, t("Flyer de Skypark Valdebebas por las dos caras, sobre lino", "Skypark Valdebebas flyer, front and back, on linen")),
    pieza("assets/impresos/kroma-manual.webp", 1, -8, t("Portada del manual de marca de Kroma Living impresa, sobre travertino", "Kroma Living brand book cover, printed, on travertine")),
    pieza("assets/impresos/blink-triptico-tarjetas.webp", 0.84, 8, t("Tríptico de B/Link por fuera y por dentro, con sus tarjetas", "B/Link trifold, outside and inside, with its business cards")),
    pieza("assets/impresos/ambra-lona.webp", 1.02, -3, t("Lona de ambra collection, en degradado rojo y ámbar, en una valla", "ambra collection banner, in a red and amber gradient, on a fence")),
    { tipo: "texto", es: "Pensado para el papel desde el primer boceto.", en: "Designed for paper from the very first sketch." },
    pieza("assets/packaging/caja-cerrada.webp", 1.15, 1, t("Caja regalo del 30 aniversario de la consultora, cerrada", "The consultancy’s 30th anniversary gift box, closed")),
  ],
};
