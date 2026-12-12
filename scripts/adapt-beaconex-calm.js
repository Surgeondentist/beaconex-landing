const fs = require("fs");
const src = "c:/Users/jhona/OneDrive/Documentos/JUST DO IT/beaconex-landing/public/nightward.html";
const dest = "c:/Users/jhona/OneDrive/Documentos/JUST DO IT/beaconex-landing/public/beaconex-calm.html";
let h = fs.readFileSync(src, "utf8");

h = h.replace('<html lang="en">', '<html lang="es">');
h = h.replace(
  "<title>NIGHTWARD — Calm Defence for Busy Teams</title>",
  "<title>Beaconex — Tecnología a medida para tu empresa</title>"
);

// Brand accents toward Beaconex blues
const colorMap = [
  ["#a9a5f3", "#3385ff"],
  ["#9898ea", "#5b8fff"],
  ["#100c20", "#0e1426"],
  ["#141123", "#08080d"],
  ["#8c87ec", "#5b8fff"],
  ["#6b66d4", "#0066ff"],
  ["#5b56c2", "#0052cc"],
  ["#c4c1fb", "#8eb6ff"],
  ["#9e99f0", "#3385ff"],
  ["#8a85e6", "#2a6fe0"],
  ["rgba(196,193,255,.5)", "rgba(51,133,255,.45)"],
];
for (const [a, b] of colorMap) h = h.split(a).join(b);

// Wider logo tab for BEACONEX
h = h.replace(
  "width:calc(250 * var(--u));height:calc(90 * var(--u));border-bottom-right-radius:calc(40 * var(--u))}",
  "width:calc(290 * var(--u));height:calc(90 * var(--u));border-bottom-right-radius:calc(40 * var(--u))}"
);
h = h.replace(".f1{left:calc(281 * var(--u));", ".f1{left:calc(321 * var(--u));");
h = h.replace(
  ".nav-pill{position:absolute;left:calc(302 * var(--u));width:calc(712 * var(--u));",
  ".nav-pill{position:absolute;left:calc(342 * var(--u));width:calc(672 * var(--u));"
);

h = h.split(">NIGHTWARD</span>").join(">BEACONEX</span>");

h = h.replace(
  `<nav class="nav-pill" aria-label="Main">
      <a href="#services">Services</a>
      <a href="#top">Pricing</a>
      <a href="#partners">About</a>
      <a href="#contact">Contact us</a>
    </nav>`,
  `<nav class="nav-pill" aria-label="Principal">
      <a href="#servicios">Servicios</a>
      <a href="#integraciones">Integraciones</a>
      <a href="#servicios">Soluciones</a>
      <a href="#contacto">Contacto</a>
    </nav>`
);

h = h.replace(
  'aria-label="Calm Defence for Busy Teams."',
  'aria-label="Tecnología a medida para tu empresa."'
);
h = h.replace('<span class="line1">Calm Defence</span>', '<span class="line1">Tecnología a medida</span>');
h = h.replace("<span>for Busy Teams.</span>", "<span>para tu empresa.</span>");
h = h.replace(">Contact Us<span class=\"rule-short\"", ">Pedir evaluación<span class=\"rule-short\"");
h = h.replace(
  "Nightward helps modern teams stay ahead of threats with intelligent monitoring, rapid response and security built for what's next.",
  "En Beaconex impulsamos la transformación digital de empresas que quieren operar con más claridad: presencia digital, automatizaciones y acompañamiento tecnológico a medida."
);

h = h.replace('<span class="pill pill-lang">English <svg', '<span class="pill pill-lang">Español <svg');
h = h.split("Let's Connect").join("Evaluación");

h = h.replace('aria-label="Crazy mode"', 'aria-label="Modo demo"');
h = h.replace('<span class="crazy-label">Crazy mode</span>', '<span class="crazy-label">Modo demo</span>');
h = h.replace('id="crazy-on" aria-pressed="true">On</button>', 'id="crazy-on" aria-pressed="true">Sí</button>');
h = h.replace('id="crazy-off" aria-pressed="false">Off</button>', 'id="crazy-off" aria-pressed="false">No</button>');

