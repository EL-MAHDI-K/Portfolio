import Link from "next/link";
import { href, t, type Lang } from "@/lib/i18n";
import { ui } from "@/content/dictionary";
import { profile } from "@/content/profile";
import Photo from "@/components/Photo";

/** The receiver end of the chain. */
export default function SiteFooter({ lang }: { lang: Lang }) {
  const cv = profile.cv[lang];
  return (
    <footer className="dusk relative overflow-hidden">
      <Photo name="arch" grade="grade-arch" fade="none" className="inset-0" imgClassName="h-full w-full object-cover object-[78%_45%] md:object-[70%_50%]" />
      <div className="wrap relative pb-14 pt-28 lg:pt-40">
        <p className="stage">Rx</p>
        <p className="mt-5 max-w-4xl font-serif text-[clamp(32px,4.8vw,60px)] font-medium leading-[1.04] tracking-[-0.02em] [text-wrap:balance]">
          {t({ en: "Signal received? Let's talk about your 2027 internship.", fr: "Signal reçu ? Parlons de votre stage 2027." }, lang)}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-signal mono !font-medium">{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-line text-white">LinkedIn ↗</a>
          <a href={cv.file} target="_blank" rel="noopener" className="btn btn-line text-white">{t(ui.cta.cv, lang)}</a>
        </div>
        <div className="mt-[clamp(90px,14vw,200px)] grid gap-8 border-t border-white/15 pt-8 text-[14.5px] text-white/70 md:grid-cols-[1fr_auto]">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {(["about", "experience", "projects", "skills", "education", "contact"] as const).map((k) => (
                <li key={k}>
                  <Link className="u hover:text-white" href={href(lang, `/${k}`)}>{t(ui.nav[k], lang)}</Link>
                </li>
              ))}
              {profile.github && (
                <li><a className="u hover:text-white" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              )}
            </ul>
          </nav>
          <p className="anno">© {new Date().getFullYear()} El Mahdi Kechbal · {t(profile.location, lang)} · 34.04°N 6.80°W</p>
        </div>
      </div>
    </footer>
  );
}
