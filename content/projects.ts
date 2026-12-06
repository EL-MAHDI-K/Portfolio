import type { L } from "@/lib/i18n";

/**
 * Projects and case studies.
 *
 * To add a project: append an object to `projects`, put its images in
 * /public/images/<slug>/ and (only once publication is authorised) its report in
 * /public/reports/ with `report.published = true`. Pages, navigation, sitemap and
 * metadata are generated from this list automatically.
 *
 * Sources: final CV (cv-2027) for roles and dates; each project's report for details.
 */

export type ProjectKind = "internship" | "individual" | "group" | "teaching" | "lab" | "bachelor";

export type Figure = { src: string; w: number; h: number; alt: L; caption: L };
export type Metric = { value: string; label: L };

export type Project = {
  slug: string;
  kind: ProjectKind;
  /** Visual identity of the case study header. */
  visual: "corridor" | "lte" | "optics" | "mimo" | "chain" | "weather";
  title: L;
  short: L;
  period: L;
  context: L;
  /** One-line statement about the nature of the work (simulation, teaching, etc.). */
  nature: L;
  summary: L;
  metrics: Metric[];
  background: L[];
  objectives: L[];
  methodology: L[];
  tools: string[];
  implementation: L[];
  results: L[];
  figures: Figure[];
  lessons: L[];
  limitations: L[];
  skills: L[];
  report: { published: boolean; file?: string; confidential?: boolean };
  /** Cover page of the report (page de garde), shown on the projects list. */
  cover?: string;
};

const L = (en: string, fr: string): L => ({ en, fr });

export const kindLabel: Record<ProjectKind, L> = {
  internship: L("Internship", "Stage"),
  individual: L("Individual academic project", "Projet académique individuel"),
  group: L("Group research project", "Projet de recherche en groupe"),
  teaching: L("Teaching material", "Support pédagogique"),
  lab: L("Lab work", "Travaux pratiques"),
  bachelor: L("Bachelor's final project", "PFE de Licence"),
};

