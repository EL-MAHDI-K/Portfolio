# El Mahdi Kechbal – Portfolio (PFE 2027)

Bilingual (English default, French) portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS 4**. Every page is pre-rendered at build time, so it is fast, cheap to host and indexable.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000  (redirects to /en)
npm run build      # production build
npm start          # serve the production build
```

Node 20.9 or newer is required (Node 22 recommended).

## Structure

```
app/
  [lang]/                 # /en and /fr
    page.tsx              # Home
    about/  experience/  projects/  projects/[slug]/  skills/  education/  contact/
    layout.tsx            # fonts, metadata, header and footer
  sitemap.ts  robots.ts  icon.svg
components/               # header, footer, art.tsx (redrawn figures, fibre, MIMO, scopes), glyphs, LTE comparator, contact form
content/                  # ALL text and data lives here
  profile.ts              # name, contacts, availability, CV files
  projects.ts             # the six case studies
  skills.ts  education.ts
  dictionary.ts           # interface strings (EN/FR)
lib/                      # i18n helpers, site URL and SEO helpers
public/
  cv/                     # CV PDFs (EN and FR)
  images/                 # figures extracted from the reports, portrait
  og.png                  # social sharing image
```

## Common edits

- **Contact details**: `content/profile.ts`. Set `github` to show a GitHub link. The phone number is deliberately left out of this public repository.
- **Replace a CV**: overwrite the PDFs in `public/cv/` with the same names (or change the paths in `profile.ts`).
- **Add a project**: add an object to `projects` in `content/projects.ts` (both `en` and `fr` texts), put its images in `public/images/<slug>/`. The page, navigation, sitemap and metadata are generated automatically.
- **Publish a report**: copy the PDF to `public/reports/` and set `report: { published: true, file: "/reports/<name>.pdf" }` on the project. Reports are **not** published by default.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com: *Add New → Project → Import* the repository. The framework is detected; no settings are needed.
3. Optional: set `NEXT_PUBLIC_SITE_URL` (e.g. `https://elmahdi-kechbal.com`) in *Settings → Environment Variables* once a custom domain is attached. Without it, the Vercel production URL is used for canonical links, sitemap and Open Graph.
4. Custom domain: *Settings → Domains → Add*, then follow Vercel's DNS instructions at your registrar.

Other hosts: `STATIC_EXPORT=1 npm run build` writes a plain static site to `out/` (add a redirect from `/` to `/en` on the host).

## Contact form

The form needs no server: it prepares the email in the visitor's email application (`mailto:`). To receive messages directly instead, replace `onSubmit` in `components/ContactForm.tsx` with a POST to a form service (Formspree, Web3Forms…) or a Next.js route handler with an email API.

## Content rules followed

- Facts come from the CV (roles, dates) and from each report (project details); nothing is invented.
- Simulation studies are labelled as such; group work states the personal role.
- ONCF: only aggregate figures already present in the CV are shown; no cell, beacon, position identifiers or tool screenshots.
- Skills have no percentages; each says whether it was practised, studied or is being learned.
- Certifications are listed only as "in progress / in preparation" until completed.

## Design: "the transmission chain"

The site reads like a signal: Tx (who I am) → channels CH-01…06 (one medium per project) → Rx (contact).
Archivo Expanded for display type, Archivo for text, IBM Plex Mono for measured values. Navy/night structure, electric blue for actions, cyan reserved for signal traces, orange (`hot`) for anomalies.
All ONCF figures are redrawn as SVG from aggregated values in `content/oncf.ts`; no identifiers, positions, dates of events or tool screenshots are published.

## Photographic backgrounds

Five commissioned photos are used as section backgrounds only (never as project figures):
hero = tower and satellite, CH-01 ONCF = railway, CH-02 LTE = city tower, CH-03 optics = fibre, footer = architecture.
Originals are kept in `assets/backgrounds/`; the site serves WebP versions from `public/images/bg/` (16:9 desktop and a 4:5 mobile crop per photo, switched with `<picture>`).
`components/Photo.tsx` renders them; each photo has its own grade (`.grade-*` in `app/globals.css`), with a vertical grade on phones.
Accent colours `amber` and `amber-2` are sampled from the photos' sunset light.

Page headers (Intro `photo` prop): About = summit tower, Projects = coverage terrain, Experience = viaduct train (the only train among page headers), Skills = RF components, Education = waves and prism, Contact = lounge terrace. Originals 06–11 in `assets/backgrounds/`.
