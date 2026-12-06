/**
 * Minimal, dependency-free i18n.
 * Every piece of bilingual content is an `L` object: { en, fr }.
 * English is the default language; French is a complete translation.
 */
export const locales = ["en", "fr"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "en";

export type L = { en: string; fr: string };

export function isLang(value: string): value is Lang {
  return (locales as readonly string[]).includes(value);
}

/** Pick the string for the current language. */
export function t(text: L, lang: Lang): string {
  return text[lang];
}

/** Build a localised path, e.g. href("fr", "/projects") -> "/fr/projects". */
export function href(lang: Lang, path = ""): string {
  const clean = path === "/" ? "" : path;
  return `/${lang}${clean}`;
}

/** Swap the language segment of a pathname, keeping the rest of the route. */
export function switchLangPath(pathname: string, to: Lang): string {
  const parts = pathname.split("/");
  if (parts.length > 1 && isLang(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/") || `/${to}`;
}

/** Localise a short figure written in English notation ("2,767", "0.036%") for French readers. */
export function num(value: string, lang: Lang): string {
  if (lang === "en") return value;
  return value
    .replace(/(\d),(\d{3})/g, "$1 $2")
    .replace(/(\d)\.(\d)/g, "$1,$2")
    .replace(/(\d)%/g, "$1 %");
}
