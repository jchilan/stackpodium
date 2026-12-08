// Spanish finance site for stackpodium.com.
// usage: node src/build.js <output-dir> <domain>
// output-dir must be /tmp/<name> or <repo>/_site
const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error("usage: node src/build.js <output-dir> <domain>");
  process.exit(1);
}
const domain = args[args.length - 1];
const outArg = args[args.length - 2];
if (!/^[a-z0-9.-]+$/.test(domain)) throw new Error("bad domain");

const repo = path.resolve(__dirname, "..");
const out = path.resolve(outArg);
if (out === repo) throw new Error("Refusing to build into the repo root");
if (out === path.join(repo, "sites") || out.startsWith(path.join(repo, "sites") + path.sep)) {
  throw new Error("Refusing to build into sites/");
}
if (out === "/" || out === "/tmp" || out === "/home" || out === "/agent") {
  throw new Error("Refusing to wipe " + out);
}
const allowed = out.startsWith("/tmp/") || out === path.join(repo, "_site");
if (!allowed) throw new Error("Output must be /tmp/<dir> or <repo>/_site");
if (fs.existsSync(out) && fs.lstatSync(out).isSymbolicLink()) throw new Error("output is a symlink");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const BASE = "https://" + domain;
const EMAIL = "joanpau.ch22@gmail.com";
const MAILTO = "mailto:" + EMAIL;
const COBROS = "https://cobros.stackpodium.com";
const PANEL_PAY = "https://buy.stripe.com/eVqdR2cElgmP5Kyf0o7Zu00";
const NIF = "49806559J";
const DOMICILIO = "Granollers";
const IMPACT = "53d8f414-ba12-4a21-8424-015dca09712f";
const UPDATED = "8 de diciembre de 2026";

const COBRA_CARD = "Tu agente de IA que persigue las facturas pendientes por ti. Programa los recordatorios, los redacta con tu tono y tú los apruebas con un clic.";
const COBRA_COPY = COBRA_CARD + " Para autónomos y pequeñas empresas.";
const PANEL_COPY = "Un panel para asesorías y gestorías: calcula qué fecha de obligación corresponde a cada cliente, prepara los avisos con IA y te muestra quién está listo y quién no. Tú revisas y envías desde tu correo.";
const PANEL_LIMIT = "No emite facturas, no las envía a Hacienda y no se conecta a la AEAT. No sustituye al programa de facturación de tu cliente. No es asesoramiento fiscal ni jurídico.";
const COBRA_PRICE = "19 €/mes + IVA, 14 días gratis";
const PANEL_PRICE = "149 €/mes + IVA por despacho. Sin prueba gratuita. Sin permanencia.";
const CIERRE_PDF = "/informe-cierre-ejemplo.pdf";
const CIERRE_PAY_GESTORIAS = "https://buy.stripe.com/8x2bIU6fX9Yrdd0bOc7Zu01";
const CIERRE_PAY_PYMES = "https://buy.stripe.com/14AcMY1ZH0nR7SG9G47Zu02";
const CIERRE_COPY = "Una presentación de 8 páginas que le dice a una pyme cómo terminará el año: ventas y beneficio previstos al cierre, comparados con el año anterior, Impuesto de Sociedades estimado y lo que tendrá que pagar en los meses siguientes. Se prepara a partir del balance de sumas y saldos. Las gestorías la reciben con su propia marca para dársela a sus clientes.";
const CIERRE_LIMIT = "Es una estimación orientativa hecha con la contabilidad que nos envías. No presenta impuestos ni sustituye a tu gestor. No es asesoramiento fiscal.";
const CIERRE_CARD = "Una presentación que le dice a una pyme cómo terminará el año: beneficio previsto, Impuesto de Sociedades estimado y los próximos pagos a Hacienda y a la Seguridad Social. Las gestorías la reciben con su marca.";
const CIERRE_PRICE = "Gestorías: 39 € por cliente + IVA. Pymes: 79 € + IVA.";
const CIERRE_TERMS = "Se paga al encargarlo, con tarjeta a través de Stripe. Entrega en 48 horas desde que recibimos la contabilidad, con la factura.";

