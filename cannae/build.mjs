// Writes the Battle of Cannae to dist/cannae (English) and dist/cannae/es.
// Runs after `parcel build`; Vercel serves these files before the React app.

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import en from "./en.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, "..", "dist", "cannae");
const site = "https://nicocalvo.com";
const es = readFileSync(join(here, "page.html"), "utf8");

const english = en.reduce((page, [from, to]) => {
  if (!page.includes(from)) throw new Error(`Cannae: text not found in page.html: ${from.slice(0, 80)}`);
  return page.replaceAll(from, () => to);
}, es);

const pages = [
  { path: "/cannae", html: english, image: "share-en.jpg", title: "The Battle of Cannae", description: "Watch Hannibal surround a larger Roman army, step by step, and decide what you would have done in his place." },
  { path: "/cannae/es", html: es, image: "share-es.jpg", title: "Batalla de Cannas", description: "Mira cómo Aníbal rodeó a un ejército romano más grande, paso a paso, y decide qué habrías hecho en su lugar." },
];

for (const p of pages) {
  // The English page is also the entry: send Spanish speakers to theirs,
  // unless they chose English themselves.
  const redirect = p.path === "/cannae"
    ? `<script>if(!/[?&]lang=en/.test(location.search)&&/^es/i.test(navigator.language||""))location.replace("/cannae/es")</script>\n`
    : "";
  const head = `${redirect}<meta name="description" content="${p.description}">
<link rel="canonical" href="${site}${p.path}">
<link rel="alternate" hreflang="en" href="${site}/cannae">
<link rel="alternate" hreflang="es" href="${site}/cannae/es">
<link rel="alternate" hreflang="x-default" href="${site}/cannae">
<meta property="og:type" content="website">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.description}">
<meta property="og:url" content="${site}${p.path}">
<meta property="og:image" content="${site}/cannae/${p.image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#251a12">
<link rel="icon" href="/cannae/favicon.ico">`;
  const folder = join(dist, p.path.replace("/cannae", ""));
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "index.html"), p.html.replace("<!--head-->", () => head));
}
for (const file of ["share-en.jpg", "share-es.jpg", "favicon.ico", "swords-1.mp3", "swords-2.mp3", "shouts.mp3", "drum.mp3"]) copyFileSync(join(here, file), join(dist, file));
console.log("Battle of Cannae: 2 languages");
