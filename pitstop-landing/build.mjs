// Writes Pitstop's landing page to dist/pitstop, one plain HTML file per
// language, so Google and link previews get the real content without running
// JavaScript. Runs after `parcel build`; Vercel serves these files before
// falling back to the React app, which keeps /pitstop/privacy and /support.

import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { languages } from "./copy.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, "..", "dist");
const site = "https://nicocalvo.com";
const appStore = "https://apps.apple.com/app/id6844060204";

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const style = readFileSync(join(here, "style.css"), "utf8");
const script = readFileSync(join(here, "odometer.js"), "utf8");

const car = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 11l1.5-4.5h11L19 11m-1.5 5a1.5 1.5 0 0 1-1.5-1.5 1.5 1.5 0 0 1 1.5-1.5 1.5 1.5 0 0 1 1.5 1.5 1.5 1.5 0 0 1-1.5 1.5m-11 0A1.5 1.5 0 0 1 5 14.5 1.5 1.5 0 0 1 6.5 13 1.5 1.5 0 0 1 8 14.5 1.5 1.5 0 0 1 6.5 16M18.92 6c-.2-.58-.76-1-1.42-1h-11c-.66 0-1.22.42-1.42 1L3 12v8a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h12v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-8z"/></svg>`;

const phone = (lang, shot, alt, eager = false) =>
  `<div class="phone"><img src="/pitstop/assets/${lang}/${shot}.webp" width="720" height="1565" alt="${escape(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}></div>`;

const drum = `<span class="drum"><span>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => `<i>${n}</i>`).join("")}</span></span>`;

const list = (items) => `<ul>${items.map((i) => `<li>${escape(i)}</li>`).join("")}</ul>`;

function page(lang, c) {
  const number = new Intl.NumberFormat(c.locale, { useGrouping: "always" });
  const legal = `lang=${lang === "es" ? "es" : "en"}`;
  const alternates = Object.entries(languages)
    .map(([l, o]) => `<link rel="alternate" hreflang="${l}" href="${site}${o.path}">`)
    .join("\n");
  const app = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Pitstop",
    operatingSystem: "iOS",
    applicationCategory: "UtilitiesApplication",
    description: c.description,
    url: site + c.path,
    installUrl: appStore,
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  };
  // The English page is also the entry: send each person to their language,
  // unless they chose English themselves.
  const redirect =
    lang === "en"
      ? `<script>(function(){if(/[?&]lang=en/.test(location.search))return;var l=(navigator.language||"").slice(0,2).toLowerCase();if(${JSON.stringify(Object.keys(languages).filter((l) => l !== "en"))}.indexOf(l)>-1)location.replace("/pitstop/"+l+location.search)})()</script>\n`
      : "";

  return `<!doctype html>
<html lang="${c.locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${redirect}<title>${escape(c.title)}</title>
<meta name="description" content="${escape(c.description)}">
<link rel="canonical" href="${site}${c.path}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${site}/pitstop">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pitstop">
<meta property="og:title" content="${escape(c.title)}">
<meta property="og:description" content="${escape(c.description)}">
<meta property="og:url" content="${site}${c.path}">
<meta property="og:image" content="${site}/pitstop/assets/${lang}/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="apple-itunes-app" content="app-id=6844060204">
<meta name="theme-color" content="#ECEDE8">
<link rel="icon" href="/pitstop/assets/icon.png">
<link rel="apple-touch-icon" href="/pitstop/assets/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@500;600;700&display=swap">
<script type="application/ld+json">${JSON.stringify(app)}</script>
<style>
${style}</style>
</head>
<body>
<header class="top">
  <a class="brand" href="${c.path}${lang === "en" ? "?lang=en" : ""}"><img src="/pitstop/assets/icon.png" width="40" height="40" alt="">Pitstop</a>
  <label class="language"><span>${escape(c.language)}</span><select>${Object.entries(languages)
    .map(([l, o]) => `<option value="${o.path}${l === "en" ? "?lang=en" : ""}" lang="${l}"${l === lang ? " selected" : ""}>${o.name}</option>`)
    .join("")}</select></label>
</header>

<main>
<section class="hero">
  <div>
    <h1>${escape(c.headline)}</h1>
    <p class="lead">${escape(c.intro)}</p>
    <a class="button" href="${appStore}">${escape(c.cta)}</a>
    <p class="note">${escape(c.ctaNote)}</p>
  </div>
  ${phone(lang, "02-vehicle", c.heroAlt, true)}
</section>

<section class="trip" data-stops="${c.stops.map((s) => s.at).join(",")}">
  <div class="counter" aria-hidden="true"><div class="odometer">${drum.repeat(6)}<span class="unit">${c.unit}</span></div></div>
  <div class="road" aria-hidden="true"><div class="car">${car}</div></div>
  <ol>
${c.stops
  .map(
    (s) => `    <li>
      <div class="words">
        <p class="at">${number.format(s.at)}&nbsp;${c.unit}</p>
        <h2>${escape(s.title)}</h2>
        <p>${escape(s.text)}</p>
      </div>
      ${phone(lang, s.shot, s.alt)}
    </li>`,
  )
  .join("\n")}
  </ol>
</section>

<section class="plans">
  <div>
    <h2>${escape(c.freeTitle)}</h2>
    ${list(c.free)}
  </div>
  <div>
    <h2>${escape(c.proTitle)}</h2>
    ${list(c.pro)}
  </div>
</section>

<section class="end">
  <div>
    <h2>${escape(c.privacyTitle)}</h2>
    <p>${escape(c.privacyText)}</p>
    <a class="button" href="${appStore}">${escape(c.cta)}</a>
  </div>
</section>
</main>

<footer>
  <a href="/pitstop/support?${legal}">${escape(c.support)}</a>
  <a href="/pitstop/privacy?${legal}">${escape(c.privacy)}</a>
  <span>${escape(c.by)} <a href="/">Nico Calvo</a></span>
</footer>
<script>
${script}</script>
</body>
</html>
`;
}

for (const [lang, c] of Object.entries(languages)) {
  const folder = join(dist, c.path);
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "index.html"), page(lang, c));
}
cpSync(join(here, "assets"), join(dist, "pitstop", "assets"), { recursive: true });
console.log(`Pitstop landing: ${Object.keys(languages).length} languages`);
