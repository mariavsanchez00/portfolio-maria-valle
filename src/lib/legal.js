// Textos legales de la web (aviso legal, privacidad y cookies) a partir de legal/negocio.json.
// Son un borrador cuidado, no asesoramiento jurídico: los cambios de fondo se revisan con una asesoría.

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const esPendiente = (s) => /\[PENDIENTE/.test(String(s));
const v = (s) => (esPendiente(s) ? `<mark class="todo">${esc(s)}</mark>` : esc(s));

/** Rutas (`a.b`) de los campos de `datos` que contienen `[PENDIENTE`. */
export function pendientes(datos, ruta = "") {
  const fuera = [];
  for (const [k, val] of Object.entries(datos)) {
    if (val && typeof val === "object") fuera.push(...pendientes(val, `${ruta}${k}.`));
    else if (esPendiente(val)) fuera.push(ruta + k);
  }
  return fuera;
}

/**
 * Guardia de la compilación: en producción de Vercel (`VERCEL_ENV=production`) lanza un error mientras quede
 * algún `[PENDIENTE: …]` en `legal/negocio.json`. Fuera de producción devuelve la lista para avisar.
 */
export function comprobarLegal(datos, env = process.env) {
  const faltan = pendientes(datos);
  if (env.VERCEL_ENV === "production" && faltan.length) {
    throw new Error(
      `Faltan datos legales en legal/negocio.json: ${faltan.join(", ")}. La compilación de producción se detiene hasta completarlos.`,
    );
  }
  return faltan;
}

/** `"2026-11-27"` → «27 de noviembre de 2026» / «27 November 2026». */
export function fechaLarga(iso, locale) {
  return new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}

/** Título, descripción y archivo público de cada página legal. */
export const paginasLegales = {
  "aviso-legal": {
    archivo: "aviso-legal.html",
    tituloEs: "Aviso legal",
    tituloEn: "Legal notice",
    descripcion: "Aviso legal de María Valle: titular, condiciones de uso, propiedad intelectual y legislación aplicable.",
  },
  privacidad: {
    archivo: "privacidad.html",
    tituloEs: "Política de privacidad",
    tituloEn: "Privacy policy",
    descripcion: "Política de privacidad de María Valle: responsable, datos que se tratan, finalidades, destinatarios y derechos.",
  },
  cookies: {
    archivo: "cookies.html",
    tituloEs: "Política de cookies",
    tituloEn: "Cookie policy",
    descripcion: "Política de cookies de María Valle: esta web no instala cookies; solo recuerda tu idioma en tu navegador.",
  },
};

const titular = (d, en) => `<dl>
<dt>${en ? "Owner" : "Titular"}</dt><dd>${v(d.titular)}</dd>
${d.nif ? `<dt>${en ? "Tax ID (NIF)" : "NIF"}</dt><dd>${v(d.nif)}</dd>\n` : ""}${d.domicilio ? `<dt>${en ? "Address" : "Domicilio"}</dt><dd>${v(d.domicilio)}</dd>\n` : ""}
<dt>${en ? "Email" : "Correo electrónico"}</dt><dd><a href="mailto:${esc(d.email)}">${esc(d.email)}</a></dd>
<dt>${en ? "Website" : "Sitio web"}</dt><dd><a href="${esc(d.web)}">${esc(d.web)}</a></dd>
</dl>`;

const textos = {
  "aviso-legal": {
    es: (d, fecha) => `<h2>Titular del sitio web</h2>
${titular(d, false)}
<h2>Objeto</h2>
<p>Este sitio web es el portfolio profesional de ${v(d.titular)}. Muestra trabajos de ${esc(d.actividad_es)} y permite contactar con la titular. Usarlo implica aceptar este aviso legal.</p>
<h2>Propiedad intelectual e industrial</h2>
<p>Los textos, el diseño, el logotipo, la identidad visual de María Valle y la selección de trabajos son de la titular. Las marcas, nombres, logotipos y materiales de clientes que aparecen en los casos pertenecen a sus respectivos titulares y se muestran únicamente como referencia del trabajo realizado. No se pueden reproducir, distribuir ni transformar sin autorización de quien corresponda.</p>
<h2>Responsabilidad</h2>
<p>La titular procura que la información sea exacta y esté actualizada, pero no garantiza la ausencia de errores ni la disponibilidad continua del sitio. Los enlaces a sitios de terceros, como LinkedIn o las webs de los proyectos, se ofrecen como información: la titular no controla sus contenidos ni responde de ellos.</p>
<h2>Protección de datos y cookies</h2>
<p>El tratamiento de datos personales se explica en la <a href="privacidad.html">política de privacidad</a> y el uso de almacenamiento en el dispositivo, en la <a href="cookies.html">política de cookies</a>.</p>
<h2>Legislación aplicable</h2>
<p>Este aviso se rige por la ley española.</p>
<p class="legal__upd">Última actualización: ${fecha}.</p>`,
    en: (d, fecha) => `<h2>Website owner</h2>
${titular(d, true)}
<h2>Purpose</h2>
<p>This website is the professional portfolio of ${v(d.titular)}. It shows work in ${esc(d.actividad_en)} and lets you contact the owner. Using it means accepting this legal notice.</p>
<h2>Intellectual and industrial property</h2>
<p>The texts, design, logo, María Valle's visual identity and the selection of work belong to the owner. The brands, names, logos and materials of clients shown in the case studies belong to their respective owners and appear only as a reference to the work done. They may not be reproduced, distributed or transformed without permission from whoever holds the rights.</p>
<h2>Liability</h2>
<p>The owner aims to keep the information accurate and up to date, but does not guarantee the absence of errors or the continuous availability of the site. Links to third-party sites, such as LinkedIn or project websites, are provided for information: the owner does not control their content or answer for it.</p>
<h2>Data protection and cookies</h2>
<p>How personal data is processed is explained in the <a href="privacidad.html">privacy policy</a>, and the use of storage on your device in the <a href="cookies.html">cookie policy</a>.</p>
<h2>Applicable law</h2>
<p>This notice is governed by Spanish law.</p>
<p class="legal__upd">Last updated: ${fecha}.</p>`,
  },
  privacidad: {
    es: (d, fecha) => `<h2>Responsable del tratamiento</h2>
${titular(d, false)}
<h2>Qué datos trato y para qué</h2>
<ul>
<li><strong>Si me escribes</strong> por correo electrónico o por LinkedIn: tu nombre, tu dirección de correo o tu perfil y el contenido de tu mensaje. Los uso para responderte y, si procede, hablar de una colaboración o de una oferta de trabajo. Base legal: tu consentimiento al escribirme y las medidas precontractuales que me pidas.</li>
<li><strong>Visitas a la web</strong>: se miden con Vercel Web Analytics, que genera estadísticas agregadas sin cookies y sin crear perfiles individuales. Las uso para entender qué partes de la web se leen y mejorarla. Base legal: interés legítimo en mantener y mejorar el sitio.</li>
<li><strong>Entrega de las páginas</strong>: el proveedor de alojamiento puede tratar tu dirección IP de forma técnica y transitoria para servirte la web y proteger el servicio.</li>
</ul>
<h2>Cuánto tiempo los conservo</h2>
<p>Los mensajes, el tiempo necesario para atender tu consulta o la relación profesional que surja y, después, durante los plazos de prescripción legales. Las estadísticas, de forma agregada.</p>
<h2>A quién se comunican</h2>
<p>No vendo ni cedo tus datos. Intervienen estos proveedores, que actúan por cuenta de la titular: ${esc(d.hosting.proveedor)} (alojamiento y estadísticas del sitio, ${esc(d.hosting.pais_es)}) y Google (Gmail), proveedor del correo electrónico de la titular. Si me escribes por LinkedIn, esa red trata tus datos según su propia política.</p>
<h2>Transferencias internacionales</h2>
<p>${esc(d.hosting.proveedor)} está en ${esc(d.hosting.pais_es)}. La transferencia se apoya en: ${v(d.transferencias_garantia_es)}.</p>
<h2>Tus derechos</h2>
<p>Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a <a href="mailto:${esc(d.email)}">${esc(d.email)}</a>. Si no estás conforme con el tratamiento, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).</p>
<p class="legal__upd">Última actualización: ${fecha}.</p>`,
    en: (d, fecha) => `<h2>Data controller</h2>
${titular(d, true)}
<h2>What data I process and why</h2>
<ul>
<li><strong>If you write to me</strong> by email or on LinkedIn: your name, your email address or profile and the content of your message. I use them to reply and, where relevant, to talk about a collaboration or a job offer. Legal basis: your consent when you write to me and any pre-contractual steps you ask for.</li>
<li><strong>Website visits</strong>: measured with Vercel Web Analytics, which produces aggregated statistics without cookies and without building individual profiles. I use them to understand which parts of the site get read and to improve it. Legal basis: legitimate interest in maintaining and improving the site.</li>
<li><strong>Delivering the pages</strong>: the hosting provider may process your IP address technically and temporarily to serve you the site and protect the service.</li>
</ul>
<h2>How long I keep it</h2>
<p>Messages, for as long as needed to deal with your enquiry or any professional relationship that follows and, after that, for the legal limitation periods. Statistics, in aggregated form.</p>
<h2>Who receives it</h2>
<p>I do not sell or hand over your data. These providers act on the owner's behalf: ${esc(d.hosting.proveedor)} (hosting and site statistics, ${esc(d.hosting.pais_en)}) and Google (Gmail), the owner's email provider. If you write to me on LinkedIn, that network processes your data under its own policy.</p>
<h2>International transfers</h2>
<p>${esc(d.hosting.proveedor)} is based in the ${esc(d.hosting.pais_en)}. The transfer relies on: ${v(d.transferencias_garantia_en)}.</p>
<h2>Your rights</h2>
<p>You can exercise your rights of access, rectification, erasure, objection, restriction of processing and portability by writing to <a href="mailto:${esc(d.email)}">${esc(d.email)}</a>. If you are not happy with how your data is processed, you can complain to the Spanish Data Protection Agency (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).</p>
<p class="legal__upd">Last updated: ${fecha}.</p>`,
  },
  cookies: {
    es: (_d, fecha) => `<h2>Qué usa esta web</h2>
<ul>
<li><strong>Cookies</strong>: ninguna. Esta web no instala cookies propias ni de terceros.</li>
<li><strong>Almacenamiento en tu dispositivo</strong>: tres entradas pequeñas que guardan en tu navegador cosas que eliges tú, para recordarlas:
<ul>
<li><code>mv-lang</code> (almacenamiento local): el idioma que eliges (ES o EN), para recordarlo en tu próxima visita.</li>
<li><code>mv-motion</code> (almacenamiento local): si pulsas «Pausar movimiento», que la web siga sin animaciones cuando vuelvas.</li>
<li><code>mv-intro</code> (almacenamiento de sesión, <code>sessionStorage</code>): que ya has visto la animación de entrada durante esta visita, para no repetirla; se borra al cerrar la pestaña.</li>
</ul>
Son preferencias que pides tú al usar la web: no sirven para identificarte ni para publicidad y no requieren consentimiento. Puedes borrarlas desde los ajustes de tu navegador.</li>
<li><strong>Estadísticas</strong>: las visitas se miden con Vercel Web Analytics, sin cookies y sin guardar nada en tu dispositivo.</li>
<li><strong>Contenido de terceros</strong>: la web no incrusta mapas, vídeos ni redes sociales de otros sitios. Los enlaces a LinkedIn u otras webs llevan a páginas externas, con sus propias políticas.</li>
</ul>
<h2>Cómo gestionarlo</h2>
<p>Desde los ajustes de tu navegador puedes ver y borrar los datos que un sitio guarda en tu dispositivo y bloquear las cookies de cualquier web.</p>
<h2>Cambios</h2>
<p>Si en el futuro se añade un servicio que use cookies no exentas, se pedirá tu consentimiento antes de cargarlo y se actualizará esta política. Más información sobre tus datos en la <a href="privacidad.html">política de privacidad</a>.</p>
<p class="legal__upd">Última actualización: ${fecha}.</p>`,
    en: (_d, fecha) => `<h2>What this website uses</h2>
<ul>
<li><strong>Cookies</strong>: none. This website does not set its own or third-party cookies.</li>
<li><strong>Storage on your device</strong>: three small entries that save things you choose in your browser, so they are remembered:
<ul>
<li><code>mv-lang</code> (local storage): the language you choose (ES or EN), remembered on your next visit.</li>
<li><code>mv-motion</code> (local storage): if you press “Pause motion”, so the site stays free of animation when you come back.</li>
<li><code>mv-intro</code> (session storage, <code>sessionStorage</code>): that you have already seen the entry animation during this visit, so it is not repeated; it is deleted when you close the tab.</li>
</ul>
They are preferences you ask for by using the site: they are not used to identify you or for advertising and do not require consent. You can delete them from your browser settings.</li>
<li><strong>Statistics</strong>: visits are measured with Vercel Web Analytics, without cookies and without storing anything on your device.</li>
<li><strong>Third-party content</strong>: the site does not embed maps, videos or social networks from other sites. Links to LinkedIn or other sites lead to external pages with their own policies.</li>
</ul>
<h2>How to manage it</h2>
<p>From your browser settings you can see and delete the data a site stores on your device and block cookies from any website.</p>
<h2>Changes</h2>
<p>If a service that uses non-exempt cookies is added in the future, your consent will be requested before it loads and this policy will be updated. More about your data in the <a href="privacidad.html">privacy policy</a>.</p>
<p class="legal__upd">Last updated: ${fecha}.</p>`,
  },
};

/** HTML del cuerpo de una página legal, en español y en inglés, listo para meter en `<div class="legal">`. */
export function renderLegal(pagina, datos) {
  const t = textos[pagina];
  if (!t) throw new Error(`Página legal desconocida: ${pagina}`);
  return {
    es: t.es(datos, fechaLarga(datos.fecha_actualizacion, "es-ES")),
    en: t.en(datos, fechaLarga(datos.fecha_actualizacion, "en-GB")),
  };
}
