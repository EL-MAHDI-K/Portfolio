import { isLang, locales } from "@/lib/i18n";
import { PAGES, pageFor } from "@/lib/pages";
import { renderDocument } from "@/lib/document";

/**
 * Every page of the site (/en, /fr/about, /en/projects/<slug>…) is rendered here at build time
 * as a complete HTML document; the app in public/js takes over in the browser.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => PAGES.map((p) => ({ lang, slug: p.path ? p.path.slice(1).split("/") : [] })));
}

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string; slug?: string[] }> }) {
  const { lang, slug } = await params;
  const page = pageFor(slug && slug.length ? `/${slug.join("/")}` : "");
  if (!isLang(lang) || !page) return new Response("Not found", { status: 404 });
  return new Response(renderDocument(lang, page), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
