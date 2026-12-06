import Link from "next/link";
import type { Metadata } from "next";
import { href, t, type L, type Lang } from "@/lib/i18n";
import { alternates } from "@/lib/site";
import { ui } from "@/content/dictionary";
import { kindLabel, projects, toolLabel } from "@/content/projects";
import Intro from "@/components/Intro";
import Image from "next/image";
import ProjectGlyph from "@/components/glyphs";

const L = (en: string, fr: string): L => ({ en, fr });

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(ui.projects.title, lang), description: t(ui.projects.lead, lang), alternates: alternates(lang, "/projects") };
}

/** Width of each channel on the band plan: the featured three get the wide carriers. */
const bw = [22, 22, 18, 13, 13, 12];

export default async function Projects({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <Intro photo="coverage" stage={`Channel · ${t(ui.projects.title, lang)}`} title={t(L("Six channels, six media.", "Six canaux, six supports."), lang)} lead={t(ui.projects.lead, lang)}>
        {/* Band plan: one carrier per project */}
        <nav aria-label={t(L("Band plan of projects", "Plan de bande des projets"), lang)} className="mt-12">
          <div className="flex h-24 items-end gap-[3px] border-b border-cyan/50">
            {projects.map((p, i) => (
              <a key={p.slug} href={`#${p.slug}`} style={{ width: `${bw[i]}%`, height: `${100 - i * 9}%` }}
                className={`group relative flex items-start justify-start p-2 transition-colors ${i < 3 ? "bg-cyan/85 text-night hover:bg-cyan" : "bg-white/15 text-white hover:bg-white/30"}`}>
                <span className="mono text-[11px] font-medium">CH-0{i + 1}</span>
              </a>
            ))}
          </div>
          <div className="mt-2 flex justify-between anno"><span>{t(L("internship", "stage"), lang)}</span><span>{t(L("academic work", "travaux académiques"), lang)}</span><span>{t(L("bachelor", "licence"), lang)}</span></div>
        </nav>
      </Intro>

      <section className="wrap py-20 lg:py-28">
        <ol className="space-y-6">
          {projects.map((p, i) => (
            <li key={p.slug} id={p.slug} className="scroll-mt-28">
              <Link href={href(lang, `/projects/${p.slug}`)} className="group sheet grid overflow-hidden transition-shadow hover:shadow-[10px_10px_0_#1f4bff] md:grid-cols-[18rem_minmax(0,1fr)]">
                <div className="night flex flex-col justify-between p-6">
                  <span className="mono text-[13px] text-cyan">CH-0{i + 1}</span>
                  {p.cover ? (
                    <Image
                      src={p.cover}
                      alt={t(L(`Cover page of the report: ${p.title.en}`, `Page de garde du rapport : ${p.title.fr}`), lang)}
                      width={600}
                      height={848}
                      sizes="(min-width: 768px) 200px, 60vw"
                      className="mx-auto my-6 h-auto w-full max-w-[200px] -rotate-2 shadow-[8px_8px_0_rgb(34_211_230_/_.35)] ring-1 ring-white/20 transition-transform duration-300 group-hover:rotate-0"
                    />
                  ) : (
                    <ProjectGlyph visual={p.visual} className="my-6 h-auto w-full max-w-[240px]" />
                  )}
                  <span className="anno">{t(p.period, lang)}</span>
                </div>
                <div className="p-6 sm:p-8">
                  <span className="chip">{t(kindLabel[p.kind], lang)}</span>
                  <h2 className="mt-4 text-[clamp(24px,3vw,38px)] group-hover:text-electric">{t(p.title, lang)}</h2>
                  <p className="mt-4 max-w-3xl text-[17px] text-ink/80">{t(p.short, lang)}</p>
                  <p className="mt-4 max-w-3xl text-[14.5px] text-grey">{t(p.nature, lang)}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tools.slice(0, 6).map((x) => <li key={x} className="chip !bg-paper">{toolLabel(x, lang)}</li>)}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 font-bold text-electric">{t(ui.cta.readCase, lang)} <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span></span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
