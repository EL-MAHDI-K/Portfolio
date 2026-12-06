import type { L } from "@/lib/i18n";

const L = (en: string, fr: string): L => ({ en, fr });

export const degrees = [
  {
    years: "2025 – 2027",
    title: L("Master's in Telecommunications Systems Engineering (IST)", "Master Ingénierie des Systèmes de Télécommunications (IST)"),
    school: L("Ibn Tofail University – Faculty of Sciences, Kénitra", "Université Ibn Tofail – Faculté des Sciences, Kénitra"),
    logos: ["ibn-tofail", "ist"] as const,
    note: L("M1 passed with honours (mention Bien) at the first session, every module validated, no resit. M2 in progress.", "M1 validé avec mention Bien en session normale, tous les modules validés, sans rattrapage. M2 en cours."),
  },
  {
    years: "2022 – 2025",
    title: L("Bachelor's in Physical Sciences (SMP): Computer Science, Electronics, Automation", "Licence SMP : Informatique, Électronique, Automatique"),
    school: L("Mohammed V University – Faculty of Sciences, Rabat", "Université Mohammed V – Faculté des Sciences, Rabat"),
    logos: ["um5-fsr"] as const,
    note: L("Final project graded Très Bien (connected weather station).", "PFE mention Très Bien (station météo connectée)."),
  },
  {
    years: "2022",
    title: L("Baccalaureate in Physical Sciences, French-taught track (BIOF)", "Baccalauréat Sciences Physiques, option BIOF"),
    school: L("Morocco", "Maroc"),
    note: L("With honours (Assez Bien).", "Mention Assez Bien."),
  },
];

/** Master's curriculum, semester by semester. */
export const curriculum = [
  {
    id: "S1",
    year: "M1 · 2025 – 2026",
    status: L("Validated · first session", "Validé · session normale"),
    // Official module titles, as on the university's results portal (ENT).
    courses: [
      L("Programming languages for engineering", "Langages de programmation pour l'ingénierie"),
      L("Electronic materials and components", "Matériaux et composants électroniques"),
      L("Digital signal processing", "Traitement du signal numérique"),
      L("Microcontrollers, sensors and electrical networks", "Microcontrôleurs, capteurs et réseaux électriques"),
      L("Fundamentals of Artificial Intelligence", "Fundamentals of Artificial Intelligence"),
      L("Innovation", "Innovation"),
      L("Foreign languages: English", "Langues étrangères : anglais"),
    ],
  },
  {
    id: "S2",
    year: "M1 · 2025 – 2026",
    status: L("Validated · first session", "Validé · session normale"),
    courses: [
      L("DSP techniques for telecommunication systems", "Techniques DSP pour les systèmes de télécommunication"),
      L("Analog, digital and optical transmission", "Transmission analogique, numérique et optique"),
      L("Programming and AI tools", "Programmation et outils d'IA"),
      L("Research methodology", "Méthodologie de la recherche"),
      L("Image analysis and processing", "Analyse et traitement des images"),
      L("Entrepreneurial culture and communication techniques", "Culture entrepreneuriale et techniques de communication"),
      L("Antennas, radiation and propagation", "Antennes, rayonnement et propagation"),
    ],
  },
  {
    id: "S3",
    year: "M2 · 2026 – 2027",
    status: null,
    courses: [
      L("Mobile and wireless networks", "Réseaux mobiles et sans fil"),
      L("Information theory and channel coding", "Théorie de l'information et codage canal"),
      L("Computer networks and transmission", "Réseaux informatiques et transmission"),
      L("FPGA / VHDL and finite state machines", "FPGA / VHDL et machines à états finis"),
      L("Machine learning for telecom", "ML pour les télécoms"),
      L("RF and microwave circuits", "Circuits RF et micro-ondes"),
      L("Electronic circuits for digital communication", "Circuits électroniques pour les communications numériques"),
    ],
  },
];

/** Certifications in preparation. Move an item to "Obtained" only once the certificate is issued. */
export const certifications = [
  { name: "Huawei HCIA-5G", status: L("In preparation (2026)", "En préparation (2026)") },
  { name: "Cisco CCNA – Introduction to Networks", status: L("In preparation (2026)", "En préparation (2026)") },
];

export const languages = [
  { name: L("Arabic", "Arabe"), level: L("Native", "Langue maternelle") },
  { name: L("French", "Français"), level: L("Fluent (upper B2)", "Courant (B2 avancé)") },
  { name: L("English", "Anglais"), level: L("B1, comfortable with technical reading", "B1, lecture technique courante") },
];
