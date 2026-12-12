const fs = require("fs");
const p =
  "c:/Users/jhona/OneDrive/Documentos/JUST DO IT/beaconex-landing/public/beaconex-calm.html";
let h = fs.readFileSync(p, "utf8");
h = h.split("#services").join("#servicios");
h = h.split("getElementById('services')").join("getElementById('servicios')");
h = h.split('getElementById("services")').join('getElementById("servicios")');
h = h.split("getElementById('partners')").join("getElementById('integraciones')");
h = h.split('getElementById("partners")').join('getElementById("integraciones")');

// Slightly smaller headline for Spanish length
h = h.replace(
  ".headline h1{margin:0;font-size:calc(76 * var(--u));",
  ".headline h1{margin:0;font-size:calc(64 * var(--u));"
);
h = h.replace(
  "line-height:calc(88 * var(--u));letter-spacing:-.05em;color:#08080d}",
  "line-height:calc(74 * var(--u));letter-spacing:-.04em;color:#08080d}"
);

fs.writeFileSync(p, h);
const leftovers = [
  "NIGHTWARD",
  "Nightward",
  "Calm Defence",
  "Contact Us",
  "English",
  "Learn more",
  "Our Partners",
  "How can",
];
for (const s of leftovers) {
  if (h.includes(s)) console.log("LEFT", s);
}
console.log("done", fs.statSync(p).size);