const MARK = `<svg class="mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="8" fill="#ffffff"/><path d="M8 12h16M8 17h12M8 22h8" stroke="#0B1F3A" stroke-width="2" stroke-linecap="round"/></svg>`;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function write(rel, text) {
  const file = path.join(out, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
}

function nav(onHome) {
  const href = (id) => (onHome ? "#" + id : "/#" + id);
  return `<nav class="nav" aria-label="Secciones"><a href="${href("servicios")}">Servicios</a><a href="${href("como-funciona")}">Cómo funciona</a><a href="${href("quienes-somos")}">Nosotros</a><a href="${href("contacto")}">Contacto</a></nav>`;
}

function footer(current) {
  const item = (href, label) => {
    const here = current === href ? ' aria-current="page"' : "";
    return `<a href="${href}"${here}>${label}</a>`;
  };
  return `<footer class="bottom"><div class="wrap">
<nav class="legal" aria-label="Información legal">${item("/aviso-legal/", "Aviso legal")}${item("/condiciones/", "Condiciones")}${item("/privacidad/", "Privacidad")}${item("/cookies/", "Cookies")}</nav>
<p class="fine">Titular: Joan Pau Chilan. NIF: ${esc(NIF)}. Domicilio: ${esc(DOMICILIO)}. <a href="${MAILTO}">${esc(EMAIL)}</a></p>
<p class="fine">© 2026 StackPodium</p>
</div></footer>`;
}

const REVEAL_SCRIPT = `<script>(function(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver"in window))return;var nodes=document.querySelectorAll(".reveal");if(!nodes.length)return;var vh=window.innerHeight||0;var io=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(!entry.isIntersecting)return;entry.target.classList.add("is-in");io.unobserve(entry.target);});},{rootMargin:"0px 0px -8% 0px",threshold:0.08});nodes.forEach(function(node){var r=node.getBoundingClientRect();if(r.top<vh*0.96&&r.bottom>0)node.classList.add("is-in");else io.observe(node);});document.documentElement.classList.add("js");})();</script>`;

function shell({ title, description, canonicalPath, body, jsonLd, onHome }) {
  const canonical = BASE + canonicalPath;
  const blocks = jsonLd || [];
  const ld = blocks
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`)
    .join("\n");
  return `<!DOCTYPE html>
<html lang="es-ES">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name='impact-site-verification' value='${IMPACT}'>
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="StackPodium">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta name="theme-color" content="#0B1F3A">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/site.css">
${ld}
</head>
<body>
<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="top"><div class="wrap bar">
<a class="brand" href="/">${MARK}Stack<b>Podium</b></a>
${nav(onHome)}
</div></header>
<main id="contenido">
${body}
</main>
${footer(canonicalPath)}
${REVEAL_SCRIPT}
</body>
</html>
`;
}

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "StackPodium",
  url: BASE + "/",
  email: EMAIL,
  areaServed: "ES",
  knowsLanguage: "es-ES",
};

const homeDesc = "Informe de cierre de año para pymes y gestorías (desde 39 € + IVA), Cobra a tiempo (19 €/mes + IVA, 14 días gratis) y un panel para ordenar la migración a la factura electrónica en asesorías (149 €/mes + IVA por despacho, sin prueba gratuita).";
const homeLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "StackPodium",
  url: BASE + "/",
  inLanguage: "es-ES",
  description: homeDesc,
};

const homeBody = `<section class="hero" aria-labelledby="titulo"><div class="hero-glow" aria-hidden="true"></div><div class="wrap hero-copy">
<h1 id="titulo">Herramientas financieras para autónomos, pymes y asesorías</h1>
<p class="lede">El alta y el pago se hacen en la web de cada servicio.</p>
</div></section>
<section class="services-block" id="servicios" aria-label="Servicios"><div class="wrap">
<div class="services">
<article class="offer offer-c reveal" id="cierre" aria-labelledby="cierre-title">
<p class="kicker">Gestorías y pymes</p>
<h2 id="cierre-title">Informe de cierre de año</h2>
<p class="blurb">${esc(CIERRE_CARD)}</p>
<ul class="points">
<li>Beneficio previsto al cierre del año</li>
<li>Próximos pagos y dinero que queda</li>
<li>Con la marca de tu gestoría</li>
</ul>
<div class="card-foot"><p class="price">${esc(CIERRE_PRICE)}</p><a class="btn secondary" href="${CIERRE_PDF}">Ver un ejemplo</a><a class="btn" href="${CIERRE_PAY_GESTORIAS}" rel="noopener">Pagar · gestorías</a><a class="btn" href="${CIERRE_PAY_PYMES}" rel="noopener">Pagar · pymes</a></div>
</article>
<article class="offer offer-a reveal" id="cobra" aria-labelledby="cobra-title">
<p class="kicker">Autónomos y pequeñas empresas</p>
<h2 id="cobra-title">Cobra a tiempo</h2>
<p class="blurb">${esc(COBRA_CARD)}</p>
<ul class="points">
<li>Recordatorios programados</li>
<li>Redactados con tu tono</li>
<li>Tú apruebas cada envío</li>
</ul>
<div class="card-foot"><p class="price">${esc(COBRA_PRICE)}</p><a class="btn" href="${COBROS}">Pruébalo gratis</a></div>
</article>
<article class="offer offer-b reveal" id="panel" aria-labelledby="panel-title">
<p class="kicker">Asesorías y gestorías</p>
<h2 id="panel-title">Panel de migración a factura electrónica para asesorías</h2>
<p class="blurb">${esc(PANEL_COPY)}</p>
<p class="limit">${esc(PANEL_LIMIT)}</p>
<div class="card-foot"><p class="price">${esc(PANEL_PRICE)}</p><a class="btn" href="${PANEL_PAY}" rel="noopener">Contratar</a></div>
</article>
<section class="detail detail-c reveal" aria-labelledby="cierre-title">
<h3>Qué incluye el informe</h3>
<p>${esc(CIERRE_TERMS)} <a href="/enviar-contabilidad/">Qué archivos necesitamos y cómo enviarlos</a>.</p>
<p>${esc(CIERRE_LIMIT)}</p>
</section>
<section class="detail detail-a reveal" aria-labelledby="cobra-title">
<h3>Qué hace Cobra a tiempo</h3>
<p>Para autónomos y pequeñas empresas. 14 días gratis. El alta y el pago se hacen en <a href="${COBROS}">cobros.stackpodium.com</a>.</p>
</section>
<section class="detail detail-b reveal" aria-labelledby="panel-title">
<h3>Qué hace el panel</h3>
<p>Es la primera versión: lo que llegue después no tiene fecha comprometida.</p>
<p>149 € al mes por despacho, IVA no incluido. Cancelas cuando quieras y el servicio sigue hasta el final del periodo ya pagado.</p>
</section>
</div>
</div></section>
<section class="band" id="como-funciona" aria-labelledby="como-title"><div class="wrap">
<h2 id="como-title">Cómo funciona</h2>
<div class="how">
<article class="reveal">
<h3>Informe de cierre de año</h3>
<ol>
<li><span class="n">1</span><span>Lo pagas con tarjeta: las gestorías eligen cuántos clientes.</span></li>
<li><span class="n">2</span><span>Te pedimos el último balance de sumas y saldos y el cierre del año anterior.</span></li>
<li><span class="n">3</span><span>En 48 horas recibes la presentación en PDF y la factura, con tu marca si eres gestoría.</span></li>
</ol>
</article>
<article class="reveal">
<h3>Cobra a tiempo</h3>
<ol>
<li><span class="n">1</span><span>El agente programa los recordatorios de las facturas que siguen pendientes.</span></li>
<li><span class="n">2</span><span>Los redacta con tu tono.</span></li>
<li><span class="n">3</span><span>Tú los apruebas con un clic.</span></li>
</ol>
</article>
<article class="reveal">
<h3>Panel para asesorías</h3>
<ol>
<li><span class="n">1</span><span>Calcula la fecha de obligación de cada cliente y muestra la fuente.</span></li>
<li><span class="n">2</span><span>Prepara los avisos con IA para que tú los revises.</span></li>
<li><span class="n">3</span><span>Los envías desde tu correo. El panel no se conecta a la AEAT.</span></li>
</ol>
</article>
</div>
</div></section>
<section class="block" id="quienes-somos" aria-labelledby="quienes-title"><div class="wrap">
<h2 id="quienes-title">Quiénes somos</h2>
<div class="who reveal">
<p>StackPodium es el sitio de Joan Pau Chilan. Hacemos herramientas para el trabajo administrativo en España: un informe de cierre de año para pymes, que las gestorías pueden dar con su marca; una herramienta para que autónomos y pequeñas empresas preparen los recordatorios de las facturas pendientes; y un panel para que las asesorías ordenen la migración a la factura electrónica, cliente a cliente.</p>
<p>${esc(PANEL_LIMIT)}</p>
<p>El alta de Cobra a tiempo está en <a href="${COBROS}">cobros.stackpodium.com</a>. El panel se contrata en <a href="${PANEL_PAY}" rel="noopener">la página de pago</a>.</p>
</div>
</div></section>
<section class="block" id="contacto" aria-labelledby="contacto-title"><div class="wrap">
<h2 id="contacto-title">Contacto</h2>
<div class="contact-box reveal">
<p>Para una duda sobre el informe de cierre, sobre los otros servicios o sobre el tratamiento de tus datos, escribe a <a class="mail" href="${MAILTO}">${esc(EMAIL)}</a>.</p>
<a class="btn" href="${MAILTO}">Enviar un correo</a>
</div>
</div></section>`;

write("index.html", shell({
  title: "StackPodium | Informe de cierre, cobros y factura electrónica",
  description: homeDesc,
  canonicalPath: "/",
  body: homeBody,
  jsonLd: [orgLd, homeLd],
  onHome: true,
}));

function legalPage(slug, title, description, inner) {
  const body = `<div class="page"><div class="wrap prose"><p class="crumb"><a href="/">Portada</a></p><h1>${esc(title)}</h1>${inner}<p>Actualizado el ${esc(UPDATED)}.</p></div></div>`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    inLanguage: "es-ES",
    url: BASE + "/" + slug + "/",
  };
  write(slug + "/index.html", shell({
    title: title + " | StackPodium",
    description,
    canonicalPath: "/" + slug + "/",
    body,
    jsonLd: [orgLd, ld],
    onHome: false,
  }));
}

const idList = `<ul>
<li>Titular: Joan Pau Chilan.</li>
<li>NIF: ${esc(NIF)}.</li>
<li>Domicilio: ${esc(DOMICILIO)}.</li>
<li>Correo: <a href="${MAILTO}">${esc(EMAIL)}</a>.</li>
<li>Sitio: <a href="${BASE}/">${esc(BASE)}/</a>.</li>
</ul>`;

legalPage(
  "aviso-legal",
  "Aviso legal",
  "Identificación del titular de stackpodium.com y objeto del sitio. NIF 49806559J, domicilio en Granollers.",
  `<p>Este aviso se refiere a stackpodium.com.</p>
<h2>Identificación</h2>
${idList}
<h2>Objeto</h2>
<p>El sitio presenta dos servicios de software. Cobra a tiempo es para autónomos y pequeñas empresas; el alta y el pago están en <a href="${COBROS}">cobros.stackpodium.com</a>. El panel de migración a la factura electrónica es para asesorías y gestorías; la contratación está en <a href="${PANEL_PAY}" rel="noopener">la página de pago</a>.</p>
<p>${esc(PANEL_LIMIT)}</p>
<h2>Propiedad intelectual</h2>
<p>Los textos, el nombre StackPodium y el diseño de este sitio corresponden a su titular. Hace falta permiso para copiarlos con fines de explotación. Los nombres de terceros que aparezcan corresponden a sus titulares.</p>
<h2>Responsabilidad</h2>
<p>La información es general. No es una recomendación personalizada ni asesoramiento fiscal o jurídico. cobros.stackpodium.com y la página de pago del panel tienen su propio funcionamiento.</p>
<h2>Uso del sitio</h2>
<p>Usa el sitio de forma lícita y sin interferir en su funcionamiento.</p>
<h2>Legislación</h2>
<p>Se aplica la ley española.</p>`
);

legalPage(
  "condiciones",
  "Condiciones de contratación",
  "Precios de Cobra a tiempo y del panel para asesorías. La contratación se cierra en la web de cada servicio.",
  `<p>Estas condiciones informan de los precios publicados hoy. Cobra a tiempo y el panel se contratan en la web de cada servicio. El informe de cierre se paga en su página de pago de Stripe.</p>
<h2>Identificación</h2>
${idList}
<h2>Dónde se contrata</h2>
<p>Cobra a tiempo se da de alta en <a href="${COBROS}">cobros.stackpodium.com</a>. El panel de asesorías se contrata en <a href="${PANEL_PAY}" rel="noopener">la página de pago</a>. El pago con tarjeta lo procesa Stripe en ese flujo. Esta página no recoge el número de la tarjeta.</p>
<h2>Informe de cierre de año</h2>
<p>${esc(CIERRE_COPY)}</p>
<ul>
<li>Precio para gestorías: 39 € por cliente, IVA no incluido. El informe lleva la marca de la gestoría.</li>
<li>Precio para pymes: 79 € por informe, IVA no incluido.</li>
<li>Entrega en 48 horas desde que recibimos la contabilidad completa.</li>
<li>Se paga al encargarlo, con tarjeta, en la página de pago de Stripe: <a href="${CIERRE_PAY_GESTORIAS}" rel="noopener">gestorías</a> o <a href="${CIERRE_PAY_PYMES}" rel="noopener">pymes</a>. Esta web no recoge el número de la tarjeta.</li>
<li>La factura se envía junto con el informe.</li></ul>
<p>${esc(CIERRE_LIMIT)}</p>
<h2>Cobra a tiempo</h2>
<p>${esc(COBRA_COPY)}</p>
<ul>
<li>Precio: 19 € al mes, IVA no incluido.</li>
<li>Prueba: 14 días gratis.</li>
<li>Para autónomos y pequeñas empresas.</li>
</ul>
<h2>Panel de migración a factura electrónica</h2>
<p>${esc(PANEL_COPY)}</p>
<ul>
<li>Precio: 149 € al mes por despacho, IVA no incluido.</li>
<li>Sin prueba gratuita.</li>
<li>Sin permanencia: cancelas cuando quieras y el servicio sigue hasta el final del periodo ya pagado.</li>
<li>Se cobra al activar el acceso.</li>
</ul>
<p>${esc(PANEL_LIMIT)}</p>
<p>Es la primera versión del producto. Lo que llegue después no tiene fecha comprometida.</p>
<h2>Precios</h2>
<p>Los precios de esta web no incluyen el IVA. El servicio no incluye un resultado económico concreto.</p>
<h2>Legislación</h2>
<p>Se aplica la ley española.</p>`
);

legalPage(
  "privacidad",
  "Política de privacidad",
  "Qué datos trata stackpodium.com: una web informativa, sin cuentas, sin lista de correo, sin analítica y sin cookies propias.",
  `<p>Esta política cubre stackpodium.com. El alta en Cobra a tiempo y la contratación del panel se hacen en sus propias webs, con su propia información sobre datos. El pago con tarjeta lo recoge Stripe en esos flujos; esta web no ve el número de la tarjeta.</p>
<h2>Responsable</h2>
${idList}
<h2>Qué datos hay en esta web</h2>
<ul>
<li>No hay cuentas, formularios, lista de correo ni zona de clientes.</li>
<li>No instalamos cookies.</li>
<li>No usamos analítica ni publicidad.</li>
<li>Si escribes a <a href="${MAILTO}">${esc(EMAIL)}</a>, tratamos tu correo, el mensaje y los datos que incluyas, para responderte.</li>
<li>El alojamiento es GitHub Pages. El servidor puede registrar la dirección IP, la fecha y el identificador del navegador por seguridad y operación.</li>
</ul>
<h2>Finalidad y base jurídica</h2>
<ul>
<li>Mostrar la web: interés legítimo en informar de los dos servicios.</li>
<li>Responder tu correo: interés legítimo en atender la consulta, o medidas precontractuales si preguntas por un servicio.</li>
</ul>
<p>No elaboramos perfiles y no enviamos publicidad. No hay lista de correo.</p>
<h2>Destinatarios</h2>
<p>GitHub aloja la web. No vendemos datos ni los cedemos para publicidad. Si la ley lo exige, podríamos comunicarlos a una autoridad.</p>
<h2>Transferencias</h2>
<p>GitHub puede tratar datos de registro fuera del Espacio Económico Europeo.</p>
<h2>Conservación</h2>
<p>Los correos se conservan el tiempo necesario para atender la consulta y las obligaciones legales.</p>
<h2>Informe de cierre</h2>
<p>Si encargas el informe de cierre, tratamos la contabilidad que nos envías solo para prepararlo y entregarlo. Si nos la envía una gestoría con datos de sus clientes, actuamos como encargado del tratamiento y antes firmamos con ella el contrato de encargo. Borramos los archivos contables 30 días después de la entrega, salvo lo que la ley obligue a conservar, como la factura.</p>
<h2>Encargo en el panel</h2>
<p>Si una asesoría contrata el panel, el tratamiento de los datos de sus clientes se rige por el contrato de ese servicio.</p>
<h2>Derechos</h2>
<p>Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad, y retirar el consentimiento cuando el tratamiento se base en él, escribiendo a <a href="${MAILTO}">${esc(EMAIL)}</a>. También puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="noopener noreferrer">aepd.es</a>).</p>
<h2>Menores</h2>
<p>El sitio no se dirige a menores de 14 años.</p>`
);

legalPage(
  "enviar-contabilidad",
  "Cómo enviarnos la contabilidad",
  "Qué archivos necesitamos para preparar el informe de cierre de año, cómo sacarlos de A3, Sage, Holded o ContaSol y dónde enviarlos.",
  `<p>Para preparar el informe de cierre de año necesitamos dos archivos de cada empresa. Se sacan en un par de minutos desde cualquier programa de contabilidad.</p>
<h2>1. Qué archivos necesitamos</h2>
<ul>
<li><strong>Balance de sumas y saldos del año en curso</strong>, desde el 1 de enero hasta el último mes que tengas cerrado.</li>
<li><strong>Balance de sumas y saldos del año anterior completo</strong>, a 31 de diciembre, antes del asiento de cierre. Sirve para comparar.</li>
<li><strong>Opcional:</strong> el balance a cierre de cada trimestre del año en curso. Con ellos el informe muestra cómo ha ido el año trimestre a trimestre.</li>
</ul>
<h2>2. Cómo sacarlos para que salgan bien</h2>
<ul>
<li><strong>Sin regularización ni cierre.</strong> Si el listado incluye el asiento de regularización, las cuentas de ventas y gastos salen a cero y no podemos calcular el beneficio.</li>
<li><strong>Con 4 dígitos de detalle.</strong> Es lo que necesitamos, y así el archivo no incluye nombres de clientes ni de proveedores. Si tu programa solo lo saca por subcuentas, también nos vale.</li>
<li><strong>En Excel</strong> si puedes. CSV o PDF también nos sirven.</li>
</ul>
<h2>3. Dónde está en tu programa</h2>
<ul>
<li><strong>a3ASESOR (eco o con):</strong> en los listados contables, el Balance de Sumas y Saldos. Elige el periodo y exporta a Excel.</li>
<li><strong>Sage (50, 200 o Despachos):</strong> en los listados de contabilidad, el balance de sumas y saldos. En la última pantalla del asistente, elige como salida Excel o fichero.</li>
<li><strong>Holded:</strong> en Contabilidad, el informe de balance de sumas y saldos. Elige las fechas y descárgalo en Excel.</li>
<li><strong>ContaSol:</strong> el listado de Sumas y Saldos. Elige el periodo sin el cierre y guárdalo en Excel o PDF.</li>
<li><strong>Otro programa:</strong> busca «sumas y saldos» o «balance de comprobación». Si no lo encuentras, escríbenos y te ayudamos.</li>
</ul>
<h2>4. Cómo enviarlos</h2>
<p>Escribe a <a href="${MAILTO}">${esc(EMAIL)}</a> con el asunto «Contabilidad» y el nombre de la empresa. Si son varias empresas, un correo por empresa o todo en un .zip con una carpeta por empresa.</p>
<p><strong>Si eres gestoría</strong>, añade tu logo (PNG o SVG), el color de tu marca si lo tienes y el nombre con el que quieres que aparezca el despacho en el informe.</p>
<h2>5. Qué pasa después</h2>
<ul>
<li>Te confirmamos que hemos recibido los archivos el mismo día laborable.</li>
<li>Si falta algo o un archivo no cuadra, te lo decimos enseguida, sin esperar al plazo.</li>
<li>En 48 horas desde que lo tenemos todo, recibes cada informe en PDF y la factura.</li>
</ul>
<h2>6. Tus datos</h2>
<p>Usamos la contabilidad solo para preparar el informe y borramos los archivos 30 días después de la entrega. Si eres gestoría y nos envías datos de tus clientes, antes firmamos contigo el contrato de encargo del tratamiento: te lo enviamos al confirmar el pedido. Más detalle en la <a href="/privacidad/">política de privacidad</a>.</p>`
);

legalPage(
  "cookies",
  "Cookies",
  "stackpodium.com no instala cookies propias ni de analítica. Por eso no hay banner de consentimiento.",
  `<p>Esta web no instala cookies propias ni de terceros. No hay analítica, ni publicidad, ni una lista de correo.</p>
<p>No mostramos un banner de consentimiento: no hay cookies no necesarias que aceptar.</p>
<p>Al salir hacia <a href="${COBROS}">cobros.stackpodium.com</a> o <a href="${PANEL_PAY}" rel="noopener">la página de pago del panel</a>, esos sitios pueden usar sus propias cookies. Su información se aplica allí.</p>
<p>Puedes borrar las cookies que ya tenga tu navegador desde su configuración. Esta web no las necesita para funcionar.</p>
<p>Si más adelante usáramos cookies no necesarias, actualizaremos esta página y pediremos consentimiento antes.</p>`
);

const CASES = ["first-app", "saas-mvp", "interface", "mobile-app", "ai-editor", "coding-agent", "no-code-agent", "custom-agent", "browser-game", "internal-tool"];
const COMPARES = ["lovable-vs-bolt", "lovable-vs-replit", "bolt-vs-replit", "v0-vs-lovable", "cursor-vs-github-copilot", "cursor-vs-devin-desktop", "cursor-vs-windsurf", "claude-code-vs-codex", "claude-code-vs-cursor", "n8n-vs-make", "n8n-vs-zapier", "langgraph-vs-crewai", "rosebud-ai-vs-gdevelop"];
const LANGS = ["", "pt/", "es/", "zh/"];
const reserved = new Set(["aviso-legal/", "condiciones/", "privacidad/", "cookies/", "enviar-contabilidad/"]);
const redirectDirs = [];
const seen = new Set();
function addDir(slug) {
  if (!slug.endsWith("/")) throw new Error("dir redirect must end with /: " + slug);
  if (seen.has(slug) || reserved.has(slug)) throw new Error("bad redirect " + slug);
  seen.add(slug);
  redirectDirs.push(slug);
}
for (const lang of LANGS) {
  if (lang) addDir(lang);
  for (const id of CASES) addDir(lang + id + "/");
  for (const page of ["sponsor/", "privacy/"]) addDir(lang + page);
  for (const pair of COMPARES) addDir(lang + "compare/" + pair + "/");
}
addDir("playforge/");
addDir("playforge/generator/");
addDir("es/playforge/");
if (redirectDirs.length !== 106) throw new Error("expected 106 directory redirects, got " + redirectDirs.length);

const redirectFiles = ["playforge/thanks.html"];

function redirectHtml() {
  const target = BASE + "/";
  return `<!DOCTYPE html>
<html lang="es-ES">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Página movida | StackPodium</title>
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0; url=${target}">
<meta name='impact-site-verification' value='${IMPACT}'>
<style>body{font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;margin:2rem;line-height:1.5;background:#F7F9FC;color:#334155}a{color:#2563EB}</style>
</head>
<body>
<p>Esta página se ha movido. <a href="${target}">Ir a la portada de StackPodium</a>.</p>
<script>location.replace(${JSON.stringify(target)});</script>
</body>
</html>
`;
}
for (const slug of redirectDirs) write(slug + "index.html", redirectHtml());
for (const file of redirectFiles) write(file, redirectHtml());
write("404.html", redirectHtml());

const pages = ["/", "/aviso-legal/", "/condiciones/", "/privacidad/", "/cookies/"];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${BASE}${p}</loc><lastmod>2026-12-08</lastmod></url>`).join("\n")}\n</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /sites/\n\nSitemap: ${BASE}/sitemap.xml\n`);
write("CNAME", domain + "\n");
write(".nojekyll", "");
write("favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#0B1F3A"/><path d="M8 12h16M8 17h12M8 22h8" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/></svg>\n`);
write("site.css", fs.readFileSync(path.join(__dirname, "site.css")));
write(CIERRE_PDF.slice(1), fs.readFileSync(path.join(__dirname, "assets", "informe-cierre-ejemplo.pdf")));
write("llms.txt", `# StackPodium

> Sitio en español (es-ES) con servicios para autónomos, pequeñas empresas y asesorías en España.

## Servicios

- [Informe de cierre de año](${BASE}/#cierre): ${CIERRE_COPY} ${CIERRE_PRICE} ${CIERRE_TERMS} Pago gestorías: ${CIERRE_PAY_GESTORIAS}. Pago pymes: ${CIERRE_PAY_PYMES}. Ejemplo: ${BASE}${CIERRE_PDF}
- [Cobra a tiempo](${COBROS}): ${COBRA_COPY} ${COBRA_PRICE}. Alta y pago en ${COBROS}.
- [Panel de migración a factura electrónica para asesorías](${PANEL_PAY}): ${PANEL_COPY} ${PANEL_PRICE} ${PANEL_LIMIT} Contratación en ${PANEL_PAY}.

## Páginas

- [Portada](${BASE}/)
- [Aviso legal](${BASE}/aviso-legal/)
- [Condiciones de contratación](${BASE}/condiciones/)
- [Política de privacidad](${BASE}/privacidad/)
- [Cookies](${BASE}/cookies/)

## Contacto

- ${EMAIL}
- NIF: ${NIF}
- Domicilio: ${DOMICILIO}
`);

