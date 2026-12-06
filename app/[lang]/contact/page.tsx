import type { Metadata } from "next";
import { t, type L, type Lang } from "@/lib/i18n";
import { alternates } from "@/lib/site";
import { ui } from "@/content/dictionary";
import { profile } from "@/content/profile";
import Intro from "@/components/Intro";
import ContactForm from "@/components/ContactForm";

const L = (en: string, fr: string): L => ({ en, fr });

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(ui.contact.title, lang), description: t(ui.contact.lead, lang), alternates: alternates(lang, "/contact") };
}

export default async function Contact({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const c = ui.contact;
  const rows: [L, React.ReactNode][] = [
    [c.email, <a key="e" href={`mailto:${profile.email}`} className="mono u break-all">{profile.email}</a>],
    ...(profile.showPhone && profile.phone ? ([[c.phone, <a key="p" href={`tel:${profile.phoneHref}`} className="mono u">{profile.phone}</a>]] as [L, React.ReactNode][]) : []),
    [L("LinkedIn", "LinkedIn"), <a key="l" href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="u">{profile.linkedinLabel} ↗</a>],
    [c.location, t(profile.location, lang)],
    [c.availability, t(profile.availability.long, lang)],
  ];
  return (
    <>
      <Intro photo="lounge" stage={`Rx · ${t(c.title, lang)}`} title={t(L("Open a channel.", "Ouvrir un canal."), lang)} lead={t(c.lead, lang)} />
      <section className="wrap grid gap-12 py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-28">
        <div>
          <dl className="sheet">
            {rows.map(([k, v], i) => (
              <div key={i} className="grid gap-1 border-b border-line px-6 py-5 last:border-0 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
                <dt className="anno">{t(k, lang)}</dt>
                <dd className="text-[16.5px]">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={profile.cv.en.file} download className="btn btn-blue">{profile.cv.en.label} ↓</a>
            <a href={profile.cv.fr.file} download className="btn btn-line text-navy">{profile.cv.fr.label} ↓</a>
          </div>
        </div>
        <div className="sheet p-6 sm:p-8">
          <h2 className="text-[clamp(24px,2.8vw,34px)] uppercase">{t(c.formTitle, lang)}</h2>
          <div className="mt-6"><ContactForm lang={lang} /></div>
        </div>
      </section>
    </>
  );
}
