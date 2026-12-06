import type { L } from "@/lib/i18n";

/**
 * Figures redrawn from the ONCF internship report (PFA, 2026).
 * Only aggregated values are kept. Removed on purpose: cell identifiers (CI/LAC),
 * beacon identifiers (NID_C/NID_BG), kilometre positions, trainset numbers,
 * dates of individual events and every screenshot of the operator's tools.
 */
const L = (en: string, fr: string): L => ({ en, fr });

/** Report table 2.3 – handover failure rate per site, min and max of its two cells (6–15 Aug 2026). */
export const hoBySite = [
  { site: 1, min: 0.38, max: 5.88 },
  { site: 2, min: 13.19, max: 13.69 },
  { site: 3, min: 9.36, max: 15.53 },
  { site: 4, min: 0.0, max: 0.23 },
  { site: 5, min: 0.0, max: 0.36 },
  { site: 6, min: 0.0, max: 0.0 },
];

/** Report tables 2.4–2.8 – six-axis audit of the Site 5–6 boundary, measured range against the usual alert level. */
export const audit = [
  {
    axis: L("Signal level · RxLev", "Niveau · RxLev"),
    measured: L("−54 to −61 dBm (mean, DL and UL)", "−54 à −61 dBm (moyenne, DL et UL)"),
    threshold: L("critical below −95 dBm", "critique sous −95 dBm"),
    // scale for the gauge: value positions in % of the bar
    scale: { from: -110, to: -40, unit: "dBm", lo: -61, hi: -54, limit: -95, bad: "below" as const },
  },
  {
    axis: L("Quality · RxQual ≥ 5", "Qualité · RxQual ≥ 5"),
    measured: L("at most 1.1% of DL samples", "au plus 1,1 % des échantillons DL"),
    threshold: L("degraded samples", "échantillons dégradés"),
    scale: { from: 0, to: 10, unit: "%", lo: 0.02, hi: 1.07, limit: 5, bad: "above" as const },
  },
  {
    axis: L("Interference · Band 2", "Interférences · bande 2"),
    measured: L("0.02 to 0.28% of samples", "0,02 à 0,28 % des échantillons"),
    threshold: L("concerning above 20%", "préoccupant au-delà de 20 %"),
    scale: { from: 0, to: 30, unit: "%", lo: 0.02, hi: 0.28, limit: 20, bad: "above" as const },
  },
  {
    axis: L("UL/DL balance", "Équilibre UL/DL"),
    measured: L("−0.32 to +2.47 dB", "−0,32 à +2,47 dB"),
    threshold: L("suspect above 10 dB", "suspect au-delà de 10 dB"),
    scale: { from: -2, to: 15, unit: "dB", lo: -0.32, hi: 2.47, limit: 10, bad: "above" as const },
  },
  {
    axis: L("Timing Advance", "Timing Advance"),
    measured: L("maximum 6 to 8 (scale 0–63)", "maximum 6 à 8 (échelle 0–63)"),
    threshold: L("trains stay close to the masts", "les trains restent proches des mâts"),
    scale: { from: 0, to: 63, unit: "", lo: 0, hi: 8, limit: 63, bad: "above" as const },
  },
  {
    axis: L("Handover failure", "Échec de handover"),
    measured: L("1 in 2,767 (0.036%)", "1 sur 2 767 (0,036 %)"),
    threshold: L("alert above 1%", "alerte au-delà de 1 %"),
    scale: { from: 0, to: 5, unit: "%", lo: 0.036, hi: 0.036, limit: 1, bad: "above" as const },
  },
];

/** Report table 2.2 – handovers at the Site 5–6 boundary, directions anonymised. */
export const hoDirections = [
  { k: L("Main direction, towards Tangier", "Sens principal, vers Tanger"), n: 1232, fail: 0 },
  { k: L("Main direction, towards Kénitra", "Sens principal, vers Kénitra"), n: 1355, fail: 0 },
  { k: L("Six secondary directions", "Six sens secondaires"), n: 180, fail: 1 },
];

/** Report table 2.10 – where the 209 DDL2 events ended (beacon groups anonymised). */
export const ddl2 = [
  { k: L("Beacon group A · Site 2", "Groupe de balises A · Site 2"), pct: 34.0, n: 71, hot: true },
  { k: L("Beacon group B · Site 2", "Groupe de balises B · Site 2"), pct: 32.5, n: 68, hot: true },
  { k: L("Dispersed along the line", "Dispersés sur la ligne"), pct: 33.5, n: 70, hot: false },
];

/** Report table 2.12 – reconstruction of one typical DDL2 event (times relative to the cut). */
export const eventTimeline = [
  { t: "−43 min", k: L("ETCS session opens", "Ouverture de la session ETCS"), d: L("ETCS / GSM-R", "ETCS / GSM-R") },
  { t: "0 s", k: L("Radio link cut: “Radio interface failure”", "Coupure radio : « Radio interface failure »"), d: L("GSM-R layer (BSSMAP)", "Couche GSM-R (BSSMAP)"), cut: true },
  { t: "−12 to +6 s", k: L("ETCS tries to reconnect", "ETCS tente de se reconnecter"), d: L("ETCS (SAPDU)", "ETCS (SAPDU)") },
  { t: "+30 s", k: L("Session stable again", "Session de nouveau stable"), d: L("ETCS (Subset-026)", "ETCS (Subset-026)") },
];

/** Report section 2.1.1 and 2.2.2 – network-level context and independent drive test. */
export const context = {
  etcsFail: 5.71,
  voiceFail: 22.0,
  driveTest: L(
    "Independent ONCF drive test: median RxLev −73 dBm (outbound) and −65 dBm (return), RxQual ≤ 3 on 92.4–96.9% of samples, no anomaly on the Site 5–6 cells.",
    "Drive test indépendant de l'ONCF : RxLev médian −73 dBm (aller) et −65 dBm (retour), RxQual ≤ 3 sur 92,4 à 96,9 % des échantillons, aucune anomalie sur les cellules du Site 5–6.",
  ),
};

export const diagnosis = [
  L("Site 5–6: coverage, quality, interference, balance and mobility all compliant", "Site 5–6 : couverture, qualité, interférences, équilibre et mobilité conformes"),
  L("Corridor: 209 DDL2 in three months, 66.5% in two beacon groups", "Corridor : 209 DDL2 en trois mois, dont 66,5 % sur deux groupes de balises"),
  L("Call Trace and kilometre positions: those groups sit at Site 2", "Call Trace et positions kilométriques : ces groupes sont au Site 2"),
  L("Decision: redirect the investigation to the Site 2–3 boundary", "Décision : réorienter l'investigation vers la frontière Site 2–3"),
];