if (fs.existsSync(path.join(out, "sites"))) throw new Error("sites/ must not be emitted");

const banned = [
  /beehiiv/i,
  /vercel/i,
  /asesorias\.stackpodium\.com/i,
  /PENDIENTE/,
  /lovable/i,
  /playforge/i,
  /affiliate/i,
  /zapier/i,
  /patrocin/i,
  /newsletter/i,
  /bolet[ií]n/i,
  /boletim/i,
  /ingresos/i,
  /millones/i,
  /rentabilidad/i,
  /copilot/i,
  /replit/i,
  /windsurf/i,
  /gdevelop/i,
  /rosebud/i,
  /vibe coder/i,
  /hreflang/i,
  /fonts\.googleapis\.com/,
  /fonts\.gstatic\.com/,
  /google-analytics/i,
  /googletagmanager/i,
];

function walk(dir, files) {
  for (const name of fs.readdirSync(dir)) {
    const file = path.join(dir, name);
    if (fs.statSync(file).isDirectory()) walk(file, files);
    else files.push(file);
  }
  return files;
}
const files = walk(out, []);
for (const file of files) {
  if (!/\.(html|txt|xml|css|svg)$/.test(file)) continue;
  const text = fs.readFileSync(file, "utf8");
  for (const rule of banned) {
    if (rule.test(text)) throw new Error("banned " + rule + " in " + path.relative(out, file));
  }
}

