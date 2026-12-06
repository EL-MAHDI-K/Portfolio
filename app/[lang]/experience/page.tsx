import Link from "next/link";
import type { Metadata } from "next";
import { href, num, t, type L, type Lang } from "@/lib/i18n";
import { alternates } from "@/lib/site";
import { ui } from "@/content/dictionary";
import { getProject } from "@/content/projects";
import { context, hoDirections } from "@/content/oncf";
import { AuditGauges, CorridorChart, Ddl2Split, DiagnosisChain, EventTimeline } from "@/components/art";
import Intro, { Channel } from "@/components/Intro";
import Logo from "@/components/Logo";

const L = (en: string, fr: string): L => ({ en, fr });

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(ui.experience.title, lang), description: t(ui.experience.lead, lang), alternates: alternates(lang, "/experience") };
}

function Act({ n, title, children, lang }: { n: number; title: L; children: React.ReactNode; lang: Lang }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <span className="font-display text-[64px] font-extrabold leading-none text-electric/15 [font-stretch:125%]">0{n}</span>
        <h3 className="mt-2 text-[22px] uppercase">{t(title, lang)}</h3>
      </div>
      <div className="space-y-6">{children}</div>
    </div>
  );
}

export default async function Experience({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const e = ui.experience;
  const p = getProject("gsm-r-oncf")!;
  return (
    <>
      <Intro photo="viaduct" stage={`CH-01 · ${t(e.title, lang)}`} title={t(e.role, lang)} lead={t(e.lead, lang)}>
        <dl className="mt-10 grid max-w-4xl gap-px bg-white/10 sm:grid-cols-3">
          {[
            [L("Company", "Entreprise"), L("ONCF · Network Optimisation Department, Rabat", "ONCF · Service Optimisation Réseaux, Rabat")],
            [L("Period", "Période"), p.period],
            [L("Type", "Type"), L("Year-end engineering internship (PFA)", "Stage de fin d'année (PFA)")],
          ].map(([k, v], i) => (
            <div key={i} className="bg-night p-5">
              <dt className="anno">{t(k, lang)}</dt>
              {i === 0 && <dd className="mt-3"><Logo name="oncf" h={36} /></dd>}
              <dd className="mt-2 font-semibold">{t(v, lang)}</dd>
            </div>
          ))}
        </dl>
      </Intro>

      <section className="wrap py-20 lg:py-28">
        <Channel n="01" label={t(L("The investigation in four acts", "L'enquête en quatre actes"), lang)} />
        <div className="mt-14 space-y-24">
          <Act n={1} title={L("The report", "Le signalement")} lang={lang}>
            {p.background.map((b, i) => <p key={i} className="max-w-3xl text-[18px] leading-relaxed">{t(b, lang)}</p>)}
            <p className="max-w-3xl text-[16px] text-grey">
              {t(L(
                `Network-wide, ETCS transactions failed ${num(context.etcsFail.toFixed(2), lang)}% of the time, against ${num(context.voiceFail.toFixed(0), lang)}% for ordinary voice calls (MOC). A low average, but an average can hide one local black spot: that was the question to settle.`,
                `À l'échelle du réseau, les transactions ETCS échouaient dans ${num(context.etcsFail.toFixed(2), lang)} % des cas, contre ${num(context.voiceFail.toFixed(0), lang)} % pour les appels vocaux ordinaires (MOC). Une moyenne basse, mais une moyenne peut masquer un point noir local : c'était la question à trancher.`,
              ), lang)}
            </p>
          </Act>

          <Act n={2} title={L("The audit", "L'audit")} lang={lang}>
            <p className="max-w-3xl text-[18px] leading-relaxed">{t(p.implementation[0], lang)}</p>
            <AuditGauges lang={lang} />
            <div className="grid gap-px bg-line sm:grid-cols-3">
              {hoDirections.map((d, i) => (
                <div key={i} className="bg-white p-5">
                  <span className="font-display text-[34px] font-extrabold leading-none [font-stretch:125%]">{num(d.n.toLocaleString("en-US"), lang)}</span>
                  <p className="mt-2 text-[14.5px]">{t(d.k, lang)}</p>
                  <p className={`mono mt-1 text-[12.5px] ${d.fail ? "text-hot" : "text-grey"}`}>{d.fail} {t(L(d.fail === 1 ? "failure" : "failures", d.fail === 1 ? "échec" : "échec"), lang)}</p>
                </div>
              ))}
            </div>
            <p className="max-w-3xl border-l-4 border-cyan bg-white px-5 py-4 text-[15.5px]">{t(context.driveTest, lang)}</p>
          </Act>

          <Act n={3} title={L("The turn", "Le basculement")} lang={lang}>
            <p className="max-w-3xl text-[18px] leading-relaxed">{t(p.implementation[2], lang)}</p>
            <Ddl2Split lang={lang} />
            <EventTimeline lang={lang} />
          </Act>

          <Act n={4} title={L("The real culprit", "Le vrai coupable")} lang={lang}>
            <p className="max-w-3xl text-[18px] leading-relaxed">{t(p.implementation[3], lang)}</p>
            <CorridorChart lang={lang} />
            <DiagnosisChain lang={lang} />
          </Act>
        </div>
      </section>

      <section className="navy py-20">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <Channel n="02" label={t(ui.caseStudy.results, lang)} dark />
            <ul className="mt-8 space-y-4">
              {p.results.map((r, i) => (
                <li key={i} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-3 text-[16.5px] text-white/85">
                  <span className="mono text-cyan">{i + 1}</span><span>{t(r, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Channel n="03" label={t(L("Also on site", "Aussi sur le terrain"), lang)} dark />
            <p className="mt-8 text-[16.5px] text-white/85">{t(p.implementation[4], lang)}</p>
            <div className="mt-8 border border-white/15 p-5">
              <p className="mono text-[12.5px] text-hot">{t(L("Confidentiality", "Confidentialité"), lang)}</p>
              <p className="mt-2 text-[14.5px] text-white/70">
                {t(L(
                  "All figures on this page are redrawn from aggregated values of the internship report. Cell and beacon identifiers, kilometre positions, trainset numbers, event dates and screenshots of operator tools are deliberately left out. The report itself is not published.",
                  "Toutes les figures de cette page sont redessinées à partir des valeurs agrégées du rapport de stage. Identifiants de cellules et de balises, positions kilométriques, numéros de rames, dates d'événements et captures des outils de l'opérateur sont volontairement omis. Le rapport n'est pas publié.",
                ), lang)}
              </p>
            </div>
            <Link href={href(lang, "/projects/gsm-r-oncf")} className="btn btn-signal mt-8">{t(ui.cta.readCase, lang)} →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
