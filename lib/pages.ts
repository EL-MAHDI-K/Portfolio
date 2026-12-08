import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Lang } from "./i18n";

/**
 * The site itself is the static app in public/ (css/site.css, js/data.js, js/viz.js, js/app.js, js/field.js).
 * This module only describes its pages, so that each URL is served as a pre-rendered HTML document
 * with its own title, description, canonical link, hreflang alternates and Open Graph tags.
 * All text comes from public/js/data.js, the same file the app reads.
 */

type L = { en: string; fr: string };
type Data = {
  profile: { name: string; email: string; linkedin: string; role: L; roleNote: L; location: L; cv: Record<Lang, { file: string; label: string }> };
  projects: { slug: string; title: L; short?: L; summary: L }[];
  ui: Record<string, Record<string, unknown>>;
};

let cache: Data | null = null;
export function data(): Data {
  if (!cache) {
    const raw = readFileSync(join(process.cwd(), "public", "js", "data.js"), "utf8").trim();
    cache = JSON.parse(raw.replace(/^window\.DATA\s*=\s*/, "").replace(/;\s*$/, "")) as Data;
  }
  return cache;
}

export type Page = {
  /** path after the language prefix: "", "/about", "/projects/<slug>" */
  path: string;
  /** header photograph, preloaded (images/bg/<bg>.webp and -m.webp) */
  bg: string;
  /** ui section whose title and lead describe the page, or a project slug */
  ui?: string;
  project?: string;
};

export const PAGES: Page[] = [
  { path: "", bg: "tower" },
  { path: "/about", bg: "summit", ui: "about" },
  { path: "/experience", bg: "viaduct", ui: "experience" },
  { path: "/projects", bg: "coverage", ui: "projects" },
  { path: "/skills", bg: "rf", ui: "skills" },
  { path: "/education", bg: "theory", ui: "education" },
  { path: "/contact", bg: "lounge", ui: "contact" },
  { path: "/projects/lte-advanced-tangier", bg: "city", project: "lte-advanced-tangier" },
  { path: "/projects/connected-weather-station", bg: "weather", project: "connected-weather-station" },
  { path: "/projects/matlab-simulink-transmission", bg: "transmission", project: "matlab-simulink-transmission" },
  { path: "/projects/massive-mimo-4g-5g", bg: "mimo", project: "massive-mimo-4g-5g" },
  { path: "/projects/optical-transmission-course", bg: "fibre", project: "optical-transmission-course" },
];

export function pageFor(path: string): Page | undefined {
  return PAGES.find((p) => p.path === path);
}

const HOME = {
  title: {
    en: "El Mahdi Kechbal · Telecommunications Engineer, PFE internship 2027",
    fr: "El Mahdi Kechbal · Ingénieur télécoms, stage PFE 2027",
  },
  description: {
    en: "El Mahdi Kechbal, telecommunications engineering student (Master IST, Ibn Tofail University). Mobile networks, RF/RAN, LTE and 5G NR, optical networks. Seeking a 5–6 month PFE internship from February 2027 in France or Morocco.",
    fr: "El Mahdi Kechbal, étudiant ingénieur en télécommunications (Master IST, Université Ibn Tofail). Réseaux mobiles, RF/RAN, LTE et 5G NR, réseaux optiques. Recherche un stage PFE de 5 à 6 mois dès février 2027, en France ou au Maroc.",
  },
};

/** Title (page part only for inner pages) and description of a page. */
export function meta(page: Page, lang: Lang): { title: string; heading: string; description: string } {
  const d = data();
  if (page.project) {
    const p = d.projects.find((x) => x.slug === page.project)!;
    return { title: `${p.title[lang]} · El Mahdi Kechbal`, heading: p.title[lang], description: (p.short ?? p.summary)[lang] };
  }
  if (page.ui) {
    const u = d.ui[page.ui] as { title: L; lead: L };
    const label = (d.ui.nav as Record<string, L>)[page.ui] ?? u.title;
    return { title: `${label[lang]} · El Mahdi Kechbal`, heading: u.title[lang], description: u.lead[lang] };
  }
  return { title: HOME.title[lang], heading: d.profile.name, description: HOME.description[lang] };
}
