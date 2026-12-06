import type { L } from "@/lib/i18n";

/**
 * Skills, split by how they were acquired. No percentages: each item says where it was used.
 * "practice" = used in an internship or a hands-on project; "academic" = studied in courses;
 * "learning" = in progress.
 */
export type SkillLevel = "practice" | "academic" | "learning";
export type SkillItem = { name: string | L; level: SkillLevel; where?: L };
export type SkillGroup = { id: string; title: L; items: SkillItem[] };

const L = (en: string, fr: string): L => ({ en, fr });
const ONCF = L("ONCF internship", "Stage ONCF");
const LTE = L("LTE-A project, Tangier", "Projet LTE-A, Tanger");

export const levelLabel: Record<SkillLevel, L> = {
  practice: L("Used in practice", "Pratiqué"),
  academic: L("Academic knowledge", "Connaissance académique"),
  learning: L("Currently learning", "En cours d'apprentissage"),
};

export const skillGroups: SkillGroup[] = [
  {
    id: "ran",
    title: L("Mobile networks & RAN", "Réseaux mobiles & RAN"),
    items: [
      { name: L("GSM-R / ETCS Level 2", "GSM-R / ETCS niveau 2"), level: "practice", where: ONCF },
      { name: L("Handover & radio KPI analysis (RxLev, RxQual, TA)", "Analyse de handover et de KPI radio (RxLev, RxQual, TA)"), level: "practice", where: ONCF },
      { name: L("LTE-Advanced planning & dimensioning", "Planification et dimensionnement LTE-Advanced"), level: "practice", where: LTE },
      { name: L("Carrier aggregation, MIMO", "Agrégation de porteuses, MIMO"), level: "practice", where: LTE },
      { name: L("RSRP, SINR / C/(I+N) analysis", "Analyse RSRP, SINR / C/(I+N)"), level: "practice", where: LTE },
      { name: L("Drive test (reading and cross-checking)", "Drive test (lecture et recoupement)"), level: "practice", where: ONCF },
      { name: "5G NR (NSA/SA), EPC, 3G", level: "academic" },
      { name: "Massive MIMO", level: "academic", where: L("Research project", "Projet de recherche") },
    ],
  },
  {
    id: "rf",
    title: L("RF engineering", "Ingénierie RF"),
    items: [
      { name: L("Link budgets, propagation models (Okumura-Hata, COST-231)", "Bilans de liaison, modèles de propagation (Okumura-Hata, COST-231)"), level: "practice", where: LTE },
      { name: L("Antennas, radiation and propagation", "Antennes, rayonnement et propagation"), level: "academic" },
      { name: L("RF and microwave circuits", "Circuits RF et micro-ondes"), level: "academic" },
      { name: "HFSS, CST", level: "academic" },
    ],
  },
  {
    id: "optical",
    title: L("Optical networks", "Réseaux optiques"),
    items: [
      { name: L("Optoelectronics: emitters, detectors", "Optoélectronique : émetteurs, détecteurs"), level: "practice", where: L("167-page course", "Cours de 167 pages") },
      { name: L("Fibre propagation, attenuation, dispersion, power budget", "Propagation sur fibre, atténuation, dispersion, bilan de puissance"), level: "practice", where: L("167-page course", "Cours de 167 pages") },
      { name: L("WDM, EDFA, FTTH/PON (fundamentals)", "WDM, EDFA, FTTH/PON (fondamentaux)"), level: "academic" },
    ],
  },
  {
    id: "ip",
    title: L("IP networking", "Réseaux IP"),
    items: [
      { name: L("TCP/IP, VLAN, routing", "TCP/IP, VLAN, routage"), level: "academic" },
      { name: "Wireshark, Cisco Packet Tracer", level: "academic" },
      { name: "Cisco CCNA – Introduction to Networks", level: "learning" },
    ],
  },
  {
    id: "ai",
    title: L("AI & machine learning", "IA & machine learning"),
    items: [
      { name: L("Regression, classification, neural networks", "Régression, classification, réseaux de neurones"), level: "academic" },
      { name: L("ML for telecommunications", "ML pour les télécoms"), level: "academic" },
      { name: "PyTorch", level: "academic" },
    ],
  },
  {
    id: "sim",
    title: L("Programming & simulation", "Programmation & simulation"),
    items: [
      { name: "Atoll 3.3.0", level: "practice", where: LTE },
      { name: "QATS Railway", level: "practice", where: ONCF },
      { name: "Wireshark", level: "practice", where: ONCF },
      { name: "MATLAB / Simulink", level: "practice", where: L("Transmission labs", "TP de transmission") },
      { name: "Python (NumPy, SciPy, Matplotlib)", level: "practice", where: LTE },
      { name: "QGIS", level: "practice", where: LTE },
      { name: "C, C++", level: "academic" },
      { name: "Git, LaTeX", level: "practice" },
      { name: "Huawei HCIA-5G", level: "learning" },
    ],
  },
  {
    id: "embedded",
    title: L("Embedded systems", "Systèmes embarqués"),
    items: [
      { name: L("ESP32, sensors, I2C", "ESP32, capteurs, I2C"), level: "practice", where: L("Weather station", "Station météo") },
      { name: "Proteus ISIS", level: "practice", where: L("Weather station", "Station météo") },
      { name: L("FPGA / VHDL, finite state machines", "FPGA / VHDL, machines à états finis"), level: "academic" },
      { name: L("Arduino, LoRaWAN, assembly", "Arduino, LoRaWAN, assembleur"), level: "academic" },
    ],
  },
];