const home = fs.readFileSync(path.join(out, "index.html"), "utf8");
const required = [
  'lang="es-ES"',
  COBRA_CARD,
  "Recordatorios programados",
  "Redactados con tu tono",
  "Tú apruebas cada envío",
  COBRA_PRICE,
  "Pruébalo gratis",
  COBROS,
  "Panel de migración a factura electrónica para asesorías",
  PANEL_COPY,
  PANEL_LIMIT,
  "149 €/mes + IVA por despacho",
  "Sin prueba gratuita",
  PANEL_PAY,
  ">Contratar<",
  NIF,
  DOMICILIO,
  "/aviso-legal/",
  "/condiciones/",
  "/privacidad/",
  "/cookies/",
];
for (const bit of required) {
  if (!home.includes(bit)) throw new Error("homepage missing: " + bit);
}
if (/<script[^>]*\ssrc=/i.test(home)) throw new Error("homepage loads an external script");
if (!home.includes("IntersectionObserver")) throw new Error("homepage missing the reveal script");
if (home.includes('http-equiv="refresh"')) throw new Error("homepage must not refresh");

const sitemap = fs.readFileSync(path.join(out, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const expectLocs = pages.map((p) => BASE + p);
if (locs.join("\n") !== expectLocs.join("\n")) throw new Error("sitemap mismatch\n" + locs.join("\n"));
if (sitemap.includes("/sites/")) throw new Error("sitemap lists sites/");

let refreshCount = 0;
for (const file of files) {
  if (!file.endsWith(".html")) continue;
  const text = fs.readFileSync(file, "utf8");
  if (text.includes('http-equiv="refresh"')) {
    refreshCount += 1;
    if (!text.includes('rel="canonical" href="' + BASE + '/"')) throw new Error("redirect missing canonical: " + file);
  }
}
if (refreshCount !== redirectDirs.length + redirectFiles.length + 1) {
  throw new Error("refresh pages: " + refreshCount);
}

fs.writeFileSync(path.join("/tmp", "stackpodium-redirects.txt"), redirectDirs.concat(redirectFiles).join("\n") + "\n");
console.log("pages: " + pages.length);
console.log("redirects: " + (redirectDirs.length + redirectFiles.length));
console.log("output: " + out);
