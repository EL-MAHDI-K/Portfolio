import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Lang } from "./i18n";
import { alternates, siteUrl } from "./site";
import { data, meta, type Page } from "./pages";

/** Builds the HTML document of one page: per-page head, the app shell, a no-script fallback and the app scripts. */

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Content hash of a file in public/, so that a new version is never served from an old cache. */
const versions = new Map<string, string>();
function asset(path: string): string {
  if (!versions.has(path)) {
    const hash = createHash("sha256").update(readFileSync(join(process.cwd(), "public", path))).digest("hex").slice(0, 10);
    versions.set(path, hash);
  }
  return `${path}?v=${versions.get(path)}`;
}

const SHELL = {
  skip: { en: "Skip to content", fr: "Aller au contenu" },
  home: { en: "El Mahdi Kechbal, home", fr: "El Mahdi Kechbal, accueil" },
  nav: { en: "Main navigation", fr: "Navigation principale" },
  language: { en: "Language", fr: "Langue" },
  close: { en: "Close", fr: "Fermer" },
  prev: { en: "Previous", fr: "Précédente" },
  next: { en: "Next", fr: "Suivante" },
  noscript: {
    en: "This site uses JavaScript for its pages and diagrams. The main links are below.",
    fr: "Ce site utilise JavaScript pour ses pages et ses schémas. Les liens principaux sont ci-dessous.",
  },
};

const NAV: [string, string][] = [
  ["", "home"],
  ["/about", "about"],
  ["/experience", "experience"],
  ["/projects", "projects"],
  ["/skills", "skills"],
  ["/education", "education"],
  ["/contact", "contact"],
];

export function renderDocument(lang: Lang, page: Page): string {
  const d = data();
  const m = meta(page, lang);
  const alt = alternates(lang, page.path);
  const other: Lang = lang === "fr" ? "en" : "fr";
  const navUi = d.ui.nav as Record<string, { en: string; fr: string }>;
  const navLabel = (k: string) => (k === "home" ? (lang === "fr" ? "Accueil" : "Home") : navUi[k]?.[lang] ?? k);
  const cv = d.profile.cv[lang].file;
  const ogAlt = "El Mahdi Kechbal – Telecommunications Systems Engineer";

  const jsonLd =
    page.path === ""
      ? `<script type="application/ld+json">${JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: d.profile.name,
          jobTitle: d.profile.role[lang],
          url: `${siteUrl}/${lang}`,
          email: `mailto:${d.profile.email}`,
          sameAs: [d.profile.linkedin],
          alumniOf: ["Université Ibn Tofail", "Université Mohammed V de Rabat"],
          knowsAbout: ["LTE", "5G NR", "GSM-R", "RF", "Radio network planning", "Optical networks"],
        }).replace(/</g, "\\u003c")}</script>`
      : "";

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.description)}">
<meta name="author" content="${esc(d.profile.name)}">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#16120e">
<link rel="canonical" href="${alt.canonical}">
<link rel="alternate" hreflang="en" href="${alt.languages.en}">
<link rel="alternate" hreflang="fr" href="${alt.languages.fr}">
<link rel="alternate" hreflang="x-default" href="${alt.languages["x-default"]}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="El Mahdi Kechbal">
<meta property="og:title" content="${esc(m.title)}">
<meta property="og:description" content="${esc(m.description)}">
<meta property="og:url" content="${alt.canonical}">
<meta property="og:locale" content="${lang === "fr" ? "fr_FR" : "en_US"}">
<meta property="og:locale:alternate" content="${lang === "fr" ? "en_US" : "fr_FR"}">
<meta property="og:image" content="${siteUrl}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(m.title)}">
<meta name="twitter:description" content="${esc(m.description)}">
<meta name="twitter:image" content="${siteUrl}/og.png">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/archivo-normal-400_800-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/newsreader-normal-400_600-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset("/fonts/fonts.css")}">
<link rel="stylesheet" href="${asset("/css/site.css")}">
<link rel="preload" as="image" href="/images/bg/${page.bg}.webp" media="(min-width:761px)">
<link rel="preload" as="image" href="/images/bg/${page.bg}-m.webp" media="(max-width:760px)">
<script>(function(){var d=document.documentElement;var r=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r)d.classList.add('mo');})();</script>
${jsonLd}
</head>
<body>
<a class="skip" href="#pt" id="skip">${SHELL.skip[lang]}</a>

