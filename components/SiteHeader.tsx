"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { href, switchLangPath, t, type Lang } from "@/lib/i18n";
import { ui } from "@/content/dictionary";

const items = [
  { path: "/about", key: "about" },
  { path: "/experience", key: "experience" },
  { path: "/projects", key: "projects" },
  { path: "/skills", key: "skills" },
  { path: "/education", key: "education" },
  { path: "/contact", key: "contact" },
] as const;

/** Four signal bars that fill as the reader scrolls: the page is "received" bar by bar. */
function SignalBars() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? h.scrollTop / max : 1);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  const lit = Math.max(1, Math.ceil(p * 4));
  return (
    <span aria-hidden="true" className="flex h-4 items-end gap-[3px]">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className={`w-[4px] transition-colors duration-300 ${i < lit ? "bg-cyan" : "bg-white/20"}`} style={{ height: `${(i + 1) * 25}%` }} />
      ))}
    </span>
  );
}

export default function SiteHeader({ lang }: { lang: Lang }) {
  const pathname = usePathname() || `/${lang}`;
  const [open, setOpen] = useState(false);
  const other: Lang = lang === "en" ? "fr" : "en";

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (p: string) => pathname === href(lang, p) || pathname.startsWith(href(lang, p) + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night text-white">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-white focus:px-3 focus:py-2 focus:text-ink">
        {t(ui.nav.skip, lang)}
      </a>
      <div className="wrap flex h-[64px] items-center gap-5">
        <Link href={href(lang)} className="group flex items-center gap-3" aria-label="El Mahdi Kechbal – home">
          <SignalBars />
          <span className="font-display text-[15px] font-extrabold uppercase tracking-[0.02em] [font-stretch:125%]">
            Kechbal<span className="text-cyan">.</span>
          </span>
        </Link>

        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center">
            {items.map((it) => (
              <li key={it.path}>
                <Link
                  href={href(lang, it.path)}
                  aria-current={isActive(it.path) ? "page" : undefined}
                  className={`relative px-3 py-2 text-[14.5px] transition-colors hover:text-cyan ${isActive(it.path) ? "text-cyan" : "text-white/80"}`}
                >
                  {t(ui.nav[it.key], lang)}
                  {isActive(it.path) && <span aria-hidden="true" className="absolute inset-x-3 -bottom-[13px] h-[2px] bg-cyan" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href={switchLangPath(pathname, other)}
          hrefLang={other}
          lang={other}
          aria-label={t(ui.nav.langLabel, lang)}
          className="mono ml-auto flex h-9 items-center border border-white/25 px-2.5 text-[12.5px] hover:border-cyan lg:ml-3"
        >
          <span className={lang === "en" ? "text-cyan" : "text-white/45"}>EN</span>
          <span className="mx-1.5 text-white/25">|</span>
          <span className={lang === "fr" ? "text-cyan" : "text-white/45"}>FR</span>
        </Link>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{t(open ? ui.nav.close : ui.nav.menu, lang)}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            {open ? (
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.8" />
            ) : (
              <path d="M2 9 Q 5.5 4 9 9 T 16 9 T 22 9 M2 16h20" stroke="currentColor" strokeWidth="1.8" fill="none" />
            )}
          </svg>
        </button>
      </div>

      <nav id="mobile-nav" aria-label="Main" hidden={!open} className="night border-t border-white/10 lg:hidden">
        <ul className="wrap py-4">
          {items.map((it) => (
            <li key={it.path}>
              <Link
                href={href(lang, it.path)}
                aria-current={isActive(it.path) ? "page" : undefined}
                className={`flex min-h-14 items-center justify-between border-b border-white/10 font-display text-[22px] font-extrabold [font-stretch:125%] ${isActive(it.path) ? "text-cyan" : "text-white"}`}
              >
                {t(ui.nav[it.key], lang)}
                <span aria-hidden="true" className="text-cyan">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
