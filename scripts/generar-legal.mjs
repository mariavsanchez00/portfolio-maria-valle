// Genera aviso-legal.html, privacidad.html y cookies.html a partir de legal/negocio.json.
//
//   node scripts/generar-legal.mjs              escribe las tres páginas
//   node scripts/generar-legal.mjs --comprobar  comprueba que están al día y que todas las páginas las enlazan;
//                                               en producción de Vercel (VERCEL_ENV=production) falla mientras
//                                               quede algún [PENDIENTE: …] en legal/negocio.json
//
// El marco (cabecera, pie y contacto) se toma de sobre-mi.html para que las tres páginas sigan el resto de la web.

import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const d = JSON.parse(readFileSync(join(raiz, "legal", "negocio.json"), "utf8"));
const comprobar = process.argv.includes("--comprobar");
const produccion = process.env.VERCEL_ENV === "production" || process.argv.includes("--produccion");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const esPendiente = (s) => /\[PENDIENTE/.test(String(s));
const v = (s) => (esPendiente(s) ? `<mark class="todo">${esc(s)}</mark>` : esc(s));

const pendientes = [];
(function recorrer(o, ruta) {
  for (const [k, val] of Object.entries(o)) {
    if (val && typeof val === "object") recorrer(val, ruta + k + ".");
    else if (esPendiente(val)) pendientes.push(ruta + k);
  }
})(d, "");

const fecha = (loc) => new Intl.DateTimeFormat(loc, { dateStyle: "long", timeZone: "UTC" }).format(new Date(d.fecha_actualizacion + "T00:00:00Z"));
const fechaEs = fecha("es-ES");
const fechaEn = fecha("en-GB");

const titular = (en) => `<dl>
<dt>${en ? "Owner" : "Titular"}</dt><dd>${v(d.titular)}</dd>
<dt>${en ? "Tax ID (NIF)" : "NIF"}</dt><dd>${v(d.nif)}</dd>
<dt>${en ? "Address" : "Domicilio"}</dt><dd>${v(d.domicilio)}</dd>
<dt>${en ? "Email" : "Correo electrónico"}</dt><dd><a href="mailto:${esc(d.email)}">${esc(d.email)}</a></dd>
<dt>${en ? "Website" : "Sitio web"}</dt><dd><a href="${esc(d.web)}">${esc(d.web)}</a></dd>
</dl>`;

const paginas = [
  {
    archivo: "aviso-legal.html",
    tituloEs: "Aviso legal", tituloEn: "Legal notice",
    descripcion: "Aviso legal de María Valle: titular, condiciones de uso, propiedad intelectual y legislación aplicable.",
    es: () => `<h2>Titular del sitio web</h2>
${titular(false)}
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
<p class="legal__upd">Última actualización: ${fechaEs}.</p>`,
    en: () => `<h2>Website owner</h2>
${titular(true)}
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
<p class="legal__upd">Last updated: ${fechaEn}.</p>`,
  },
  {
    archivo: "privacidad.html",
    tituloEs: "Política de privacidad", tituloEn: "Privacy policy",
    descripcion: "Política de privacidad de María Valle: responsable, datos que se tratan, finalidades, destinatarios y derechos.",
    es: () => `<h2>Responsable del tratamiento</h2>
${titular(false)}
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
<p>${esc(d.hosting.proveedor)} está en ${esc(d.hosting.pais_es)}. La transferencia se apoya en: ${v(d.transferencias_garantia)}.</p>
<h2>Tus derechos</h2>
<p>Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a <a href="mailto:${esc(d.email)}">${esc(d.email)}</a>. Si no estás conforme con el tratamiento, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).</p>
<p class="legal__upd">Última actualización: ${fechaEs}.</p>`,
    en: () => `<h2>Data controller</h2>
${titular(true)}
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
<p>${esc(d.hosting.proveedor)} is based in the ${esc(d.hosting.pais_en)}. The transfer relies on: ${v(d.transferencias_garantia)}.</p>
<h2>Your rights</h2>
<p>You can exercise your rights of access, rectification, erasure, objection, restriction of processing and portability by writing to <a href="mailto:${esc(d.email)}">${esc(d.email)}</a>. If you are not happy with how your data is processed, you can complain to the Spanish Data Protection Agency (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).</p>
<p class="legal__upd">Last updated: ${fechaEn}.</p>`,
  },
  {
    archivo: "cookies.html",
    tituloEs: "Política de cookies", tituloEn: "Cookie policy",
    descripcion: "Política de cookies de María Valle: esta web no instala cookies; solo recuerda tu idioma en tu navegador.",
    es: () => `<h2>Qué usa esta web</h2>
<ul>
<li><strong>Cookies</strong>: ninguna. Esta web no instala cookies propias ni de terceros.</li>
<li><strong>Almacenamiento local</strong>: una sola entrada, <code>mv-lang</code>, que guarda en tu navegador el idioma que eliges (ES o EN) para recordarlo en tu próxima visita. Es una preferencia que pides tú al pulsar el selector de idioma: no sirve para identificarte ni para publicidad y no requiere consentimiento. Puedes borrarla desde los ajustes de tu navegador.</li>
<li><strong>Estadísticas</strong>: las visitas se miden con Vercel Web Analytics, sin cookies y sin guardar nada en tu dispositivo.</li>
<li><strong>Contenido de terceros</strong>: la web no incrusta mapas, vídeos ni redes sociales de otros sitios. Los enlaces a LinkedIn u otras webs llevan a páginas externas, con sus propias políticas.</li>
</ul>
<h2>Cómo gestionarlo</h2>
<p>Desde los ajustes de tu navegador puedes ver y borrar los datos que un sitio guarda en tu dispositivo y bloquear las cookies de cualquier web.</p>
<h2>Cambios</h2>
<p>Si en el futuro se añade un servicio que use cookies no exentas, se pedirá tu consentimiento antes de cargarlo y se actualizará esta política. Más información sobre tus datos en la <a href="privacidad.html">política de privacidad</a>.</p>
<p class="legal__upd">Última actualización: ${fechaEs}.</p>`,
    en: () => `<h2>What this website uses</h2>
<ul>
<li><strong>Cookies</strong>: none. This website does not set its own or third-party cookies.</li>
<li><strong>Local storage</strong>: a single entry, <code>mv-lang</code>, which saves the language you choose (ES or EN) in your browser so it is remembered on your next visit. It is a preference you ask for by pressing the language switch: it is not used to identify you or for advertising and does not require consent. You can delete it from your browser settings.</li>
<li><strong>Statistics</strong>: visits are measured with Vercel Web Analytics, without cookies and without storing anything on your device.</li>
<li><strong>Third-party content</strong>: the site does not embed maps, videos or social networks from other sites. Links to LinkedIn or other sites lead to external pages with their own policies.</li>
</ul>
<h2>How to manage it</h2>
<p>From your browser settings you can see and delete the data a site stores on your device and block cookies from any website.</p>
<h2>Changes</h2>
<p>If a service that uses non-exempt cookies is added in the future, your consent will be requested before it loads and this policy will be updated. More about your data in the <a href="privacidad.html">privacy policy</a>.</p>
<p class="legal__upd">Last updated: ${fechaEn}.</p>`,
  },
];

// ---- marco tomado de sobre-mi.html
const marco = readFileSync(join(raiz, "sobre-mi.html"), "utf8").replace(/\r\n/g, "\n");
const iMain = marco.indexOf("<main");
const iFin = marco.indexOf("</main>");
if (iMain < 0 || iFin < 0) throw new Error("sobre-mi.html no tiene <main>.");
const inicio = marco.slice(0, iMain).replace('<a href="sobre-mi.html" class="is-active">', '<a href="sobre-mi.html">');
const final = marco.slice(iFin + "</main>".length);
const iContacto = marco.indexOf('<section class="wrap" id="contacto">', iMain);
if (iContacto < 0 || iContacto > iFin) throw new Error("No se encuentra el bloque de contacto en sobre-mi.html.");
const contacto = marco.slice(iContacto, iFin);

const reemplazarAttr = (html, selector, valor) => html.replace(selector, (_m, a, b) => a + esc(valor) + b);

function construir(p) {
  const url = d.web + p.archivo;
  let head = inicio.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(p.tituloEs)} — María Valle</title>`);
  head = reemplazarAttr(head, /(<meta name="description" content=")[^"]*(")/, p.descripcion);
  head = reemplazarAttr(head, /(<link rel="canonical" href=")[^"]*(")/, url);
  head = reemplazarAttr(head, /(<meta property="og:url" content=")[^"]*(")/, url);
  head = reemplazarAttr(head, /(<meta property="og:title" content=")[^"]*(")/, `${p.tituloEs} — María Valle`);
  head = reemplazarAttr(head, /(<meta property="og:description" content=")[^"]*(")/, p.descripcion);
  head = reemplazarAttr(head, /(<meta name="twitter:title" content=")[^"]*(")/, `${p.tituloEs} — María Valle`);
  head = reemplazarAttr(head, /(<meta name="twitter:description" content=")[^"]*(")/, p.descripcion);
  const cuerpo = `<main>
<section class="phead"><div class="wrap">
<p class="eyebrow"><span lang="es">información legal</span><span lang="en">legal information</span></p>
<h1 class="phead__title" lang="es">${esc(p.tituloEs)}</h1>
<h1 class="phead__title" lang="en">${esc(p.tituloEn)}</h1>
</div></section>
<section class="sec sec--tight"><div class="wrap">
<div class="legal" lang="es">
${p.es()}
</div>
<div class="legal" lang="en">
${p.en()}
</div>
</div></section>
${contacto}</main>`;
  return head + cuerpo + final;
}

const salidas = paginas.map((p) => ({ archivo: p.archivo, html: construir(p) }));

if (!comprobar) {
  for (const s of salidas) {
    writeFileSync(join(raiz, s.archivo), s.html, "utf8");
    console.log("escrito", s.archivo);
  }
  if (pendientes.length) console.log("Faltan datos en legal/negocio.json:", pendientes.join(", "));
  process.exit(0);
}

// ---- modo --comprobar
const errores = [];
for (const s of salidas) {
  let actual = "";
  try { actual = readFileSync(join(raiz, s.archivo), "utf8").replace(/\r\n/g, "\n"); } catch { /* no existe */ }
  if (actual !== s.html) errores.push(`${s.archivo} no está al día con legal/negocio.json: ejecuta «node scripts/generar-legal.mjs».`);
}
const enlaces = ["aviso-legal.html", "privacidad.html", "cookies.html"];
for (const f of readdirSync(raiz).filter((n) => n.endsWith(".html"))) {
  const html = readFileSync(join(raiz, f), "utf8");
  const faltan = enlaces.filter((e) => !html.includes(`href="${e}"`));
  if (faltan.length) errores.push(`${f} no enlaza a: ${faltan.join(", ")}.`);
}
if (pendientes.length) {
  const msg = `Faltan datos legales en legal/negocio.json: ${pendientes.join(", ")}.`;
  if (produccion) errores.push(msg + " La compilación de producción se detiene hasta completarlos.");
  else console.warn("AVISO (vista previa): " + msg);
}
if (errores.length) {
  for (const e of errores) console.error("ERROR: " + e);
  process.exit(1);
}
console.log("Textos legales al día" + (pendientes.length ? " (con datos pendientes; solo se permite fuera de producción)." : "."));