<div class="intro" id="intro" aria-hidden="true">
  <div class="half top"></div><div class="half bot"></div>
  <svg viewBox="0 0 1000 120" preserveAspectRatio="none">
    <path class="carrier" d="M0 60 H1000"/>
    <path class="mod" id="introMod" d="M0 60 H1000"/>
  </svg>
  <div class="tag">Tx · EL MAHDI KECHBAL · PFE 2027</div>
</div>

<header class="hd" id="hd">
  <div class="wrap">
    <a class="brand" href="/${lang}" aria-label="${SHELL.home[lang]}">
      <span class="bars" aria-hidden="true"><i style="height:6px"></i><i style="height:10px"></i><i style="height:14px"></i><i style="height:18px"></i></span>
      <span><em>EL MAHDI</em> KECHBAL.</span>
    </a>
    <nav class="nav" id="nav" aria-label="${SHELL.nav[lang]}"></nav>
    <div class="lang" role="group" aria-label="${SHELL.language[lang]}">
      <button type="button" data-lang="fr" aria-pressed="${lang === "fr"}">FR</button><button type="button" data-lang="en" aria-pressed="${lang === "en"}">EN</button>
    </div>
    <a class="btn btn-cu mag hcv" id="hdcv" target="_blank" rel="noopener" href="${cv}">CV <span class="bi" aria-hidden="true">↓</span></a>
    <button class="mbtn" id="mbtn" type="button" aria-expanded="false" aria-controls="mnav"><span></span><b class="vh">Menu</b></button>
  </div>
</header>
<div class="mnav" id="mnav" role="dialog" aria-modal="true" aria-label="Menu">
  <button class="mclose" id="mclose" type="button" aria-label="${SHELL.close[lang]}">×</button>
  <div id="mlinks" style="display:grid;gap:4px"></div>
  <div class="mfoot">
    <div class="lang" role="group" aria-label="${SHELL.language[lang]}"><button type="button" data-lang="fr" aria-pressed="${lang === "fr"}">FR</button><button type="button" data-lang="en" aria-pressed="${lang === "en"}">EN</button></div>
    <a class="btn btn-cu" id="mcv" target="_blank" rel="noopener" href="${cv}">CV <span class="bi" aria-hidden="true">↓</span></a>
  </div>
</div>

<main id="main"><div id="app"></div>
<noscript><div style="max-width:760px;margin:0 auto;padding:120px 24px 80px">
  <h1 style="font-family:var(--fs);font-size:44px;line-height:1.1;font-weight:450">${esc(m.heading)}</h1>
  <p style="margin-top:16px">${esc(m.description)}</p>
  <p style="margin-top:16px;color:var(--mu)">${SHELL.noscript[lang]}</p>
  <ul style="margin-top:16px;display:grid;gap:6px">${NAV.map(([p, k]) => `<li><a href="/${lang}${p}">${esc(navLabel(k))}</a></li>`).join("")}<li><a href="/${other}${page.path}">${other === "fr" ? "Version française" : "English version"}</a></li></ul>
  <p style="margin-top:16px"><a href="mailto:${esc(d.profile.email)}">${esc(d.profile.email)}</a> · <a href="${esc(d.profile.linkedin)}">LinkedIn</a> · <a href="${cv}">CV (PDF)</a></p>
</div></noscript>
</main>
<div id="fieldHold" hidden><canvas id="field" aria-hidden="true"></canvas></div>
<div class="wipe" id="wipe" aria-hidden="true"><div><svg viewBox="0 0 34 12"><path d="M1 6c3-6 6-6 8 0s5 6 8 0 5-6 8 0 5 6 8 0" fill="none" stroke="currentColor" stroke-width="1.4"/></svg><b></b></div></div>

<div class="peek" id="peek" aria-hidden="true"></div>
<div class="cur" id="cur" aria-hidden="true"><span></span></div>
<dialog class="lb" id="lb" aria-label="Figure">
  <button class="x" type="button" id="lbx" aria-label="${SHELL.close[lang]}">×</button>
  <figure><img id="lbimg" alt=""><figcaption><span id="lbcap"></span><span class="lbnav"><button type="button" id="lbp" aria-label="${SHELL.prev[lang]}">←</button><span id="lbc"></span><button type="button" id="lbn" aria-label="${SHELL.next[lang]}">→</button></span></figcaption></figure>
</dialog>

<script src="${asset("/js/data.js")}"></script>
<script src="${asset("/js/viz.js")}"></script>
<script src="${asset("/js/app.js")}"></script>
<script src="${asset("/js/field.js")}"></script>
</body>
</html>
`;
}
