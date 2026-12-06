import type { Metadata } from "next";
import { t, type L, type Lang } from "@/lib/i18n";
import { alternates } from "@/lib/site";
import { ui } from "@/content/dictionary";
import { levelLabel, skillGroups, type SkillLevel } from "@/content/skills";
import Intro from "@/components/Intro";

const L = (en: string, fr: string): L => ({ en, fr });

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(ui.skills.title, lang), description: t(ui.skills.lead, lang), alternates: alternates(lang, "/skills") };
}

/** Three signal states instead of percentages: locked carrier, known carrier, carrier being acquired. */
function Level({ level }: { level: SkillLevel }) {
  const bars = level === "practice" ? 3 : level === "academic" ? 2 : 1;
  return (
    <span aria-hidden="true" className="flex items-end gap-[3px]">
      {[0, 1, 2].map((k) => (
        <span key={k} className={`w-[5px] ${k < bars ? (level === "learning" ? "bg-[#eab308]" : level === "practice" ? "bg-electric" : "bg-[#16a34a]") : "bg-line"}`} style={{ height: 6 + k * 5 }} />
      ))}
    </span>
  );
}

export default async function Skills({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <Intro photo="rf" stage={`Spectrum · ${t(ui.skills.title, lang)}`} title={t(L("What I can tune into.", "Ce que je sais capter."), lang)} lead={t(ui.skills.lead, lang)}>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {(["practice", "academic", "learning"] as const).map((lv) => (
            <li key={lv} className="flex items-center gap-3 rounded-sm bg-white px-3 py-2 text-ink">
              <Level level={lv} />
              <span className="text-[14.5px] font-semibold">{t(levelLabel[lv], lang)}</span>
            </li>
          ))}
        </ul>
      </Intro>

      <section className="wrap grid gap-6 py-20 md:grid-cols-2 lg:py-28">
        {skillGroups.map((g, i) => (
          <div key={g.id} className="sheet">
            <div className="flex items-baseline justify-between gap-4 border-b border-line px-6 py-5">
              <h2 className="text-[clamp(20px,2.2vw,26px)] uppercase">{t(g.title, lang)}</h2>
              <span className="mono text-[12px] text-electric">B{String(i + 1).padStart(2, "0")}</span>
            </div>
            <ul>
              {g.items.map((s, k) => (
                <li key={k} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-line/70 px-6 py-3.5 last:border-0">
                  <span>
                    <span className="block text-[16px] font-medium">{typeof s.name === "string" ? s.name : t(s.name, lang)}</span>
                    {s.where && <span className="anno block">{t(s.where, lang)}</span>}
                  </span>
                  <span className="flex items-center gap-2" title={t(levelLabel[s.level], lang)}>
                    <span className="sr-only">{t(levelLabel[s.level], lang)}</span>
                    <Level level={s.level} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
