// Writes the landing page of the "days since" app to dist/diasdesde. Runs after
// `parcel build`; Vercel serves it before falling back to the React app, which
// keeps /diasdesde/support and /privacy (src/pages/diasdesde.js).
// The name is provisional: it only has to change here and in that file.

import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { art } from "./art.mjs";
import { cards, picture } from "./days.mjs";

const name = "Ya Toca";
const appStore = null; // The App Store address, once the app is published.

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "dist", "diasdesde");
const url = "https://nicocalvo.com/diasdesde";
const read = (f) => readFileSync(join(here, f), "utf8");
const plain = (f) => read(f).replace(/^export /gm, "");

const title = `${name}: cuánto hace y cuánto falta, en tu iPhone`;
const description = "Las sábanas, el dentista, las pastillas, el DNI. Cuánto hace de la última vez, cuánto falta para la próxima y un aviso a tiempo.";

const bands = [
  { card: "sheets", back: "#b9c6ff", fore: "#24174a", name: "Sábanas", verb: "Ya las cambié",
    title: "Los dibujos se gastan", text: "Cada uno envejece con los días, así sabes cómo vas de un vistazo. Cuando lo haces, lo marcas y queda como nuevo." },
  { card: "cat", back: "#ffab2e", fore: "#2e1a05", name: "Filtro de agua de los gatos", verb: "Ya lo cambié",
    title: "Te avisa a tiempo", text: "El día justo, a la hora que elijas. Lo marcas desde la notificación, sin abrir la app. Si se te pasa, te lo recuerda unos días después." },
  { card: "pills", back: "#c81f3c", fore: "#ffffff", name: "Pastillas", verb: "Compré otra caja",
    title: "Cuenta las pastillas", text: "Te recuerda la de hoy, lleva la cuenta de las que quedan y te avisa para comprar más. ¿Un antibiótico cada 8 horas? También te avisa de cada toma." },
  { card: "tooth", back: "#5cc9c4", fore: "#042f31", name: "Dentista", verb: "Ya fui",
    title: "Lo de una vez al año", text: "Dentista, análisis, vacunas. Te recuerda pedir la cita y, el día antes, que la tienes. Cada cuánto ir lo pones tú, según te diga tu médico." },
  { card: "dni", back: "#1b687c", fore: "#ffffff", name: "DNI", verb: "Ya lo renové",
    title: "Y lo de cada diez años", text: "DNI, pasaporte, carnet de conducir. Solo apuntas cuándo vence y te avisa con meses de margen, para pedir cita sin prisas." },
];

const band = (b) => {
  const c = cards[b.card](0.85);
  return `<section class="band" data-card="${b.card}" style="--back:${b.back};--fore:${b.fore}"><div class="in">
  <div><h2>${b.title}</h2><p>${b.text}</p></div>
  <div class="card">
    <div class="art">${picture(art, b.card, c.wear)}</div>
    <p class="name">${b.name}</p>
    <p class="count"><span class="before">${c.before}</span><span class="number">${c.number}</span><span class="unit">${c.unit}</span></p>
    <p class="status">${c.status}</p>
    <button type="button" aria-label="${b.name}: ${b.verb}">${b.verb}</button>
  </div>
</div></section>`;
};

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${url}/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#fec303">
<link rel="icon" href="/diasdesde/icon.png">
<link rel="apple-touch-icon" href="/diasdesde/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&display=swap">
<style>
${read("style.css")}</style>
</head>
<body>
<header class="hero">
  <div class="in"><a class="brand" href="/diasdesde">${name}</a></div>
  <div class="in words">
    <h1>¿Hace cuánto que no cambias las sábanas?</h1>
    <p class="lead">${name} lleva la cuenta por ti: cuánto hace de la última vez y cuánto falta para la próxima.</p>
    <p class="soon">${appStore ? `<a href="${appStore}">Descargar en la App Store</a>` : "Pronto en la App Store para iPhone"}</p>
  </div>
  <img class="peek" src="/diasdesde/cat.webp" width="1024" height="640" alt="Un gato negro que te mira con cara de llevar tiempo esperando" fetchpriority="high">
</header>
<main>
<p class="hint">Baja despacio, que pasan los días</p>
${bands.map(band).join("\n")}
<section class="in plans">
  <div><h2>Gratis</h2><p><strong>Hasta 3 tarjetas</strong>, con todos los dibujos, los avisos y los widgets.</p></div>
  <div><h2>Sin límite</h2><p><strong>Todas las tarjetas que quieras</strong>, por 19,99 € al año o 39,99 € una sola vez.</p></div>
</section>
<section class="own"><div class="in">
  <h2>Lo que apuntas es tuyo</h2>
  <p>Sin registro, sin anuncios y sin rastreo. Se guarda en tu iPhone, con una copia en tu iCloud. Las tarjetas de salud, como las pastillas o el dentista, no se copian a iCloud.</p>
</div></section>
</main>
<footer class="in">
  <a href="/diasdesde/support">Soporte</a>
  <a href="/diasdesde/privacy">Privacidad</a>
  <span>Hecha por <a href="/">Nico Calvo</a></span>
</footer>
<script type="module">
${plain("art.mjs")}
${plain("days.mjs")}
${read("page.js")}</script>
</body>
</html>
`;

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "index.html"), html);
cpSync(join(here, "assets"), out, { recursive: true });
console.log("Días desde landing");
