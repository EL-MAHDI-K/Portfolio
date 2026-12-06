import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { href, locales, num, t, type L, type Lang } from "@/lib/i18n";
import { alternates } from "@/lib/site";
import { ui } from "@/content/dictionary";
import { getProject, kindLabel, projects, toolLabel, type Project } from "@/content/projects";
import {
  AmScopes, AuditGauges, BlockChain, CorridorChart, Ddl2Split, DiagnosisChain, EventTimeline, Fibre, MimoArrays, simulinkBlocks, weatherBlocks,
} from "@/components/art";
import ProjectGlyph from "@/components/glyphs";
import LteCompare from "@/components/LteCompare";
import { Channel } from "@/components/Intro";
import Logo from "@/components/Logo";
import Photo, { type PhotoName } from "@/components/Photo";

const headerPhoto: Partial<Record<Project["visual"], [PhotoName, string]>> = { corridor: ["rail", "grade-rail"], lte: ["city", "grade-city"], optics: ["fibre", "grade-fibre"], mimo: ["mimo", "grade-mimo"], chain: ["transmission", "grade-transmission"], weather: ["weather", "grade-weather"] };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: t(p.title, lang),
    description: t(p.summary, lang),
    alternates: alternates(lang, `/projects/${slug}`),
    openGraph: { title: t(p.title, lang), description: t(p.short, lang), type: "article" },
  };
}

function Bullets({ items, lang }: { items: L[]; lang: Lang }) {
  return (
    <ul className="space-y-3">
      {items.map((x, i) => (
        <li key={i} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2 text-[17px] leading-relaxed">
          <span className="mono pt-[3px] text-[12.5px] text-electric">{String(i + 1).padStart(2, "0")}</span>
          <span>{t(x, lang)}</span>
        </li>
      ))}
    </ul>
  );
}

