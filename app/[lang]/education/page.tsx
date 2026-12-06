import type { Metadata } from "next";
import { t, type L, type Lang } from "@/lib/i18n";
import { alternates } from "@/lib/site";
import { ui } from "@/content/dictionary";
import { certifications, curriculum, degrees, languages } from "@/content/education";
import Intro, { Channel } from "@/components/Intro";
import Logo from "@/components/Logo";
import Photo from "@/components/Photo";

const L = (en: string, fr: string): L => ({ en, fr });

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(ui.education.title, lang), description: t(ui.education.lead, lang), alternates: alternates(lang, "/education") };
}

export default async function Education({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const e = ui.education;
  return (
    <>
      <Intro photo="theory" stage={`Rx · ${t(e.title, lang)}`} title={t(L("The training behind the signal.", "La formation derrière le signal."), lang)} lead={t(e.lead, lang)} />

      {/* Curriculum as a band plan: three semesters, seven carriers each */}
      <section className="wrap py-20 lg:py-28">
        <Channel n="01" label={t(e.curriculum, lang)} />
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-4xl text-[clamp(30px,4vw,52px)]">{t(L("Master IST, semester by semester.", "Master IST, semestre par semestre."), lang)}</h2>
          <div className="flex items-center gap-6">
            <Logo name="ibn-tofail" h={104} />
            <span aria-hidden="true" className="h-20 w-px bg-line" />
            <Logo name="ist" h={104} />
          </div>
        </div>
        <p className="mt-8 max-w-3xl border-l-2 border-amber pl-4 text-[17px] leading-relaxed text-ink/85">
          {t(L("M1 passed with honours (mention Bien) at the first session: every module of S1 and S2 validated, no resit.", "M1 validé avec mention Bien en session normale : tous les modules de S1 et S2 validés, sans rattrapage."), lang)}
        </p>
        <div className="mt-12 space-y-10">
          {curriculum.map((s) => (
            <div key={s.id} className="grid gap-4 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-8">
              <div className="flex items-baseline gap-4 lg:block">
                <span className="font-display text-[56px] font-extrabold leading-none text-electric [font-stretch:125%]">{s.id}</span>
                <div className="lg:mt-3">
                  <span className="anno block">{s.year}</span>
                  {s.status ? (
                    <span className="mono mt-1 block text-[13px] font-medium text-ink"><span aria-hidden="true" className="mr-1.5 text-electric">✓</span>{t(s.status, lang)}</span>
                  ) : (
                    <span className="mono mt-1 block text-[13px] text-hot">{t(e.inProgress, lang)}</span>
                  )}
                </div>
              </div>
              <ol className="grid grid-cols-1 gap-[3px] sm:grid-cols-2 xl:grid-cols-4">
                {s.courses.map((c, k) => (
                  <li key={k} className={`flex min-h-[88px] flex-col justify-between p-4 ${s.status ? "bg-navy text-white" : "border border-dashed border-electric/50 bg-white"}`}>
                    <span className={`mono text-[11.5px] ${s.status ? "text-cyan" : "text-electric"}`}>{s.id}.{k + 1}</span>
                    <span className="mt-2 text-[15px] font-medium leading-snug">{t(c, lang)}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="dusk relative overflow-hidden py-20 lg:py-28">
        <Photo name="degrees" grade="grade-degrees" fade="none" className="inset-0" imgClassName="h-full w-full object-cover object-[70%_50%] md:object-[75%_50%]" />
        <div className="wrap relative">
          <Channel n="02" label={t(e.degrees, lang)} dark />
          <ol className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {degrees.map((d, i) => (
              <li key={i} className="grid gap-3 py-8 md:grid-cols-[11rem_minmax(0,1fr)_auto] md:items-center md:gap-10">
                <span className="mono text-[14px] text-cyan">{d.years}</span>
                <div>
                  <h3 className="text-[clamp(20px,2.4vw,30px)]">{t(d.title, lang)}</h3>
                  <p className="mt-2 text-white/75">{t(d.school, lang)}</p>
                  <p className="anno mt-2">{t(d.note, lang)}</p>
                </div>
                {"logos" in d && d.logos && (
                  <div className="flex flex-wrap items-center gap-6 md:justify-end">
                    {d.logos.map((l) => <Logo key={l} name={l} h={76} white className="drop-shadow-[0_2px_10px_rgb(10_17_25_/_0.9)]" />)}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid gap-14 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <Channel n="03" label={t(e.certs, lang)} />
          <p className="mt-6 text-[16px] text-grey">{t(e.certsNote, lang)}</p>
          <ul className="mt-6 space-y-4">
            {certifications.map((c) => (
              <li key={c.name} className="sheet p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-serif text-[24px] font-medium">{c.name}</span>
                  <span className="mono text-[12.5px] text-electric">{t(c.status, lang)}</span>
                </div>
                <div className="relative mt-3 h-2 overflow-hidden bg-paper-2" aria-hidden="true">
                  <span className="absolute inset-y-0 left-0 w-1/3 animate-[load_2.4s_ease-in-out_infinite] bg-[repeating-linear-gradient(90deg,#1f4bff_0_8px,transparent_8px_12px)]" />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Channel n="04" label={t(e.languages, lang)} />
          <ul className="mt-6 space-y-3">
            {languages.map((l, i) => (
              <li key={i} className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <span className="font-serif text-[26px] font-medium">{t(l.name, lang)}</span>
                <span className="text-right text-[15px] text-grey">{t(l.level, lang)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
