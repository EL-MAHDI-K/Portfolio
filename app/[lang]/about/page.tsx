import Link from "next/link";
import type { Metadata } from "next";
import { href, t, type L, type Lang } from "@/lib/i18n";
import { alternates } from "@/lib/site";
import { ui } from "@/content/dictionary";
import { profile } from "@/content/profile";
import { TxPortrait } from "@/components/art";
import Intro, { Channel } from "@/components/Intro";

const L = (en: string, fr: string): L => ({ en, fr });

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(ui.about.title, lang), description: t(ui.about.lead, lang), alternates: alternates(lang, "/about") };
}

/** The path drawn as a signal route: each stop is a node on the line. */
const path = [
  { y: "2022", k: L("Baccalaureate, Physical Sciences (BIOF)", "Baccalauréat Sciences Physiques (BIOF)"), d: L("With honours (Assez Bien).", "Mention Assez Bien.") },
  { y: "2022–25", k: L("Bachelor's SMP · Computer Science, Electronics, Automation", "Licence SMP · Informatique, Électronique, Automatique"), d: L("Mohammed V University, Rabat. Final project: connected weather station, graded Très Bien.", "Université Mohammed V, Rabat. PFE : station météo connectée, mention Très Bien.") },
  { y: "2025–26", k: L("Master IST · M1", "Master IST · M1"), d: L("Ibn Tofail University, Kénitra. Passed with honours (mention Bien) at the first session, every module validated.", "Université Ibn Tofail, Kénitra. Validé avec mention Bien en session normale, tous les modules validés.") },
  { y: "2026", k: L("Internship · ONCF", "Stage · ONCF"), d: L("GSM-R radio optimisation on the Kénitra–Tangier high-speed line.", "Optimisation radio GSM-R sur la LGV Kénitra–Tanger.") },
  { y: "2026–27", k: L("Master IST · M2", "Master IST · M2"), d: L("Mobile networks, channel coding, RF circuits, ML for telecom. Preparing CCNA ITN and HCIA-5G.", "Réseaux mobiles, codage canal, circuits RF, ML pour les télécoms. Prépare CCNA ITN et HCIA-5G.") },
  { y: "02 · 2027", k: L("PFE internship · 5–6 months", "Stage PFE · 5 à 6 mois"), d: L("Open: France or Morocco. This is where you come in.", "Ouvert : France ou Maroc. C'est là que vous intervenez."), next: true },
];

export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const a = ui.about;
  return (
    <>
      <Intro photo="summit" stage={`Tx · ${t(a.title, lang)}`} title={t(L("Telecom, from the photon to the train.", "Les télécoms, du photon au train."), lang)} lead={t(a.lead, lang)} />

      <section className="wrap grid gap-14 py-20 lg:grid-cols-[minmax(0,1fr)_22rem] lg:py-28">
        <div>
          <Channel n="01" label={t(L("In my words", "En quelques mots"), lang)} />
          <div className="prose-block mt-8 max-w-[68ch] text-[18.5px] leading-[1.75]">
            {a.body.map((p, i) => (
              <p key={i} className={i === 0 ? "text-[21px] font-medium leading-[1.6]" : ""}>{t(p, lang)}</p>
            ))}
          </div>
        </div>
        <aside className="lg:pt-16">
          <div className="night p-10"><TxPortrait src={profile.portrait} alt={t(L("Portrait of El Mahdi Kechbal", "Portrait d'El Mahdi Kechbal"), lang)} /></div>
          <p className="anno mt-3">{t(profile.roleNote, lang)}</p>
        </aside>
      </section>

      <section className="navy py-20 lg:py-28">
        <div className="wrap">
          <Channel n="02" label={t(a.interestsTitle, lang)} dark />
          <ol className="mt-10 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {a.interests.map((x, i) => (
              <li key={i} className="bg-navy p-6">
                <span className="mono text-[12.5px] text-cyan">f{i + 1}</span>
                <p className="mt-6 font-serif text-[23px] font-medium leading-snug">{t(x, lang)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <Channel n="03" label={t(a.pathTitle, lang)} />
        <ol className="relative mt-12 border-l-2 border-dashed border-electric/40 pl-8 sm:pl-12">
          {path.map((s, i) => (
            <li key={i} className="relative pb-10 last:pb-0">
              <span aria-hidden="true" className={`absolute -left-[41px] top-1 h-4 w-4 rounded-full sm:-left-[57px] ${s.next ? "bg-hot ring-8 ring-hot/20" : "border-2 border-electric bg-paper"}`} />
              <span className={`mono text-[13px] ${s.next ? "text-hot" : "text-electric"}`}>{s.y}</span>
              <h3 className="mt-2 text-[clamp(20px,2.2vw,26px)]">{t(s.k, lang)}</h3>
              <p className="mt-2 max-w-2xl text-[16px] text-grey">{t(s.d, lang)}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link href={href(lang, "/experience")} className="btn btn-blue">{t(ui.nav.experience, lang)} →</Link>
          <Link href={href(lang, "/education")} className="btn btn-line text-navy">{t(ui.nav.education, lang)}</Link>
        </div>
      </section>
    </>
  );
}