h = h.replace('id="partners"', 'id="integraciones"');
h = h.replace("<h2>Our Partners</h2>", "<h2>Integraciones</h2>");
h = h.replace(
  "We work with industry-leading technology partners to build stronger, safer and more resilient organisations. Together, we make security simpler, smarter and more effective.",
  "Trabajamos con las herramientas que tu equipo ya usa — Shopify, Google, n8n, Zapier, AWS y más — para conectar datos, automatizar procesos y reducir fricción operativa."
);

h = h.replace(
  '<a class="panel-link" id="contact" href="#contact">',
  '<a class="panel-link" id="contacto" href="https://wa.me/573217872833?text=Hola%20Beaconex%2C%20quiero%20solicitar%20la%20evaluaci%C3%B3n%20tecnol%C3%B3gica%20gratuita." target="_blank" rel="noopener noreferrer">'
);
h = h.replace(
  'rel="noopener noreferrer"><span class="circle-arrow circle-arrow--lg" aria-hidden="true"><svg class="arrow-svg" viewBox="0 0 24 24" fill="none" stroke="#08080d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>Contact Us</a>',
  'rel="noopener noreferrer"><span class="circle-arrow circle-arrow--lg" aria-hidden="true"><svg class="arrow-svg" viewBox="0 0 24 24" fill="none" stroke="#08080d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>Hablar por WhatsApp</a>'
);

h = h.replace('id="services"', 'id="servicios"');
h = h.replace("<h2>How can Nightward help?</h2>", "<h2>¿Cómo te ayuda Beaconex?</h2>");
h = h.replace(
  "From 24/7 monitoring to proactive testing, we give you the visibility and control to stay ahead of threats, meet compliance and build long-term resilience.",
  "Desde tu primera presencia en línea hasta acompañamiento tecnológico continuo: digitalizamos procesos, integramos sistemas y construimos soluciones que tu equipo puede sostener."
);
h = h.replace(
  'href="#services"><span class="circle-arrow circle-arrow--lg" aria-hidden="true"><svg class="arrow-svg" viewBox="0 0 24 24" fill="none" stroke="#08080d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>Services</a>',
  'href="#servicios"><span class="circle-arrow circle-arrow--lg" aria-hidden="true"><svg class="arrow-svg" viewBox="0 0 24 24" fill="none" stroke="#08080d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>Ver servicios</a>'
);

const textMap = [
  ["Always-on watch", "Presencia digital"],
  ["Compliance<br>on autopilot", "Transformación<br>operativa"],
  ["Steady pen testing", "Aliado tecnológico"],
  [
    "We detect and respond to threats before they become incidents.",
    "Sitios y landings a medida, Shopify y presencia online lista para convertir.",
  ],
  [
    "Audit-ready controls and evidence, kept current without the busywork.",
    "Procesos, CRM, automatizaciones e integraciones que sí se usan en el día a día.",
  ],
  [
    "Regular, realistic attack tests that find the gaps before anyone else does.",
    "Estrategia, arquitectura y acompañamiento continuo sin armar un equipo interno completo.",
  ],
  ["Learn more", "Ver más"],
  ['href="#services"', 'href="#servicios"'],
  ['href="#partners"', 'href="#integraciones"'],
  ['href="#contact"', 'href="#contacto"'],
  [">zenith</span>", ">shopify</span>"],
  [">vexora</span>", ">google</span>"],
  [">solstice</span>", ">n8n</span>"],
  [">cortrex</span>", ">zapier</span>"],
  [">omnic</span>", ">aws</span>"],
];
for (const [a, b] of textMap) h = h.split(a).join(b);

// Remaining Contact Us in hero/mobile that point to contacto
h = h.split(">Contact Us</a>").join(">Evaluación</a>");
h = h.split(">Contact Us<span").join(">Pedir evaluación<span");

fs.writeFileSync(dest, h);
console.log("OK", dest, fs.statSync(dest).size);