function Section({ id, n, title, children }: { id: string; n: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line pt-10">
      <span className="mono text-[12.5px] text-electric">§{n}</span>
      <h2 className="mt-2 text-[clamp(24px,2.8vw,34px)]">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

const L = (en: string, fr: string): L => ({ en, fr });

/** The visual centrepiece of each case study, drawn in the medium of the project. */
function Showcase({ p, lang }: { p: Project; lang: Lang }) {
  switch (p.visual) {
    case "corridor":
      return (
        <div className="space-y-8">
          <AuditGauges lang={lang} />
          <Ddl2Split lang={lang} />
          <EventTimeline lang={lang} />
          <CorridorChart lang={lang} />
          <DiagnosisChain lang={lang} />
        </div>
      );
    case "lte":
      return <LteCompare lang={lang} />;
    case "optics":
      return <div className="night p-6 sm:p-10"><Fibre lang={lang} /></div>;
    case "mimo":
      return (
        <div className="night p-6 sm:p-10">
          <MimoArrays lang={lang} />
          <p className="mt-6 text-[14px] text-white/60">{t(L("Antenna counts of the simulated scenarios, drawn to count. The simulated results are in the figures further down.", "Nombre d'antennes des scénarios simulés, dessinés à l'unité. Les résultats simulés sont dans les figures plus bas."), lang)}</p>
        </div>
      );
    case "chain":
      return (
        <div className="night space-y-8 p-6 sm:p-10">
          <BlockChain blocks={simulinkBlocks} lang={lang} />
          <AmScopes lang={lang} />
        </div>
      );
    case "weather":
      return (
        <div className="night p-6 sm:p-10">
          <BlockChain blocks={weatherBlocks} lang={lang} />
          <p className="mt-5 text-[14px] text-white/60">{t(L("Tested in simulation (Proteus), not as a field prototype.", "Testé en simulation (Proteus), pas en prototype de terrain."), lang)}</p>
        </div>
      );
  }
}

export default async function CaseStudy({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const c = ui.caseStudy;
  const i = projects.findIndex((x) => x.slug === slug);
  const prev = projects[(i + projects.length - 1) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const figures = p.visual === "lte" ? p.figures.filter((f) => f.src.includes("study-areas") || f.src.includes("kpi")) : p.figures;

  const toc = [
    ["background", c.background],
    ["objectives", c.objectives],
    ["method", c.methodology],
    ["work", c.implementation],
    ["results", c.results],
    ...(figures.length ? [["figures", c.figures] as const] : []),
    ["lessons", c.lessons],
    ["limits", c.limitations],
  ] as const;

  return (
    <article>
      <header className={`${headerPhoto[p.visual] ? "dusk" : "night"} relative overflow-hidden`}>
        {headerPhoto[p.visual] && (
          <Photo name={headerPhoto[p.visual]![0]} grade={headerPhoto[p.visual]![1]} priority fade="none" className="inset-0" imgClassName="h-full w-full object-cover object-[65%_60%] md:object-[78%_55%]" />
        )}
        <div className="wrap relative grid gap-10 pb-16 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end lg:pb-20">
          <div>
            <nav aria-label="Breadcrumb" className="anno">
              <Link href={href(lang, "/projects")} className="u hover:text-white">{t(ui.nav.projects, lang)}</Link>
              <span aria-hidden="true"> / </span>
              <span>CH-0{i + 1}</span>
            </nav>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="chip !border-cyan !text-cyan">{t(kindLabel[p.kind], lang)}</span>
              <span className="chip">{t(p.period, lang)}</span>
            </div>
            <h1 className="rise mt-6 text-[clamp(34px,5.6vw,76px)] leading-[0.95]">{t(p.title, lang)}</h1>
            <p className="rise mt-6 max-w-3xl text-[18px] leading-relaxed text-white/75">{t(p.summary, lang)}</p>
            <p className="anno mt-5 max-w-3xl">{t(p.context, lang)}</p>
            {p.slug === "gsm-r-oncf" && <Logo name="oncf" h={40} className="mt-6" />}
          </div>
          {!headerPhoto[p.visual] && <ProjectGlyph visual={p.visual} className="hidden h-auto w-full lg:block" />}
        </div>
        <div className="relative border-t border-white/10 bg-night/70 backdrop-blur-sm">
          <dl className="wrap grid grid-cols-2 gap-px md:grid-cols-4">
            {p.metrics.map((m) => (
              <div key={m.value} className="py-6 pr-4">
                <dt className="sr-only">{t(m.label, lang)}</dt>
                <dd>
                  <span className="block font-display text-[clamp(26px,3.2vw,40px)] font-extrabold leading-none text-cyan [font-stretch:125%]">{num(m.value, lang)}</span>
                  <span className="mt-2 block text-[13.5px] text-white/65">{t(m.label, lang)}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="border-b border-line bg-white">
        <p className="wrap flex flex-wrap items-baseline gap-x-4 gap-y-1 py-4 text-[15px]">
          <span className="mono text-[12.5px] uppercase tracking-[0.1em] text-hot">{t(c.nature, lang)}</span>
          <span>{t(p.nature, lang)}</span>
        </p>
      </div>

      <section className="wrap py-14"><Showcase p={p} lang={lang} /></section>

      <div className="wrap grid grid-cols-1 gap-12 pb-24 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav aria-label={t(c.onThisPage, lang)} className="sticky top-28">
            <p className="anno">{t(c.onThisPage, lang)}</p>
            <ol className="mt-4 space-y-2 border-l border-line">
              {toc.map(([id, label], k) => (
                <li key={id}><a href={`#${id}`} className="-ml-px block border-l-2 border-transparent pl-4 text-[14.5px] text-grey hover:border-electric hover:text-ink"><span className="mono mr-2 text-[11.5px]">§{k + 1}</span>{t(label, lang)}</a></li>
              ))}
            </ol>
            <div className="mt-8">
              <p className="anno">{t(c.tools, lang)}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">{p.tools.map((x) => <li key={x} className="chip">{toolLabel(x, lang)}</li>)}</ul>
            </div>
          </nav>
        </aside>

        <div className="max-w-[820px] space-y-14">
          <Section id="background" n="1" title={t(c.background, lang)}>
            <div className="prose-block text-[18px] leading-[1.75]">{p.background.map((b, k) => <p key={k}>{t(b, lang)}</p>)}</div>
          </Section>
          <Section id="objectives" n="2" title={t(c.objectives, lang)}><Bullets items={p.objectives} lang={lang} /></Section>
          <Section id="method" n="3" title={t(c.methodology, lang)}>
            <Bullets items={p.methodology} lang={lang} />
            <ul className="mt-6 flex flex-wrap gap-1.5 lg:hidden">{p.tools.map((x) => <li key={x} className="chip">{toolLabel(x, lang)}</li>)}</ul>
          </Section>
          <Section id="work" n="4" title={t(c.implementation, lang)}><Bullets items={p.implementation} lang={lang} /></Section>
          <Section id="results" n="5" title={t(c.results, lang)}>
            <div className="border-l-4 border-electric bg-white p-6"><Bullets items={p.results} lang={lang} /></div>
          </Section>
          {figures.length > 0 && (
            <Section id="figures" n="6" title={t(c.figures, lang)}>
              <div className="space-y-10">
                {figures.map((f) => (
                  <figure key={f.src}>
                    <div className="sheet p-2"><Image src={f.src} width={f.w} height={f.h} alt={t(f.alt, lang)} sizes="(min-width:1024px) 820px, 94vw" className="h-auto w-full" /></div>
                    <figcaption className="anno mt-3">{t(f.caption, lang)}</figcaption>
                  </figure>
                ))}
              </div>
            </Section>
          )}
          <Section id="lessons" n={figures.length ? "7" : "6"} title={t(c.lessons, lang)}><Bullets items={p.lessons} lang={lang} /></Section>
          <Section id="limits" n={figures.length ? "8" : "7"} title={t(c.limitations, lang)}>
            <div className="bg-paper-2 p-6"><Bullets items={p.limitations} lang={lang} /></div>
          </Section>

          <div className="border-t border-line pt-10">
            <p className="anno">{t(c.skills, lang)}</p>
            <ul className="mt-4 flex flex-wrap gap-2">{p.skills.map((s, k) => <li key={k} className="chip">{t(s, lang)}</li>)}</ul>
            <div className="mt-8">
              {p.report.published && p.report.file ? (
                <a href={p.report.file} target="_blank" rel="noopener" className="btn btn-blue">{t(ui.cta.report, lang)}</a>
              ) : p.report.confidential ? (
                <p className="text-[15px] text-grey">{t(ui.cta.reportConfidential, lang)}</p>
              ) : (
                <p className="text-[15px] text-grey">{t(ui.cta.reportOnRequest, lang)} <Link href={href(lang, "/contact")} className="font-semibold text-electric underline-offset-4 hover:underline">{t(ui.cta.contact, lang)}</Link></p>
              )}
            </div>
          </div>
        </div>
      </div>

      <nav aria-label={t(ui.nav.projects, lang)} className="navy">
        <div className="wrap grid gap-px md:grid-cols-2">
          {[[prev, ui.cta.prev, "←"], [next, ui.cta.next, "→"]].map(([x, label, arrow], k) => {
            const pr = x as Project;
            return (
              <Link key={k} href={href(lang, `/projects/${pr.slug}`)} className={`group py-10 ${k ? "md:text-right" : ""}`}>
                <span className="anno">{arrow as string} {t(label as L, lang)}</span>
                <span className="mt-3 block font-serif text-[clamp(22px,2.4vw,30px)] font-medium leading-tight tracking-[-0.015em] group-hover:text-cyan">{t(pr.title, lang)}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </article>
  );
}