export const projects: Project[] = [
  {
    slug: "lte-advanced-tangier",
    cover: "/images/covers/lte-advanced-tangier.webp",
    kind: "individual",
    visual: "lte",
    title: L("LTE-Advanced (4G+) network planning in Tangier", "Planification d'un réseau LTE-Advanced (4G+) à Tanger"),
    short: L(
      "The same LTE-A network planned in two opposite environments, from link budgets to 21 Atoll predictions.",
      "Le même réseau LTE-A planifié dans deux environnements opposés, des bilans de liaison à 21 prédictions Atoll.",
    ),
    period: L("November 2026", "Novembre 2026"),
    context: L(
      "Mobile networks module, Master IST, Ibn Tofail University · Individual project, supervised by Prof. Tomader Mazri",
      "Module Réseaux mobiles, Master IST, Université Ibn Tofail · Projet individuel, encadré par Pr. Tomader Mazri",
    ),
    nature: L(
      "Planning and simulation study in Atoll. The results are predictions, not measurements from an operator's network.",
      "Étude de planification et de simulation sous Atoll. Les résultats sont des prédictions, pas des mesures sur un réseau d'opérateur.",
    ),
    summary: L(
      "Tangier city centre (dense urban) and the Tanger Med port (large, hilly) were planned under identical radio assumptions. The simulation showed two opposite regimes: the port is limited by coverage, the city centre by interference.",
      "Le centre-ville de Tanger (urbain dense) et le port Tanger Med (vaste et vallonné) ont été planifiés avec les mêmes hypothèses radio. La simulation a fait apparaître deux régimes opposés : le port est limité par la couverture, le centre-ville par l'interférence.",
    ),
    metrics: [
      { value: "96", label: L("sites modelled in Atoll (74 + 22)", "sites modélisés sous Atoll (74 + 22)") },
      { value: "864", label: L("cells (666 + 198)", "cellules (666 + 198)") },
      { value: "21", label: L("coverage, quality and throughput predictions", "prédictions de couverture, qualité et débit") },
      { value: "3", label: L("bands aggregated: 800, 1800, 2600 MHz", "bandes agrégées : 800, 1 800, 2 600 MHz") },
    ],
    background: [
      L(
        "Zone A covers the city centre and Corniche (8.97 km² of land): dense buildings, high traffic, most users indoors. Zone B covers the Tanger Med port (20.62 km² of land): wide quays backed by terrain above 280 m.",
        "La zone A couvre le centre-ville et la Corniche (8,97 km² de terre ferme) : bâti dense, trafic élevé, usagers surtout en intérieur. La zone B couvre le port Tanger Med (20,62 km² de terre ferme) : de vastes terre-pleins adossés à un relief de plus de 280 m.",
      ),
      L(
        "Studying both with the same assumptions isolates the effect of the environment on an LTE-Advanced design.",
        "Les étudier avec les mêmes hypothèses permet d'isoler l'effet de l'environnement sur un réseau LTE-Advanced.",
      ),
    ],
    objectives: [
      L("Dimension each zone for coverage and capacity.", "Dimensionner chaque zone en couverture et en capacité."),
      L("Implement both networks in Atoll 3.3.0 with carrier aggregation and MIMO.", "Implémenter les deux réseaux sous Atoll 3.3.0 avec agrégation de porteuses et MIMO."),
      L("Compare coverage (RSRP), quality (C/(I+N)) and throughput, then propose an optimisation plan.", "Comparer couverture (RSRP), qualité (C/(I+N)) et débit, puis proposer un plan d'optimisation."),
    ],
    methodology: [
      L("Link budgets per band, Okumura-Hata (800 MHz) and COST-231 (1800 and 2600 MHz), shadowing and penetration margins from 3GPP TR 38.901.", "Bilans de liaison par bande, Okumura-Hata (800 MHz) et COST-231 (1 800 et 2 600 MHz), marges de masquage et de pénétration du 3GPP TR 38.901."),
      L("Traffic model rebuilt from public national statistics; the uplink limits cell range in all three bands.", "Modèle de trafic reconstruit à partir de statistiques nationales publiques ; la liaison montante limite la portée dans les trois bandes."),
      L("Result of dimensioning: 53 sites in 4×4 MIMO for zone A (capacity-driven), 17 sites in 2×2 for zone B (coverage-driven).", "Résultat du dimensionnement : 53 sites en MIMO 4×4 pour la zone A (piloté par la capacité), 17 sites en 2×2 pour la zone B (piloté par la couverture)."),
      L("Atoll model: FABDEM terrain at 25 m, ESA WorldCover land use, standard propagation models, three-carrier aggregation in the eNodeB, Cat 6 and Cat 8 terminals.", "Modèle Atoll : terrain FABDEM à 25 m, occupation du sol ESA WorldCover, modèles de propagation standard, agrégation de trois porteuses dans l'eNodeB, terminaux de catégories 6 et 8."),
    ],
    tools: ["Atoll 3.3.0", "QGIS", "Python", "Google Earth Pro", "FABDEM", "ESA WorldCover", "Carrier aggregation", "MIMO 4×4 / 2×2"],
    implementation: [
      L("Zone B: hexagonal grid of 22 tri-sector, tri-band sites (198 cells) laid on the terrain.", "Zone B : grille hexagonale de 22 sites tri-sectoriels et tri-bandes (198 cellules) posée sur le relief."),
      L("Zone A: initial hexagonal grid, then a geometric optimisation of site placement, giving 74 active sites and 666 cells.", "Zone A : grille hexagonale initiale, puis optimisation géométrique du placement, soit 74 sites actifs et 666 cellules."),
      L("Physical Cell ID planning with Atoll's AFP, checked against a deterministic plan.", "Planification des Physical Cell ID avec l'AFP d'Atoll, comparée à un plan déterministe."),
      L("21 predictions computed and exported (10 for zone B, 11 for zone A); statistics re-read on the exported grids in Python as a consistency check.", "21 prédictions calculées et exportées (10 pour la zone B, 11 pour la zone A) ; statistiques relues sur les grilles exportées en Python pour contrôler la cohérence."),
    ],
    results: [
      L("Zone B is coverage-limited: indoor RSRP is above threshold on 83.0%, 52.1% and 36.0% of the area at 800, 1800 and 2600 MHz, and coverage drops above 150 m altitude.", "La zone B est limitée par la couverture : le RSRP indoor dépasse le seuil sur 83,0 %, 52,1 % et 36,0 % de la zone à 800, 1 800 et 2 600 MHz, et la couverture chute au-dessus de 150 m d'altitude."),
      L("Zone A is covered (100% at 800 MHz) but interference-limited: downlink C/(I+N) reaches its threshold on only 21.7% (800 MHz) and 25.4% (1800 MHz) of the area.", "La zone A est couverte (100 % à 800 MHz) mais limitée par l'interférence : le C/(I+N) descendant n'atteint son seuil que sur 21,7 % (800 MHz) et 25,4 % (1 800 MHz) de la zone."),
      L("With carrier aggregation, 2 Mbit/s is reached on 65.6% of zone B with a Cat 6 terminal, against 15.7% of zone A (30.2% with Cat 8).", "Avec l'agrégation de porteuses, 2 Mbit/s sont atteints sur 65,6 % de la zone B avec un terminal de catégorie 6, contre 15,7 % de la zone A (30,2 % en catégorie 8)."),
      L("Dimensioning expected zone A to be capacity-limited; the simulation showed it hits radio quality first. Prioritised plan: antenna tilt and height, site placement, interference management, indoor coverage.", "Le dimensionnement prévoyait une zone A limitée par la capacité ; la simulation montre qu'elle bute d'abord sur la qualité radio. Plan priorisé : inclinaison et hauteur des antennes, placement des sites, gestion des interférences, couverture indoor."),
    ],
    figures: [
      { src: "/images/lte/study-areas.webp", w: 1600, h: 1160, alt: L("Map of the two study zones in the Tangier region", "Carte des deux zones d'étude dans la région de Tanger"), caption: L("The two study zones: city centre and Corniche (A), Tanger Med port (B).", "Les deux zones d'étude : centre-ville et Corniche (A), port Tanger Med (B).") },
      { src: "/images/lte/zone-a-rsrp-b3.webp", w: 765, h: 759, alt: L("Atoll RSRP prediction map, zone A, 1800 MHz", "Carte de prédiction RSRP Atoll, zone A, 1 800 MHz"), caption: L("Zone A, RSRP at 1800 MHz: dense sites give wide coverage.", "Zone A, RSRP à 1 800 MHz : la densité de sites assure la couverture.") },
      { src: "/images/lte/zone-b-rsrp-b3.webp", w: 756, h: 759, alt: L("Atoll RSRP prediction map, zone B, 1800 MHz", "Carte de prédiction RSRP Atoll, zone B, 1 800 MHz"), caption: L("Zone B, RSRP at 1800 MHz: the relief masks the slopes.", "Zone B, RSRP à 1 800 MHz : le relief masque les versants.") },
      { src: "/images/lte/zone-a-cinr-b3.webp", w: 765, h: 759, alt: L("Atoll C/(I+N) prediction map, zone A", "Carte de prédiction C/(I+N) Atoll, zone A"), caption: L("Zone A, downlink C/(I+N) at 1800 MHz: signal is there, but not usable on most of the area.", "Zone A, C/(I+N) descendant à 1 800 MHz : le signal est là, mais inexploitable sur la majeure partie de la zone.") },
      { src: "/images/lte/zone-b-throughput.webp", w: 756, h: 759, alt: L("Atoll throughput prediction map with carrier aggregation, zone B", "Carte de débit avec agrégation de porteuses, zone B"), caption: L("Zone B, downlink throughput with carrier aggregation.", "Zone B, débit descendant avec agrégation de porteuses.") },
      { src: "/images/lte/zone-a-throughput.webp", w: 765, h: 759, alt: L("Atoll throughput prediction map with carrier aggregation, zone A", "Carte de débit avec agrégation de porteuses, zone A"), caption: L("Zone A, downlink throughput with carrier aggregation: usable only near the sites.", "Zone A, débit descendant avec agrégation de porteuses : exploitable seulement près des sites.") },
      { src: "/images/lte/kpi-summary.webp", w: 1600, h: 961, alt: L("Bar chart comparing coverage and quality indicators for zones A and B", "Graphique comparant les indicateurs de couverture et de qualité des zones A et B"), caption: L("Share of each zone above the dimensioning threshold, per indicator (Atoll statistics, plotted in Python).", "Part de chaque zone au-dessus du seuil de dimensionnement, par indicateur (statistiques Atoll, tracé en Python).") },
    ],
    lessons: [
      L("A dimensioning hypothesis is a starting point, not a result: here the simulation contradicted it.", "Une hypothèse de dimensionnement est un point de départ, pas un résultat : ici, la simulation l'a contredite."),
      L("Frequency reuse 1 with 222 co-channel cells per layer at 70% load makes interference the first limit in dense urban areas.", "Une réutilisation 1 avec 222 cellules co-canal par couche chargées à 70 % fait de l'interférence la première limite en urbain dense."),
      L("A regular grid ignores terrain: in hilly areas, site placement must follow the high points.", "Une grille régulière ignore le relief : en zone vallonnée, le placement des sites doit suivre les points hauts."),
    ],
    limitations: [
      L("The propagation model is not calibrated with drive tests; land-use losses are Hata corrections, not measured values.", "Le modèle de propagation n'est pas calibré par des drive tests ; les pertes par occupation du sol sont des corrections de Hata, pas des valeurs mesurées."),
      L("No building heights in the model, so buildings provide no screening between cells.", "Pas de hauteurs de bâtiments dans le modèle : le bâti ne fait pas écran entre cellules."),
      L("Downlink load fixed at 70%; no traffic simulation and no RSRQ prediction.", "Charge descendante fixée à 70 % ; pas de simulation de trafic ni de prédiction de RSRQ."),
      L("Traffic rebuilt from public statistics and working assumptions; no operator data was available.", "Trafic reconstruit à partir de statistiques publiques et d'hypothèses de travail ; aucune donnée d'opérateur n'était disponible."),
    ],
    skills: [
      L("Radio network planning and dimensioning", "Planification et dimensionnement radio"),
      L("Link budgets and propagation models", "Bilans de liaison et modèles de propagation"),
      L("LTE-A carrier aggregation and MIMO", "Agrégation de porteuses et MIMO en LTE-A"),
      L("Coverage, interference and throughput analysis", "Analyse de couverture, d'interférence et de débit"),
      L("GIS data preparation (QGIS)", "Préparation de données SIG (QGIS)"),
    ],
    report: { published: false },
  },
  {
    slug: "gsm-r-oncf",
    cover: "/images/covers/gsm-r-oncf.webp",
    kind: "internship",
    visual: "corridor",
    title: L("GSM-R radio optimisation on the Kénitra–Tangier high-speed line", "Optimisation radio GSM-R sur la LGV Kénitra–Tanger"),
    short: L(
      "Three months of GSM-R and ETCS Level 2 data analysed to find where reported disconnections really came from.",
      "Trois mois de données GSM-R et ETCS niveau 2 analysés pour trouver d'où venaient réellement les coupures signalées.",
    ),
    period: L("July – August 2026", "Juillet – août 2026"),
    context: L(
      "ONCF (Moroccan National Railways), Network Optimisation Department, Rabat · Year-end engineering internship (PFA)",
      "ONCF (Office National des Chemins de Fer), Service Optimisation Réseaux, Rabat · Stage de fin d'année (PFA)",
    ),
    nature: L(
      "Analysis of real operator data (passive monitoring) during an internship. Operational identifiers are not published.",
      "Analyse de données réelles d'exploitation (monitoring passif) pendant un stage. Les identifiants d'exploitation ne sont pas publiés.",
    ),
    summary: L(
      "Al Boraq drivers had reported disconnections between GSM-R sites 5 and 6. I audited that boundary on six radio axes, found it compliant, then widened the study and traced most ETCS disconnections to the Site 2–3 area instead.",
      "Des conducteurs Al Boraq avaient signalé des coupures entre les sites GSM-R 5 et 6. J'ai audité cette frontière sur six axes radio, je l'ai trouvée conforme, puis j'ai élargi l'étude et rattaché la plupart des déconnexions ETCS à la zone Site 2–3.",
    ),
    metrics: [
      { value: "2,767", label: L("handovers audited at the Site 5–6 boundary", "handovers audités à la frontière Site 5–6") },
      { value: "0.036%", label: L("handover failure rate at that boundary", "taux d'échec de handover sur cette frontière") },
      { value: "209", label: L("ETCS disconnections (DDL2) analysed", "déconnexions ETCS (DDL2) analysées") },
      { value: "66.5%", label: L("of them located at Site 2", "d'entre elles localisées au Site 2") },
    ],
    background: [
      L(
        "The Kénitra–Tangier high-speed line (Al Boraq, up to 320 km/h) relies on GSM-R, the railway radio network that carries ETCS Level 2 signalling between train and track. A lost radio link means a lost ETCS session.",
        "La LGV Kénitra–Tanger (Al Boraq, jusqu'à 320 km/h) repose sur le GSM-R, le réseau radio ferroviaire qui transporte la signalisation ETCS niveau 2 entre le train et le sol. Une liaison radio perdue, c'est une session ETCS perdue.",
      ),
      L(
        "Between June and July 2026, train drivers reported disconnections between sites 5 and 6. The internship started from that report.",
        "Entre juin et juillet 2026, des conducteurs ont signalé des coupures entre les sites 5 et 6. Le stage est parti de ce signalement.",
      ),
    ],
    objectives: [
      L("Check whether radio conditions at the Site 5–6 boundary explain the reported disconnections.", "Vérifier si les conditions radio à la frontière Site 5–6 expliquent les coupures signalées."),
      L("Correlate radio events with ETCS signalling events, in particular DDL2 (Disconnection During Level 2).", "Croiser les événements radio avec les événements de signalisation ETCS, en particulier les DDL2 (Disconnection During Level 2)."),
      L("Propose prioritised, evidence-based actions to the engineering teams.", "Proposer aux équipes d'ingénierie des actions priorisées et fondées sur les données."),
    ],
    methodology: [
      L("Extract three months of GSM-R traffic and ETCS signalling from QATS Railway (VIAVI/Expandium), 20 May – 15 August 2026.", "Extraire trois mois de trafic GSM-R et de signalisation ETCS depuis QATS Railway (VIAVI/Expandium), du 20 mai au 15 août 2026."),
      L("Isolate the study zone, then the Al Boraq trainsets with a dedicated NID_ENGINE filter imported into the tool.", "Isoler la zone d'étude, puis les rames Al Boraq grâce à un filtre NID_ENGINE dédié, importé dans l'outil."),
      L("Audit the boundary on six axes: RxLev, RxQual, interference bands, UL/DL balance, Timing Advance and handover.", "Auditer la frontière sur six axes : RxLev, RxQual, bandes d'interférence, équilibre UL/DL, Timing Advance et handover."),
      L("Cross-check with an independent ONCF drive test, a completely different measurement method.", "Recouper avec un drive test indépendant de l'ONCF, une méthode de mesure totalement différente."),
      L("Locate ETCS disconnections using Call Traces and kilometre positions, then compare sites 1 to 6.", "Localiser les déconnexions ETCS grâce aux Call Trace et aux positions kilométriques, puis comparer les sites 1 à 6."),
    ],
    tools: ["QATS Railway", "GSM-R", "ETCS Level 2", "Call Trace", "Handover KPIs", "Wireshark", "Drive test"],
    implementation: [
      L(
        "At the Site 5–6 boundary, all eight handover directions were checked: one failure in 2,767 handovers (0.036%), with a recorded cause of short downlink-quality degradation.",
        "À la frontière Site 5–6, les huit sens de handover ont été vérifiés : un seul échec sur 2 767 handovers (0,036 %), avec une cause enregistrée de dégradation brève de la qualité descendante.",
      ),
      L(
        "Signal level, quality, interference, link balance and Timing Advance were all within usual GSM-R thresholds. The independent drive test reached the same reading.",
        "Niveau de signal, qualité, interférences, équilibre de liaison et Timing Advance restaient tous dans les seuils usuels du GSM-R. Le drive test indépendant a conduit à la même lecture.",
      ),
      L(
        "A first, single-day extraction showed only one DDL2 event. An exhaustive extraction over the whole fleet and period found 209. Correcting that scope changed the conclusion of the study.",
        "Une première extraction, limitée à une journée, ne montrait qu'un seul événement DDL2. Une extraction exhaustive sur toute la flotte et toute la période en a trouvé 209. Corriger ce périmètre a changé la conclusion de l'étude.",
      ),
      L(
        "Two beacon groups concentrated 66.5% of the 209 DDL2 events; Call Traces with kilometre positions placed them at Site 2. Handover failure rates on the Site 2–3 cells ranged from 9.4% to 15.5%.",
        "Deux groupes de balises concentraient 66,5 % des 209 DDL2 ; les Call Trace avec positions kilométriques les plaçaient au Site 2. Les taux d'échec de handover sur les cellules du Site 2–3 allaient de 9,4 % à 15,5 %.",
      ),
      L(
        "I also took part in site visits (BTS, antennas) and network supervision at the control centre (CCR).",
        "J'ai aussi participé à des visites de sites (BTS, antennes) et à la supervision du réseau au CCR.",
      ),
    ],
    results: [
      L("Site 5–6: no radio anomaly found on any of the six axes; recommendation to keep the configuration and reinforce supervision.", "Site 5–6 : aucune anomalie radio sur les six axes ; recommandation de conserver la configuration et de renforcer la supervision."),
      L("Site 2–3: identified as the priority area, with a three-level investigation plan (radio, protocol, then spectral if needed).", "Site 2–3 : désigné comme zone prioritaire, avec un plan d'investigation en trois niveaux (radio, protocolaire, puis spectral si nécessaire)."),
      L("An event-based analysis protocol for any new disconnection report, and a KPI baseline for continuous monitoring.", "Un protocole d'analyse événementielle pour tout nouveau signalement, et une baseline de KPI pour la supervision continue."),
      L("Technical report and prioritised action plan presented to the engineering teams.", "Rapport technique et plan d'actions priorisé présentés aux équipes d'ingénierie."),
    ],
    figures: [],
    lessons: [
      L("An absence of detection in aggregated KPIs is not proof of absence: brief, local events can vanish in a three-month average.", "Une absence de détection dans des KPI agrégés n'est pas une preuve d'absence : un événement bref et local peut disparaître dans une moyenne sur trois mois."),
      L("Check the scope of every extraction before concluding. One filter changed 1 event into 209.", "Vérifier le périmètre de chaque extraction avant de conclure. Un seul filtre a fait passer 1 événement à 209."),
      L("Two independent methods (passive monitoring and an active drive test) agreeing is stronger than any single figure.", "Deux méthodes indépendantes (monitoring passif et drive test actif) qui concordent valent mieux qu'un chiffre isolé."),
    ],
    limitations: [
      L("The QATS export is capped at 10,000 rows, so the sites 1–6 comparison only covers 6–15 August 2026.", "L'export QATS est plafonné à 10 000 lignes : la comparaison des sites 1 à 6 ne couvre que du 6 au 15 août 2026."),
      L("“Radio interface failure” is the cause recorded by the system, not a proven physical cause; it must be confirmed on site.", "« Radio interface failure » est la cause enregistrée par le système, pas une cause physique démontrée ; elle reste à confirmer sur le terrain."),
      L("Protocol log files (.slf) could not be decoded during the internship, for lack of the required module.", "Les fichiers protocolaires (.slf) n'ont pas pu être décodés pendant le stage, faute du module nécessaire."),
      L("Alert thresholds used in the report are usual orders of magnitude, not values formally validated by ONCF.", "Les seuils d'alerte utilisés sont des ordres de grandeur usuels, non validés formellement par l'ONCF."),
    ],
    skills: [
      L("GSM-R and ETCS Level 2 signalling", "GSM-R et signalisation ETCS niveau 2"),
      L("Radio KPI analysis and handover studies", "Analyse de KPI radio et études de handover"),
      L("Trace and event analysis", "Analyse de traces et d'événements"),
      L("Root-cause reasoning and technical reporting", "Raisonnement par causes et rédaction technique"),
    ],
    report: { published: false, confidential: true },
  },
  {
    slug: "optical-transmission-course",
    kind: "teaching",
    visual: "optics",
    title: L("Course handbook: optical transmission systems", "Support de cours : systèmes de transmission optique"),
    short: L(
      "A 167-page course written end to end, following the signal from photon physics to the fibre link budget.",
      "Un cours de 167 pages rédigé de bout en bout, qui suit le signal de la physique du photon au bilan de liaison sur fibre.",
    ),
    period: L("November 2026", "Novembre 2026"),
    context: L(
      "Optical transmission module, Master IST, Ibn Tofail University · Supervised by Prof. Hanan El Faylali",
      "Module Systèmes de transmission optique, Master IST, Université Ibn Tofail · Encadré par Pr. Hanan El Faylali",
    ),
    nature: L(
      "Educational work written for Master's students. It is not professional fibre deployment experience.",
      "Travail pédagogique écrit pour des étudiants de Master. Ce n'est pas une expérience professionnelle de déploiement de fibre.",
    ),
    summary: L(
      "I designed and wrote a complete course support covering the five chapters of the official syllabus: two chapters of physics, then one for each link of the optical chain (emitter, fibre, receiver).",
      "J'ai conçu et rédigé un support de cours complet couvrant les cinq chapitres du programme officiel : deux chapitres de physique, puis un par maillon de la chaîne optique (émetteur, fibre, récepteur).",
    ),
    metrics: [
      { value: "167", label: L("pages", "pages") },
      { value: "5", label: L("chapters, from photon to fibre link", "chapitres, du photon à la liaison sur fibre") },
      { value: "E/O → O/E", label: L("the full transmission chain", "toute la chaîne de transmission") },
    ],
    background: [
      L(
        "The module needed a single, coherent support connecting semiconductor physics to the components and links used in optical telecommunications.",
        "Le module avait besoin d'un support unique et cohérent reliant la physique des semi-conducteurs aux composants et aux liaisons des télécommunications optiques.",
      ),
    ],
    objectives: [
      L("Cover the whole official syllabus in one progressive document.", "Couvrir tout le programme officiel dans un seul document progressif."),
      L("Explain each component through the physics that makes it work.", "Expliquer chaque composant par la physique qui le fait fonctionner."),
      L("End with practical tools: power and link budgets on fibre.", "Finir sur des outils pratiques : bilans de puissance et de liaison sur fibre."),
    ],
    methodology: [
      L("Structure: fundamentals first (chapters 1–2), then the chain emitter → fibre → receiver (chapters 3–5).", "Structure : les fondements d'abord (chapitres 1–2), puis la chaîne émetteur → fibre → récepteur (chapitres 3–5)."),
      L("Each chapter ends with a synthesis linking it to telecommunications use.", "Chaque chapitre se termine par une synthèse qui le relie aux usages télécoms."),
      L("Figures, tables and worked orders of magnitude designed for the slide format.", "Figures, tableaux et ordres de grandeur conçus pour le format diapositive."),
    ],
    tools: ["LaTeX / slides", "Optoelectronics", "Semiconductors", "LED and laser diodes", "PIN / APD photodiodes", "Optical fibre", "WDM · EDFA · FTTH/PON"],
    implementation: [
      L("1 · Light–semiconductor interaction: wave and photon, photometry, spectrum, absorption and emission, photoelectric effects.", "1 · Interaction lumière–semi-conducteur : onde et photon, photométrie, spectre, absorption et émission, effets photoélectriques."),
      L("2 · Electronic and optical properties of semiconductors: energy bands, direct and indirect gap, doping, recombination.", "2 · Propriétés électroniques et optiques des semi-conducteurs : bandes d'énergie, gap direct et indirect, dopage, recombinaisons."),
      L("3 · Light emitters (E/O): LED principle, I–V curve and spectrum; laser diodes, stimulated emission, threshold, FP, DFB, VCSEL.", "3 · Émetteurs de lumière (E/O) : principe de la LED, caractéristique I(V) et spectre ; diodes laser, émission stimulée, seuil, FP, DFB, VCSEL."),
      L("4 · Light detectors (O/E): photoresistor, PIN and avalanche photodiodes, phototransistor and other sensors.", "4 · Détecteurs de lumière (O/E) : photorésistance, photodiodes PIN et à avalanche, phototransistor et autres capteurs."),
      L("5 · Optical fibres: total internal reflection, modes, numerical aperture, attenuation, dispersion, non-linearities, connectors and losses, power budget.", "5 · Fibres optiques : réflexion totale, modes, ouverture numérique, atténuation, dispersion, non-linéarités, connectique et pertes, bilan de puissance."),
    ],
    results: [
      L("A complete 167-page support in five chapters, covering the module's official syllabus.", "Un support complet de 167 pages en cinq chapitres, couvrant le programme officiel du module."),
      L("Published under a CC BY-NC-ND 4.0 licence.", "Publié sous licence CC BY-NC-ND 4.0."),
    ],
    figures: [
      { src: "/images/optics/cover.webp", w: 1201, h: 675, alt: L("Cover of the optical transmission course", "Couverture du cours de transmission optique"), caption: L("Cover of the course support.", "Couverture du support de cours.") },
      { src: "/images/optics/chapters.webp", w: 1201, h: 675, alt: L("Slide presenting the five chapters of the course", "Diapositive présentant les cinq chapitres du cours"), caption: L("How the five chapters follow the transmission chain.", "Comment les cinq chapitres suivent la chaîne de transmission.") },
    ],
    lessons: [
      L("Writing for others forces precision: every simplification has to stay true to the physics.", "Écrire pour d'autres impose la précision : chaque simplification doit rester fidèle à la physique."),
      L("Organising a large technical document around one thread (the signal path) makes it readable.", "Organiser un long document technique autour d'un fil conducteur (le chemin du signal) le rend lisible."),
    ],
    limitations: [
      L("Theoretical and educational content: no laboratory measurements or field deployment are part of this work.", "Contenu théorique et pédagogique : ce travail ne comprend ni mesures en laboratoire ni déploiement sur le terrain."),
    ],
    skills: [
      L("Optoelectronic components", "Composants optoélectroniques"),
      L("Fibre propagation and link budgets", "Propagation sur fibre et bilans de liaison"),
      L("Technical writing and pedagogy", "Rédaction technique et pédagogie"),
    ],
    report: { published: false },
  },
  {
    slug: "massive-mimo-4g-5g",
    cover: "/images/covers/massive-mimo-4g-5g.webp",
    kind: "group",
    visual: "mimo",
    title: L("Massive MIMO and the transition from 4G to 5G", "Massive MIMO et passage de la 4G à la 5G"),
    short: L(
      "A Monte Carlo study comparing 4G MIMO and 5G Massive MIMO on spectral and energy efficiency, with MRT, ZF and MMSE.",
      "Une étude Monte-Carlo comparant le MIMO 4G et le Massive MIMO 5G en efficacité spectrale et énergétique, avec MRT, ZF et MMSE.",
    ),
    period: L("October 2026", "Octobre 2026"),
    context: L(
      "Research methodology module, Master IST · Group of 5 students, supervised by Prof. Fadoua Mansouri",
      "Module Méthodologie de la recherche scientifique, Master IST · Groupe de 5 étudiants, encadré par Pr. Fadoua Mansouri",
    ),
    nature: L(
      "Group research project based on numerical simulation (Python, Monte Carlo). My part: the overall planning and chapter 3, the methodology. Results are simulated on an idealised model, not measured on equipment.",
      "Projet de recherche en groupe fondé sur la simulation numérique (Python, Monte-Carlo). Ma part : la planification générale et le chapitre 3, la méthodologie. Les résultats sont simulés sur un modèle idéalisé, pas mesurés sur un équipement.",
    ),
    summary: L(
      "Research question: to what extent does Massive MIMO overcome the capacity and energy-efficiency limits of 4G? The group simulated an uplink with up to 256 antennas and tested three hypotheses; all three were confirmed, with nuances.",
      "Problématique : dans quelle mesure le Massive MIMO répond-il aux limites de capacité et d'efficacité énergétique de la 4G ? Le groupe a simulé une liaison montante jusqu'à 256 antennes et testé trois hypothèses ; les trois sont confirmées, avec des nuances.",
    ),
    metrics: [
      { value: "5", label: L("students; I planned the work and wrote the methodology", "étudiants ; j'ai planifié le travail et rédigé la méthodologie") },
      { value: "2 → 256", label: L("base-station antennas simulated", "antennes de station de base simulées") },
      { value: "×2.5–3", label: L("simulated SE vs 8×8 MIMO at 10 dB (K = 8)", "SE simulée vs MIMO 8×8 à 10 dB (K = 8)") },
      { value: "N* = 16", label: L("simulated energy-efficiency optimum (10 dB, K = 8)", "optimum simulé d'efficacité énergétique (10 dB, K = 8)") },
    ],
    background: [
      L(
        "4G MIMO (2×2 to 8×8) is limited in capacity, energy efficiency and inter-user interference. 5G NR uses Massive MIMO, with 64, 128, 256 or more antennas at the base station.",
        "Le MIMO 4G (2×2 à 8×8) est limité en capacité, en efficacité énergétique et par l'interférence entre utilisateurs. La 5G NR utilise le Massive MIMO, avec 64, 128, 256 antennes ou plus à la station de base.",
      ),
      L(
        "The literature review found few studies comparing both in one framework with spectral efficiency, energy efficiency and three precoders at once.",
        "La revue de littérature a montré peu d'études comparant les deux dans un même cadre, avec à la fois efficacité spectrale, efficacité énergétique et trois précodeurs.",
      ),
    ],
    objectives: [
      L("Compare spectral efficiency (bit/s/Hz) and energy efficiency (bit/J) of 4G MIMO and Massive MIMO.", "Comparer l'efficacité spectrale (bit/s/Hz) et énergétique (bit/J) du MIMO 4G et du Massive MIMO."),
      L("Compare MRT, ZF and MMSE.", "Comparer MRT, ZF et MMSE."),
      L("Test three hypotheses: SE grows with N; ZF/MMSE beat MRT under some SNR and load conditions; EE has an optimum in N.", "Tester trois hypothèses : la SE croît avec N ; ZF/MMSE dépassent MRT dans certaines conditions de SNR et de charge ; l'EE présente un optimum en N."),
    ],
    methodology: [
      L("Single-cell uplink: a base station with N antennas receives K single-antenna users over an i.i.d. Rayleigh channel, with perfect channel knowledge.", "Liaison montante mono-cellule : une station de base à N antennes reçoit K utilisateurs mono-antenne sur un canal de Rayleigh i.i.d., avec connaissance parfaite du canal."),
      L("Linear receivers MRC, ZF and MMSE (MRT, ZF, MMSE on the downlink); sum capacity as the sum of log2(1 + SINR) over users.", "Récepteurs linéaires MRC, ZF et MMSE (MRT, ZF, MMSE en liaison descendante) ; capacité somme comme somme des log2(1 + SINR) sur les utilisateurs."),
      L("Power model: P_TX/η + N·P_RF + P_BB with P_TX = 20 W, η = 0.39, P_RF = 0.2 W, P_BB = 5 W, and B = 20 MHz for energy efficiency. These values are the group's assumptions, not measurements.", "Modèle de puissance : P_TX/η + N·P_RF + P_BB avec P_TX = 20 W, η = 0,39, P_RF = 0,2 W, P_BB = 5 W, et B = 20 MHz pour l'efficacité énergétique. Ces valeurs sont des hypothèses du groupe, pas des mesures."),
      L("Simulator checked before use: Rayleigh generator on 200,000 coefficients (mean |h|² = 0.999, KS test p = 0.21), closed-form ZF/MMSE SINR against an explicit filter (gap ≈ 10⁻¹³), and a 2×2 case against theory.", "Simulateur contrôlé avant usage : générateur de Rayleigh sur 200 000 coefficients (moyenne de |h|² = 0,999, test KS p = 0,21), SINR ZF/MMSE en forme fermée contre un filtre explicite (écart ≈ 10⁻¹³), et cas 2×2 contre la théorie."),
    ],
    tools: ["Python 3.12", "NumPy", "SciPy", "Matplotlib", "Monte Carlo", "MRT · ZF · MMSE"],
    implementation: [
      L("Planned the work of the group of five and split the chapters.", "Planification du travail du groupe de cinq et répartition des chapitres."),
      L("Wrote chapter 3, the methodology: system model, SINR and capacity equations, energy model, simulation environment and the checks of the simulator.", "Rédaction du chapitre 3, la méthodologie : modèle système, équations de SINR et de capacité, modèle énergétique, environnement de simulation et contrôles du simulateur."),
      L("The other chapters (introduction, literature review, results, discussion) were written by my four classmates.", "Les autres chapitres (introduction, revue de littérature, résultats, discussion) ont été rédigés par mes quatre camarades."),
    ],
    results: [
      L("H1 confirmed, with nuance: at 10 dB and K = 8, SE grows from about 29 bit/s/Hz (8×8) to 73, 82 and 90 bit/s/Hz for N = 64, 128 and 256, with diminishing returns.", "H1 confirmée, avec nuance : à 10 dB et K = 8, la SE passe d'environ 29 bit/s/Hz (8×8) à 73, 82 et 90 bit/s/Hz pour N = 64, 128 et 256, avec des rendements décroissants."),
      L("H2 confirmed (N = 64, K = 8): MRT's SINR levels off near 10 dB while ZF/MMSE reach 47.5 dB at 30 dB SNR; ZF and MMSE overlap when N ≫ K.", "H2 confirmée (N = 64, K = 8) : le SINR du MRT plafonne vers 10 dB tandis que ZF/MMSE atteignent 47,5 dB à 30 dB de SNR ; ZF et MMSE se confondent quand N ≫ K."),
      L("H3 confirmed: energy efficiency peaks at N* = 16 (about 19.6 bit/J at 10 dB, K = 8), then falls as RF chains dominate consumption.", "H3 confirmée : l'efficacité énergétique culmine en N* = 16 (environ 19,6 bit/J à 10 dB, K = 8), puis baisse quand les chaînes RF dominent la consommation."),
    ],
    figures: [
      { src: "/images/mimo/flowchart.webp", w: 1001, h: 1210, alt: L("Flowchart of the Monte Carlo simulation", "Organigramme de la simulation Monte-Carlo"), caption: L("Flowchart of the Monte Carlo simulation, from channel draw to averaged SE and EE (report fig. 3.1, my chapter).", "Organigramme de la simulation Monte-Carlo, du tirage du canal aux moyennes de SE et d'EE (figure 3.1 du rapport, mon chapitre).") },
      { src: "/images/mimo/power-breakdown.webp", w: 1320, h: 760, alt: L("Total consumed power versus number of antennas", "Puissance totale consommée selon le nombre d'antennes"), caption: L("Power model: total consumption rises from 57 W (N = 2) to 107 W (N = 256) as RF chains add up (report fig. 3.5, my chapter; parameters are assumptions).", "Modèle de puissance : la consommation passe de 57 W (N = 2) à 107 W (N = 256) avec les chaînes RF (figure 3.5 du rapport, mon chapitre ; paramètres supposés).") },
      { src: "/images/mimo/se-massive-mimo.webp", w: 604, h: 456, alt: L("Simulated spectral efficiency versus SNR for N = 64, 128, 256", "Efficacité spectrale simulée selon le SNR pour N = 64, 128, 256"), caption: L("Simulated spectral efficiency versus SNR for Massive MIMO, N = 64, 128, 256 and K = 8 (report fig. 4.4, group results).", "Efficacité spectrale simulée selon le SNR pour le Massive MIMO, N = 64, 128, 256 et K = 8 (figure 4.4 du rapport, résultats du groupe).") },
      { src: "/images/mimo/ee-vs-n.webp", w: 604, h: 443, alt: L("Simulated energy efficiency versus number of antennas, optimum at N = 16", "Efficacité énergétique simulée selon le nombre d'antennes, optimum en N = 16"), caption: L("Simulated energy efficiency versus N at 10 dB, K = 8: optimum at N* = 16 (report fig. 4.9a, group results).", "Efficacité énergétique simulée selon N à 10 dB, K = 8 : optimum en N* = 16 (figure 4.9a du rapport, résultats du groupe).") },
    ],
    lessons: [
      L("Checking the simulator against theory before trusting it is what makes the later curves credible.", "Contrôler le simulateur contre la théorie avant de lui faire confiance, c'est ce qui rend les courbes suivantes crédibles."),
      L("Energy efficiency depends heavily on the power model: RF chains, not only radiated power, set the optimum.", "L'efficacité énergétique dépend fortement du modèle de puissance : ce sont les chaînes RF, pas seulement la puissance rayonnée, qui fixent l'optimum."),
      L("No single N maximises both capacity and energy efficiency: Massive MIMO has to be dimensioned, not maximised.", "Aucun N ne maximise à la fois la capacité et l'efficacité énergétique : le Massive MIMO se dimensionne, il ne se maximise pas."),
    ],
    limitations: [
      L("Idealised model: i.i.d. Rayleigh channel, perfect channel knowledge, single cell (no pilot contamination), Shannon capacity and uplink only.", "Modèle idéalisé : canal de Rayleigh i.i.d., connaissance parfaite du canal, mono-cellule (pas de contamination de pilotes), capacité de Shannon et liaison montante seulement."),
      L("Power parameters are assumptions and baseband power does not depend on N or K; N* = 16 is a qualitative trend, not an absolute value.", "Les paramètres de puissance sont des hypothèses et la puissance de bande de base ne dépend ni de N ni de K ; N* = 16 est une tendance qualitative, pas une valeur absolue."),
      L("Simulation only, on a coarse grid, without confidence intervals in the results; no experimental validation.", "Simulation seulement, sur une grille grossière, sans intervalles de confiance dans les résultats ; aucune validation expérimentale."),
    ],
    skills: [
      L("MIMO and Massive MIMO theory", "Théorie MIMO et Massive MIMO"),
      L("Monte Carlo simulation in Python", "Simulation Monte-Carlo en Python"),
      L("Research methodology", "Méthodologie de recherche"),
      L("Work planning in a team", "Planification du travail en équipe"),
    ],
    report: { published: false },
  },
  {
    slug: "matlab-simulink-transmission",
    kind: "lab",
    visual: "chain",
    title: L("Analogue and digital transmission chains in Simulink", "Chaînes de transmission analogique et numérique sous Simulink"),
    short: L(
      "AM and digital modulation chains simulated over a noisy AWGN channel.",
      "Chaînes AM et de modulations numériques simulées sur un canal bruité AWGN.",
    ),
    period: L("June – September 2026", "Juin – septembre 2026"),
    context: L("Lab work (TP), Master IST, Ibn Tofail University", "Travaux pratiques, Master IST, Université Ibn Tofail"),
    nature: L("Simulation lab work in MATLAB/Simulink.", "Travaux pratiques de simulation sous MATLAB/Simulink."),
    summary: L(
      "I modelled a complete AM chain (source, modulator, AWGN channel, envelope demodulator) and studied how the SNR and modulation index affect demodulation. Digital chains (OOK, BFSK, BPSK) were also simulated and compared on demodulation quality and spectral occupancy.",
      "J'ai modélisé une chaîne AM complète (source, modulateur, canal AWGN, démodulateur d'enveloppe) et étudié l'effet du SNR et de l'indice de modulation sur la démodulation. Des chaînes numériques (OOK, BFSK, BPSK) ont aussi été simulées et comparées en qualité de démodulation et en occupation spectrale.",
    ),
    metrics: [
      { value: "AWGN", label: L("noisy channel model", "modèle de canal bruité") },
      { value: "4", label: L("modulation indices compared (m = 0.25 to 1)", "indices de modulation comparés (m = 0,25 à 1)") },
      { value: "4", label: L("modulations: AM, OOK, BFSK, BPSK", "modulations : AM, OOK, BFSK, BPSK") },
    ],
    background: [
      L("Analogue AM remains in broadcasting and is the clearest way to see how additive noise degrades a signal.", "L'AM analogique reste présente en radiodiffusion et c'est la façon la plus claire de voir comment un bruit additif dégrade un signal."),
    ],
    objectives: [
      L("Model a full AM chain in Simulink.", "Modéliser une chaîne AM complète sous Simulink."),
      L("Introduce an AWGN channel and relate SNR to demodulation quality.", "Introduire un canal AWGN et relier le SNR à la qualité de démodulation."),
      L("Compare digital modulations on quality and bandwidth.", "Comparer des modulations numériques en qualité et en bande passante."),
    ],
    methodology: [
      L("Message: 1 kHz sine; carrier: 10 kHz; modulation index m ∈ {0.25, 0.5, 0.75, 1}.", "Message : sinus à 1 kHz ; porteuse : 10 kHz ; indice m ∈ {0,25 ; 0,5 ; 0,75 ; 1}."),
      L("AWGN channel with a variable SNR; envelope detection (absolute value + 3 kHz low-pass filter).", "Canal AWGN à SNR variable ; détection d'enveloppe (valeur absolue + filtre passe-bas à 3 kHz)."),
      L("Observation with scopes and a spectrum analyser.", "Observation avec des oscilloscopes et un analyseur de spectre."),
    ],
    tools: ["MATLAB", "Simulink", "AWGN", "AM", "OOK", "BFSK", "BPSK"],
    implementation: [
      L("Built the source → modulator → channel → demodulator → display chain block by block.", "Construction de la chaîne source → modulateur → canal → démodulateur → affichage, bloc par bloc."),
      L("Swept the SNR and the modulation index and compared the demodulated signals.", "Balayage du SNR et de l'indice de modulation, et comparaison des signaux démodulés."),
    ],
    results: [
      L("Demodulation quality follows the SNR as AWGN theory predicts; low SNR makes the message unrecognisable.", "La qualité de démodulation suit le SNR comme le prévoit la théorie du canal AWGN ; à faible SNR, le message devient méconnaissable."),
      L("Envelope detection adds rectification distortion that coherent demodulation would avoid.", "La détection d'enveloppe ajoute une distorsion de redressement qu'une démodulation cohérente éviterait."),
    ],
    figures: [
      { src: "/images/simulink/am-chain.webp", w: 1600, h: 901, alt: L("Block diagram of the AM transmission chain with AWGN noise", "Schéma-bloc de la chaîne de transmission AM avec bruit AWGN"), caption: L("AM chain studied in the lab: source, modulator, AWGN channel, demodulator, with scope and spectrum analyser probes (lab presentation, slide 7).", "Chaîne AM étudiée en TP : source, modulateur, canal AWGN, démodulateur, avec points de mesure oscilloscope et analyseur de spectre (présentation du TP, diapositive 7).") },
      { src: "/images/simulink/model.webp", w: 550, h: 316, alt: L("Simulink model with four modulation chains over AWGN channels", "Modèle Simulink avec quatre chaînes de modulation sur canaux AWGN"), caption: L("Simulink model from the lab presentation (slide 7): DSB-AM, SSB-AM, FM and PM chains, each through its own AWGN channel.", "Modèle Simulink de la présentation du TP (diapositive 7) : chaînes DSB-AM, SSB-AM, FM et PM, chacune à travers son propre canal AWGN.") },
    ],
    lessons: [
      L("Simulation makes the link between SNR and signal quality visible before working on real hardware.", "La simulation rend visible le lien entre SNR et qualité du signal avant de passer au matériel réel."),
    ],
    limitations: [
      L("AWGN only: no fading (Rayleigh) or multipath.", "Canal AWGN uniquement : ni évanouissement (Rayleigh) ni multitrajets."),
      L("Not validated on real hardware (an SDR would be the next step).", "Non validé sur matériel réel (une SDR serait l'étape suivante)."),
    ],
    skills: [
      L("Modulation and demodulation", "Modulation et démodulation"),
      L("Noise and SNR analysis", "Analyse du bruit et du SNR"),
      L("MATLAB/Simulink modelling", "Modélisation MATLAB/Simulink"),
    ],
    report: { published: false },
  },
  {
    slug: "connected-weather-station",
    cover: "/images/covers/connected-weather-station.webp",
    kind: "bachelor",
    visual: "weather",
    title: L("Connected weather station", "Station météo connectée"),
    short: L(
      "An ESP32 weather station with five sensors, modelled and simulated in Proteus.",
      "Une station météo ESP32 à cinq capteurs, modélisée et simulée sous Proteus.",
    ),
    period: L("March – June 2025", "Mars – juin 2025"),
    context: L(
      "Bachelor's final project, Faculty of Sciences of Rabat, STCE team with the LCS laboratory · Supervised by Prof. Mustapha Rouchdi · Grade: Très Bien",
      "PFE de Licence, Faculté des Sciences de Rabat, équipe STCE avec le laboratoire LCS · Encadré par Pr. Mustapha Rouchdi · Mention Très Bien",
    ),
    nature: L(
      "Academic modelling and simulation project; sensor tests were run in simulation, not on a field prototype.",
      "Projet académique de modélisation et de simulation ; les tests de capteurs ont été faits en simulation, pas sur un prototype de terrain.",
    ),
    summary: L(
      "I modelled an autonomous embedded station measuring temperature, humidity, pressure, wind speed and direction, and rainfall, built around an ESP32 with Wi-Fi/MQTT transmission to a visualisation platform.",
      "J'ai modélisé une station embarquée autonome mesurant température, humidité, pression, vitesse et direction du vent, et pluviométrie, construite autour d'un ESP32 avec transmission Wi-Fi/MQTT vers une plateforme de visualisation.",
    ),
    metrics: [
      { value: "5", label: L("sensors: DHT22, BMP180, anemometer, wind vane, rain gauge", "capteurs : DHT22, BMP180, anémomètre, girouette, pluviomètre") },
      { value: "ESP32", label: L("microcontroller with Wi-Fi", "microcontrôleur avec Wi-Fi") },
      { value: "Très Bien", label: L("final grade (highest)", "mention obtenue") },
    ],
    background: [
      L("Weather data matter for agriculture, meteorology and renewable energy, but many stations are costly, power-hungry or hard to maintain.", "Les données météo comptent pour l'agriculture, la météorologie et les énergies renouvelables, mais beaucoup de stations sont coûteuses, gourmandes en énergie ou difficiles à entretenir."),
    ],
    objectives: [
      L("Design a reliable, low-power and affordable station.", "Concevoir une station fiable, économe en énergie et abordable."),
      L("Transmit measurements wirelessly to a visualisation platform or cloud server.", "Transmettre les mesures sans fil vers une plateforme de visualisation ou un serveur cloud."),
    ],
    methodology: [
      L("Data flow in four steps: acquisition by the sensors, processing on the ESP32, transmission, visualisation.", "Flux de données en quatre étapes : acquisition par les capteurs, traitement sur l'ESP32, transmission, visualisation."),
      L("Wiring and simulation in Proteus ISIS; program written for the ESP32 with the sensor libraries.", "Câblage et simulation sous Proteus ISIS ; programme écrit pour l'ESP32 avec les bibliothèques des capteurs."),
      L("Choice of Wi-Fi with MQTT for transmission.", "Choix du Wi-Fi avec MQTT pour la transmission."),
    ],
    tools: ["ESP32", "Proteus ISIS", "Arduino IDE", "DHT22", "BMP180", "I2C", "Wi-Fi", "MQTT"],
    implementation: [
      L("DHT22 on a digital pin; BMP180 and an I2C LCD sharing the SDA/SCL bus; anemometer, wind vane and rain gauge on dedicated inputs with pull-up resistors.", "DHT22 sur une entrée numérique ; BMP180 et écran LCD I2C partageant le bus SDA/SCL ; anémomètre, girouette et pluviomètre sur des entrées dédiées avec résistances de tirage."),
      L("Wind vane characterised position by position (8 directions) through its voltage-divider output.", "Girouette caractérisée position par position (8 directions) grâce à sa sortie en pont diviseur."),
      L("Calibration procedure defined for each sensor (anemometer conversion factor, rain-gauge volume per tip).", "Procédure d'étalonnage définie pour chaque capteur (facteur de conversion de l'anémomètre, volume par basculement du pluviomètre)."),
    ],
    results: [
      L("A complete simulated architecture and program, validated in simulation and ready for prototyping.", "Une architecture et un programme complets, validés en simulation et prêts pour le prototypage."),
      L("Final grade: Très Bien.", "Mention obtenue : Très Bien."),
    ],
    figures: [
      { src: "/images/weather/flowchart.webp", w: 929, h: 821, alt: L("Flowchart of the weather station: five sensors, ESP32, visualisation platform", "Organigramme de la station météo : cinq capteurs, ESP32, plateforme de visualisation"), caption: L("Flowchart of the station: the five sensors are read by the ESP32, which sends the data to the visualisation platform (report figure III-2).", "Organigramme de la station : les cinq capteurs sont lus par l'ESP32, qui envoie les données vers la plateforme de visualisation (figure III-2 du rapport).") },
      { src: "/images/weather/program-start.webp", w: 824, h: 744, alt: L("Beginning of the ESP32 program: libraries, sensor configuration and pins", "Début du programme ESP32 : bibliothèques, configuration des capteurs et broches"), caption: L("Start of the ESP32 program: DHT22, BMP180 and I2C LCD libraries, sensor pins and interrupt counters for the anemometer and rain gauge.", "Début du programme ESP32 : bibliothèques DHT22, BMP180 et LCD I2C, broches des capteurs et compteurs d'interruption pour l'anémomètre et le pluviomètre.") },
      { src: "/images/weather/proteus-schematic.webp", w: 743, h: 467, alt: L("Proteus wiring schematic of the weather station", "Schéma de câblage Proteus de la station météo"), caption: L("Wiring of the station in Proteus.", "Câblage de la station sous Proteus.") },
    ],
    lessons: [
      L("Every sensor needs its own calibration before its data can be trusted.", "Chaque capteur doit être étalonné avant qu'on puisse se fier à ses données."),
    ],
    limitations: [
      L("Validated in simulation only; transmission range in obstructed areas and fine calibration remain to be tested on a real prototype.", "Validé en simulation uniquement ; la portée en milieu obstrué et l'étalonnage fin restent à tester sur un vrai prototype."),
    ],
    skills: [
      L("Embedded systems (ESP32)", "Systèmes embarqués (ESP32)"),
      L("Sensors and data acquisition", "Capteurs et acquisition de données"),
      L("IoT communication (Wi-Fi, MQTT)", "Communication IoT (Wi-Fi, MQTT)"),
    ],
    report: { published: false },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** French labels for the tool chips that are English words (product names stay as they are). */
const toolFr: Record<string, string> = {
  "Carrier aggregation": "Agrégation de porteuses",
  "Handover KPIs": "KPI de handover",
  "ETCS Level 2": "ETCS niveau 2",
  "LaTeX / slides": "LaTeX / diapositives",
  Optoelectronics: "Optoélectronique",
  Semiconductors: "Semi-conducteurs",
  "LED and laser diodes": "LED et diodes laser",
  "PIN / APD photodiodes": "Photodiodes PIN / APD",
  "Optical fibre": "Fibre optique",
  "Monte Carlo": "Monte-Carlo",
};
export const toolLabel = (x: string, lang: "en" | "fr") => (lang === "fr" ? toolFr[x] ?? x : x);
