# El Mahdi Kechbal – Portfolio (PFE 2027)

Bilingual (French and English) portfolio. The pages, diagrams and motion are a small hand-written app with no libraries (`public/js`, `public/css`); **Next.js 16** serves it, pre-rendering every URL at build time with its own title, description, canonical link, hreflang alternates and Open Graph tags.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000  (redirects to /en)
npm run build      # production build: 24 pre-rendered pages (12 pages × 2 languages)
npm start          # serve the production build
```

Node 20.9 or newer is required (Node 22 recommended).

## Structure

```
app/
  [lang]/[[...slug]]/route.ts   # every page: /en, /fr/about, /en/projects/<slug>… (pre-rendered HTML documents)
  layout.tsx  not-found.tsx     # the 404 page only
  sitemap.ts  robots.ts  icon.svg
lib/
  pages.ts                      # the list of pages, their header photo and their title and description
  document.ts                   # the HTML document of a page: head (SEO, Open Graph), app shell, no-script fallback
  site.ts  i18n.ts              # site URL, hreflang helpers, languages
public/
  js/data.js                    # ALL text and data (FR and EN): profile, projects, skills, education, interface strings
  js/app.js                     # pages, router (clean URLs), language switch, page transitions, reveals, cursor
  js/viz.js                     # live diagrams: beam steering, ONCF investigation, LTE maps, oscilloscope, MIMO, IoT flow, fibre, skills map
  js/field.js                   # WebGL field on the home page
  css/site.css                  # the whole design
  fonts/                        # self-hosted Archivo, Newsreader, IBM Plex Mono (SIL OFL)
  images/                       # header photographs (bg/), report figures, covers, logos, portrait
  cv/                           # CV PDFs (EN and FR)
  og.png                        # social sharing image (LinkedIn, etc.)
```

## Common edits

- **Any text** (FR and EN): `public/js/data.js` for content, the `U` strings at the top of `public/js/app.js` for interface labels.
- **Page titles and descriptions** for search engines: taken from `data.js`; the home page's are in `lib/pages.ts`.
- **Replace a CV**: overwrite the PDFs in `public/cv/` with the same names (or change the paths in `profile.cv` in `data.js`).
- **Add a page**: add it to `PAGES` in `lib/pages.ts` and to the router in `public/js/app.js` (`ROUTES`, `URLS`, and `PROJ` for a project).
- CSS and JS files are linked with a content hash (`?v=`), so a new deployment is never served from an old cache.

## URLs

`/` redirects to `/en`. Pages: `/{en|fr}`, `/about`, `/experience`, `/projects`, `/projects/<slug>`, `/skills`, `/education`, `/contact`.
`/{lang}/projects/gsm-r-oncf` (the ONCF internship) redirects permanently to `/{lang}/experience`.
Inside the site, links are real URLs; the app switches pages without reloading and keeps the browser history. The language switch keeps the current page.

## Deploy on Vercel

The repository is deployed as is (framework: Next.js, no settings needed).
Optional: set `NEXT_PUBLIC_SITE_URL` (e.g. `https://elmahdi-kechbal.com`) once a custom domain is attached. Without it, the Vercel production URL is used for canonical links, sitemap and Open Graph.

## Contact form

The form needs no server: it prepares the email in the visitor's email application (`mailto:`) or copies it.

## Content rules followed

- Facts come from the CV (roles, dates) and from each report (project details); nothing is invented.
- Simulation studies are labelled as such; group work states the personal role.
- ONCF: only aggregate figures already present in the CV are shown; no cell, beacon, position identifiers or tool screenshots.
- Skills have no percentages; each says whether it was practised, studied or is being learned.
- Certifications are listed only as "in progress / in preparation" until completed.

## Design: "the transmission chain"

The site reads like a signal: Tx (who I am) → channels CH-01…06 (one medium per project) → Rx (contact).
Each page opens on one of the night photographs under a grid of squares ("carreaux") that light up under the pointer, then continues on warm paper with a fine grid. Copper carries identity and action, teal the signal traces; interactive sheets use a dark plum ground (the LTE-A comparison stays light).
Archivo (expanded for display), Newsreader for the editorial voice, IBM Plex Mono for measured values.
Motion respects `prefers-reduced-motion`.

## Photographic backgrounds

Originals are kept in `assets/backgrounds/`; the site serves WebP versions from `public/images/bg/` (16:9 desktop and a mobile crop per photo, switched with `<picture>`).
Page headers: Home = tower, About = summit, Experience = viaduct, Projects = coverage, Skills = RF, Education = theory, Contact = lounge; one per project (city, weather, transmission, mimo, fibre). The Degrees section of Education uses `steps`, shown faintly behind the paper.
