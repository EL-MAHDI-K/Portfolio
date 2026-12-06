import type { L } from "@/lib/i18n";

/**
 * Personal information. Source of truth: the 2027 CV (cv-2027 folder).
 * Edit here to update contact details everywhere on the site.
 */
export const profile = {
  name: "El Mahdi Kechbal",
  nameUpper: "EL MAHDI KECHBAL",
  role: { en: "Telecommunications Systems Engineer", fr: "Ingénieur systèmes de télécommunications" } as L,
  roleNote: {
    en: "Final-year Master's student (M2), Telecommunications Systems Engineering",
    fr: "Étudiant en dernière année de Master (M2), Ingénierie des Systèmes de Télécommunications",
  } as L,
  focus: ["Mobile Networks", "RF/RAN", "LTE & 5G NR", "Optical Networks", "AI for Telecom"],
  email: "kechbalpro@gmail.com",
  /**
   * Kept empty on purpose: this repository is public and the number must not appear on the website.
   * To show it one day, fill in phone (e.g. "+212 …") and phoneHref (digits only), then set showPhone to true.
   */
  phone: "",
  phoneHref: "",
  showPhone: false,
  linkedin: "https://www.linkedin.com/in/kechbal-elmahdi",
  linkedinLabel: "linkedin.com/in/kechbal-elmahdi",
  /** Leave empty until a public GitHub profile exists; the link is hidden when empty. */
  github: "",
  location: { en: "Salé, Morocco", fr: "Salé, Maroc" } as L,
  portrait: "/images/portrait.webp",
  availability: {
    short: { en: "PFE internship · 5–6 months · from February 2027", fr: "Stage PFE · 5 à 6 mois · dès février 2027" } as L,
    long: {
      en: "Looking for a 5–6 month end-of-studies internship (PFE) starting in February 2027, in France or Morocco.",
      fr: "À la recherche d'un stage de fin d'études (PFE) de 5 à 6 mois à partir de février 2027, en France ou au Maroc.",
    } as L,
  },
  cv: {
    en: { file: "/cv/CV_El_Mahdi_KECHBAL_Internship_2027_EN.pdf", label: "CV · English (PDF)" },
    fr: { file: "/cv/CV_El_Mahdi_KECHBAL_PFE_2027_FR.pdf", label: "CV · Français (PDF)" },
  },
};
