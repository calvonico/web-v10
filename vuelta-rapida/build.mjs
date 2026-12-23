// Writes the Vuelta Rápida racing game to dist/vuelta-rapida (English) and its /es.
// Runs after `parcel build`; Vercel serves these files before the React app.

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import en from "./en.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, "..", "dist", "vuelta-rapida");
const site = "https://nicocalvo.com";
const es = readFileSync(join(here, "page.html"), "utf8");

const english = en.reduce((page, [from, to]) => {
  if (!page.includes(from)) throw new Error(`Vuelta Rápida: text not found in page.html: ${from.slice(0, 80)}`);
  return page.replaceAll(from, () => to);
}, es);

const pages = [
  { path: "/vuelta-rapida", html: english, image: "share-en.jpg", title: "Vuelta Rápida, a retro racing game", description: "Pick a team, look after your tyres and win a season of 3 Grands Prix. A top-down racing game to play in your browser." },
  { path: "/vuelta-rapida/es", html: es, image: "share-es.jpg", title: "Vuelta Rápida, carreras retro", description: "Elige escudería, cuida los neumáticos y gana una temporada de 3 Grandes Premios. Un juego de carreras visto desde arriba, en tu navegador." },
];

for (const p of pages) {
  // The English page is also the entry: send Spanish speakers to theirs,
  // unless they chose English themselves.
  const redirect = p.path === "/vuelta-rapida"
    ? `<script>if(!/[?&]lang=en/.test(location.search)&&/^es/i.test(navigator.language||""))location.replace("/vuelta-rapida/es")</script>\n`
    : "";
  const head = `${redirect}<meta name="description" content="${p.description}">
<link rel="canonical" href="${site}${p.path}">
<link rel="alternate" hreflang="en" href="${site}/vuelta-rapida">
<link rel="alternate" hreflang="es" href="${site}/vuelta-rapida/es">
<link rel="alternate" hreflang="x-default" href="${site}/vuelta-rapida">
<meta property="og:type" content="website">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.description}">
<meta property="og:url" content="${site}${p.path}">
<meta property="og:image" content="${site}/vuelta-rapida/${p.image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#e3262f">
<link rel="icon" href="/vuelta-rapida/favicon.ico">`;
  const folder = join(dist, p.path.replace("/vuelta-rapida", ""));
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "index.html"), p.html.replace("<!--head-->", () => head));
}
for (const file of ["share-en.jpg", "share-es.jpg", "favicon.ico"]) copyFileSync(join(here, file), join(dist, file));
console.log("Vuelta Rápida: 2 languages");
