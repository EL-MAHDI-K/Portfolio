import Link from "next/link";
import type { Metadata } from "next";
import { href, num, t, type L, type Lang } from "@/lib/i18n";
import { alternates, siteUrl } from "@/lib/site";
import { ui } from "@/content/dictionary";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { certifications } from "@/content/education";
import { CarrierTrace, CorridorChart, Datasheet, Fibre, TxPortrait } from "@/components/art";
import { Channel } from "@/components/Intro";
import ProjectGlyph from "@/components/glyphs";
import LteCompare from "@/components/LteCompare";
import JsonLd from "@/components/JsonLd";
import Photo from "@/components/Photo";
import Logo from "@/components/Logo";

const L = (en: string, fr: string): L => ({ en, fr });

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: alternates(lang) };
}

function Metric({ value, label, lang, dark = false }: { value: string; label: L; lang: Lang; dark?: boolean }) {
  return (
    <div className={`border-t-2 pt-3 ${dark ? "border-cyan" : "border-electric"}`}>
      <span className={`block font-display text-[clamp(30px,3.6vw,44px)] font-extrabold leading-none [font-stretch:125%] ${dark ? "text-cyan" : "text-electric"}`}>{num(value, lang)}</span>
      <span className={`mt-2 block text-[14px] leading-snug ${dark ? "text-white/70" : "text-grey"}`}>{t(label, lang)}</span>
    </div>
  );
}

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const h = ui.home;
  const cv = profile.cv[lang];
  const byslug = Object.fromEntries(projects.map((p) => [p.slug, p]));
  const oncf = byslug["gsm-r-oncf"], lte = byslug["lte-advanced-tangier"], optics = byslug["optical-transmission-course"];
  const others = projects.filter((p) => !["gsm-r-oncf", "lte-advanced-tangier", "optical-transmission-course"].includes(p.slug));

  const sheet = [
    { p: L("Device", "Composant"), v: L("Telecommunications engineering student, Master IST (M2)", "Étudiant ingénieur télécoms, Master IST (M2)") },
    { p: L("Origin", "Origine"), v: L("Ibn Tofail University, Kénitra · Bachelor's from Mohammed V University, Rabat", "Université Ibn Tofail, Kénitra · Licence de l'Université Mohammed V, Rabat") },
    { p: L("Operating bands", "Bandes de fonctionnement"), v: L("RAN · RF · LTE & 5G NR · optical networks · AI for telecom", "RAN · RF · LTE & 5G NR · réseaux optiques · IA pour les télécoms") },
    { p: L("Field test", "Essai terrain"), v: L("GSM-R optimisation internship, ONCF, Kénitra–Tangier high-speed line (2026)", "Stage d'optimisation GSM-R, ONCF, LGV Kénitra–Tanger (2026)") },
    { p: L("Master M1", "Master M1"), v: L("Passed with honours (mention Bien) · first session · every module validated", "Validé avec mention Bien · session normale · tous les modules validés") },
    { p: L("Firmware updates", "Mises à jour"), v: L("Preparing Cisco CCNA ITN and Huawei HCIA-5G (not yet obtained)", "Prépare Cisco CCNA ITN et Huawei HCIA-5G (pas encore obtenues)") },
    { p: L("Availability", "Disponibilité"), v: profile.availability.short },
    { p: L("Languages", "Langues"), v: L("Arabic · French · English", "Arabe · Français · Anglais") },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: t(profile.role, lang),
          url: `${siteUrl}/${lang}`,
          sameAs: [profile.linkedin, profile.github].filter(Boolean),
          alumniOf: ["Université Ibn Tofail", "Université Mohammed V de Rabat"],
          knowsAbout: ["LTE", "5G NR", "GSM-R", "RF", "Radio network planning", "Optical networks"],
        }}
      />

      {/* ---------------- Tx: the transmitter ---------------- */}
      <section className="dusk relative overflow-hidden">
        <Photo name="tower" grade="grade-tower" priority drift fade="none" className="inset-0" imgClassName="h-full w-full object-cover object-[60%_70%] md:object-[88%_45%]" />
        <CarrierTrace className="pointer-events-none absolute inset-x-0 bottom-[-150px] h-[300px] w-full opacity-30" />
        <div className="wrap relative grid gap-12 pb-20 pt-14 sm:pt-24 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:min-h-[calc(100svh-65px)] lg:items-center lg:pb-28">
          <div>
            <div className="rise flex flex-wrap items-center gap-x-6 gap-y-2">
              <p className="stage">Tx · {t(L("transmitter", "émetteur"), lang)}</p>
              <span className="anno">{t(profile.availability.short, lang)}</span>
            </div>
            <h1 className="display rise mt-8 text-[clamp(46px,7.4vw,112px)] leading-[0.88]">
              <span className="block">El Mahdi</span>
              <span className="block text-amber">Kechbal</span>
            </h1>
            <p className="rise mt-7 font-serif text-[clamp(24px,2.9vw,38px)] italic leading-tight text-white/95">{t(profile.role, lang)}</p>
            <ul className="rise mt-4 flex flex-wrap gap-2" aria-label="Focus">
              {[L("Mobile Networks", "Réseaux mobiles"), L("RF/RAN", "RF/RAN"), L("LTE & 5G NR", "LTE & 5G NR"), L("Optical Networks", "Réseaux optiques")].map((f) => t(f, lang)).map((f) => (
                <li key={f} className="chip">{f}</li>
              ))}
            </ul>
            <div className="rise mt-9 flex flex-wrap gap-3">
              <Link href={href(lang, "/projects")} className="btn btn-signal">{t(ui.cta.explore, lang)} <span aria-hidden="true">→</span></Link>
              <a href={cv.file} download className="btn btn-line text-white">{t(ui.cta.cv, lang)} <span aria-hidden="true">↓</span></a>
            </div>
            <div className="rise mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="u text-white/80 hover:text-white">LinkedIn ↗</a>
              <Link href={href(lang, "/contact")} className="u text-white/80 hover:text-white">{t(ui.nav.contact, lang)}</Link>
              <a href={profile.cv[lang === "en" ? "fr" : "en"].file} download className="u text-white/60 hover:text-white">{t(ui.cta.cvOther, lang)}</a>
            </div>
          </div>
          <div className="rise px-10 sm:px-16 lg:pl-0 lg:pr-24">
            <TxPortrait src={profile.portrait} alt={t(L("Portrait of El Mahdi Kechbal", "Portrait d'El Mahdi Kechbal"), lang)} />
            <p className="anno mt-10 text-center">f₀ = {t(L("Salé, Morocco", "Salé, Maroc"), lang)} · 34.04°N 6.80°W</p>
          </div>
        </div>
      </section>

      {/* ---------------- Datasheet ---------------- */}
      <section className="wrap grid gap-10 py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:py-28">
        <div>
          <Channel n="00" label={t(h.glanceTitle, lang)} />
          <h2 className="mt-6 text-[clamp(32px,4.4vw,56px)]">{t(L("Read the spec before the signal.", "Lire la fiche avant le signal."), lang)}</h2>
          <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-ink/80">{t(h.intro, lang)}</p>
          <Link href={href(lang, "/about")} className="btn btn-line mt-8 text-navy">{t(ui.nav.about, lang)} →</Link>
        </div>
        <Datasheet rows={sheet} lang={lang} />
      </section>

      {/* ---------------- CH-01 · rail radio ---------------- */}
      <section className="dusk relative overflow-hidden">
        <Photo name="rail" grade="grade-rail" className="inset-x-0 top-0 h-[min(108vh,900px)]" imgClassName="h-full w-full object-cover object-[68%_60%] md:object-[72%_55%]" />
        <div className="wrap relative pb-20 pt-24 lg:pb-28 lg:pt-36">
          <Channel n="01" label={t(L("Rail radio · internship", "Radio ferroviaire · stage"), lang)} dark />
          <div className="reveal mt-6 grid max-w-[40rem] gap-8">
            <h2 className="text-[clamp(30px,4vw,54px)]">
              {t(L("Reported at sites 5⁠–⁠6. Found at site 2.", "Signalé aux sites 5⁠–⁠6. Trouvé au site 2."), lang)}
            </h2>
            <div>
              <p className="text-[17.5px] leading-relaxed text-white/75">{t(oncf.summary, lang)}</p>
              <div className="mt-5 flex items-center gap-4">
                <Logo name="oncf" h={28} className="shrink-0" />
                <p className="anno">{t(oncf.context, lang)}</p>
              </div>
            </div>
          </div>
          <div className="mt-[clamp(120px,22vw,300px)] grid grid-cols-2 gap-6 md:grid-cols-4">
            {oncf.metrics.map((m) => <Metric key={m.value} {...m} lang={lang} dark />)}
          </div>
          <div className="mt-12"><CorridorChart lang={lang} /></div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={href(lang, "/projects/gsm-r-oncf")} className="btn btn-signal">{t(ui.cta.readCase, lang)} →</Link>
            <Link href={href(lang, "/experience")} className="btn btn-line text-white">{t(ui.nav.experience, lang)}</Link>
          </div>
        </div>
      </section>

      {/* ---------------- CH-02 · cellular ---------------- */}
      <section className="dusk relative overflow-hidden">
        <Photo name="city" grade="grade-city" fade="both" className="inset-x-0 top-0 h-[min(110vh,920px)]" imgClassName="h-full w-full object-cover object-[62%_65%] md:object-[70%_60%]" />
        <div className="wrap relative pb-20 pt-28 lg:pb-28 lg:pt-40">
        <Channel n="02" label={t(L("Cellular · individual project", "Cellulaire · projet individuel"), lang)} dark />
        <div className="reveal mt-6 grid max-w-[40rem] gap-8">
          <h2 className="text-[clamp(30px,4vw,54px)]">
            {t(L("One LTE-A network. Two opposite cities.", "Un réseau LTE-A. Deux villes opposées."), lang)}
          </h2>
          <div>
            <p className="text-[17.5px] leading-relaxed text-white/75">{t(lte.summary, lang)}</p>
            <p className="anno mt-4">{t(lte.nature, lang)}</p>
          </div>
        </div>
        <div className="mt-[clamp(110px,20vw,260px)] grid grid-cols-2 gap-6 md:grid-cols-4">
          {lte.metrics.map((m) => <Metric key={m.value} {...m} lang={lang} dark />)}
        </div>
        <div className="mt-12"><LteCompare lang={lang} /></div>
        <Link href={href(lang, "/projects/lte-advanced-tangier")} className="btn btn-signal mt-8">{t(ui.cta.readCase, lang)} →</Link>
        </div>
      </section>

      {/* ---------------- CH-03 · glass ---------------- */}
      <section className="dusk relative overflow-hidden">
        <Photo name="fibre" grade="grade-fibre" fade="both" className="inset-0" imgClassName="h-full w-full object-cover object-[78%_40%] md:object-[80%_45%] brightness-[.85]" />
        <div className="wrap relative pb-20 pt-24 lg:pb-28 lg:pt-36">
          <Channel n="03" label={t(L("Optical · teaching material", "Optique · support pédagogique"), lang)} dark />
          <div className="reveal mt-6 grid max-w-[40rem] gap-8">
            <h2 className="text-[clamp(30px,4vw,54px)]">
              {t(L("167 pages, from the photon to the fibre link.", "167 pages, du photon à la liaison fibre."), lang)}
            </h2>
            <p className="text-[17.5px] leading-relaxed text-white/75">{t(optics.summary, lang)}</p>
          </div>
          <div className="mt-[clamp(80px,12vw,170px)]"><Fibre lang={lang} /></div>
          <Link href={href(lang, "/projects/optical-transmission-course")} className="btn btn-signal mt-12">{t(ui.cta.readCase, lang)} →</Link>
        </div>
      </section>

      {/* ---------------- CH-04..06 ---------------- */}
      <section className="wrap py-20 lg:py-28">
        <Channel n="04–06" label={t(h.more, lang)} />
        <ul className="mt-10 border-t-2 border-ink">
          {others.map((p, i) => (
            <li key={p.slug} className="border-b border-line">
              <Link href={href(lang, `/projects/${p.slug}`)} className="group grid items-center gap-5 py-7 sm:grid-cols-[4rem_minmax(0,1fr)_12rem] sm:gap-8">
                <span className="mono text-[13px] text-electric">CH-0{i + 4}</span>
                <span>
                  <span className="block font-serif text-[clamp(24px,2.8vw,34px)] font-medium leading-[1.06] tracking-[-0.015em] group-hover:text-electric">{t(p.title, lang)}</span>
                  <span className="mt-2 block max-w-2xl text-[15.5px] text-grey">{t(p.short, lang)}</span>
                </span>
                <span className="hidden bg-navy p-3 transition-transform group-hover:-translate-y-1 sm:block">
                  <ProjectGlyph visual={p.visual} className="h-auto w-full" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href={href(lang, "/projects")} className="btn btn-blue mt-10">{t(ui.cta.allProjects, lang)} →</Link>
      </section>

      {/* ---------------- Certifications loading ---------------- */}
      <section className="border-y border-line bg-white">
        <div className="wrap grid gap-8 py-14 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-center">
          <div>
            <Channel n="++" label={t(L("Uploading", "Chargement en cours"), lang)} />
            <h2 className="mt-4 text-[clamp(26px,3vw,38px)]">{t(ui.education.certs, lang)}</h2>
            <p className="mt-3 text-[15.5px] text-grey">{t(ui.education.certsNote, lang)}</p>
          </div>
          <ul className="space-y-5">
            {certifications.map((c) => (
              <li key={c.name}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-serif text-[22px] font-medium">{c.name}</span>
                  <span className="mono text-[12.5px] text-electric">{t(c.status, lang)}</span>
                </div>
                <div className="relative mt-2 h-2 overflow-hidden bg-paper-2" aria-hidden="true">
                  <span className="absolute inset-y-0 left-0 w-1/3 animate-[load_2.4s_ease-in-out_infinite] bg-[repeating-linear-gradient(90deg,#1f4bff_0_8px,transparent_8px_12px)]" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
