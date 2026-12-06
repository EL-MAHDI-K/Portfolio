import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Archivo, IBM_Plex_Mono, Newsreader } from "next/font/google";
import "../globals.css";
import { isLang, locales, type Lang } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import { profile } from "@/content/profile";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-newsreader", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export const viewport: Viewport = { themeColor: "#050b1d", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const fr = lang === "fr";
  const description = fr
    ? "El Mahdi Kechbal, étudiant ingénieur en télécommunications (Master IST, Université Ibn Tofail). Réseaux mobiles, RF/RAN, LTE et 5G NR, réseaux optiques. Recherche un stage PFE de 5 à 6 mois dès février 2027, en France ou au Maroc."
    : "El Mahdi Kechbal, telecommunications engineering student (Master IST, Ibn Tofail University). Mobile networks, RF/RAN, LTE and 5G NR, optical networks. Seeking a 5–6 month PFE internship from February 2027 in France or Morocco.";
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: fr
        ? "El Mahdi Kechbal · Ingénieur télécoms, stage PFE 2027"
        : "El Mahdi Kechbal · Telecommunications Engineer, PFE internship 2027",
      template: "%s · El Mahdi Kechbal",
    },
    description,
    applicationName: "El Mahdi Kechbal",
    authors: [{ name: profile.name, url: profile.linkedin }],
    creator: profile.name,
    keywords: [
      "Telecommunications Engineer Intern 2027",
      "PFE Télécommunications",
      "RF Engineer Intern",
      "RAN Engineer Intern",
      "Radio Network Planning",
      "LTE",
      "5G NR",
      "GSM-R",
      "Optical Networks",
      "Atoll",
    ],
    openGraph: {
      type: "website",
      siteName: "El Mahdi Kechbal",
      locale: fr ? "fr_FR" : "en_US",
      alternateLocale: fr ? "en_US" : "fr_FR",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "El Mahdi Kechbal – Telecommunications Systems Engineer" }],
    },
    twitter: { card: "summary_large_image", images: ["/og.png"] },
    robots: { index: true, follow: true },
  };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={`${archivo.variable} ${newsreader.variable} ${plexMono.variable}`}>
      <body>
        <SiteHeader lang={lang as Lang} />
        <main id="content">{children}</main>
        <SiteFooter lang={lang as Lang} />
      </body>
    </html>
  );
}
