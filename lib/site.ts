import type { Lang } from "./i18n";

/** Absolute site URL used for canonical links, sitemap and Open Graph. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

/** Canonical + hreflang alternates for a route (path without language prefix). */
export function alternates(lang: Lang, path = "") {
  return {
    canonical: `${siteUrl}/${lang}${path}`,
    languages: {
      en: `${siteUrl}/en${path}`,
      fr: `${siteUrl}/fr${path}`,
      "x-default": `${siteUrl}/en${path}`,
    },
  };
}
