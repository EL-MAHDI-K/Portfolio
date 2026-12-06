import type { L } from "@/lib/i18n";

const L = (en: string, fr: string): L => ({ en, fr });

/** Interface strings. Long-form content lives in the other content files. */
export const ui = {
  nav: {
    home: L("Home", "Accueil"),
    about: L("About", "À propos"),
    experience: L("Experience", "Expérience"),
    projects: L("Projects", "Projets"),
    skills: L("Skills", "Compétences"),
    education: L("Education", "Formation"),
    contact: L("Contact", "Contact"),
    menu: L("Menu", "Menu"),
    close: L("Close", "Fermer"),
    skip: L("Skip to content", "Aller au contenu"),
    langLabel: L("Version française", "English version"),
  },
  cta: {
    explore: L("Explore my work", "Découvrir mes travaux"),
    cv: L("Download my CV", "Télécharger mon CV"),
    cvOther: L("CV in French", "CV en anglais"),
    contact: L("Contact me", "Me contacter"),
    linkedin: L("LinkedIn", "LinkedIn"),
    readCase: L("Read the case study", "Lire l'étude de cas"),
    allProjects: L("All projects", "Tous les projets"),
    report: L("View the PDF report", "Voir le rapport PDF"),
    reportOnRequest: L("Full report available on request.", "Rapport complet disponible sur demande."),
    reportConfidential: L("The internship report is confidential (ONCF) and is not shared.", "Le rapport de stage est confidentiel (ONCF) et n'est pas diffusé."),
    next: L("Next project", "Projet suivant"),
    prev: L("Previous project", "Projet précédent"),
  },
  home: {
    intro: L(
      "I am a final-year Master's student in Telecommunications Systems Engineering at Ibn Tofail University. I like problems where radio data has to explain something: why a train loses its link, why a city-centre network is limited by interference rather than coverage.",
      "Je suis étudiant en dernière année du Master Ingénierie des Systèmes de Télécommunications à l'Université Ibn Tofail. J'aime les problèmes où les données radio doivent expliquer quelque chose : pourquoi un train perd sa liaison, pourquoi un réseau de centre-ville est limité par l'interférence plutôt que par la couverture.",
    ),
    glanceTitle: L("The profile in thirty seconds", "Le profil en trente secondes"),
    glance: [
      { k: L("Studying", "Formation"), v: L("Master's in Telecommunications Systems Engineering, Ibn Tofail University, Kénitra (2025–2027).", "Master Ingénierie des Systèmes de Télécommunications, Université Ibn Tofail, Kénitra (2025–2027).") },
      { k: L("Field experience", "Terrain"), v: L("GSM-R radio optimisation internship at ONCF on the Kénitra–Tangier high-speed line.", "Stage d'optimisation radio GSM-R à l'ONCF sur la LGV Kénitra–Tanger.") },
      { k: L("Strongest project", "Projet phare"), v: L("LTE-Advanced planning of two Tangier areas in Atoll, from link budgets to 21 predictions.", "Planification LTE-Advanced de deux zones de Tanger sous Atoll, des bilans de liaison à 21 prédictions.") },
      { k: L("Looking for", "Recherche"), v: L("A 5–6 month PFE from February 2027 in RAN, RF, radio planning, optical or IP networks, in France or Morocco.", "Un PFE de 5 à 6 mois dès février 2027 en RAN, RF, planification radio, réseaux optiques ou IP, en France ou au Maroc.") },
    ],
    featured: L("Selected work", "Travaux choisis"),
    featuredIntro: L(
      "Each project has its own case study: the problem, the method, what I actually did, the results and their limits.",
      "Chaque projet a son étude de cas : le problème, la méthode, ce que j'ai réellement fait, les résultats et leurs limites.",
    ),
    more: L("More projects", "Autres projets"),
    closing: L("Recruiting a telecom intern for 2027?", "Vous recrutez un stagiaire télécom pour 2027 ?"),
    closingText: L(
      "I am available for 5 to 6 months from February 2027, in France or Morocco. The quickest way to reach me is by email or LinkedIn.",
      "Je suis disponible 5 à 6 mois à partir de février 2027, en France ou au Maroc. Le plus rapide pour me joindre : l'email ou LinkedIn.",
    ),
  },
  about: {
    title: L("About", "À propos"),
    lead: L(
      "An engineering student who learned telecommunications from both ends: the physics of a photon and the logs of a live railway network.",
      "Un étudiant ingénieur qui a appris les télécommunications par les deux bouts : la physique du photon et les journaux d'un réseau ferroviaire en exploitation.",
    ),
    body: [
      L(
        "I started with a Bachelor's in Physical Sciences at Mohammed V University in Rabat, in the computer science, electronics and automation track. My final project, a connected weather station built around an ESP32, was my first real contact with embedded systems and wireless communication.",
        "J'ai commencé par une Licence SMP à l'Université Mohammed V de Rabat, parcours informatique, électronique et automatique. Mon PFE, une station météo connectée autour d'un ESP32, a été mon premier vrai contact avec l'embarqué et les communications sans fil.",
      ),
      L(
        "I then joined the Master's in Telecommunications Systems Engineering at Ibn Tofail University in Kénitra, a programme specialised in telecom: signal processing, antennas and propagation, optical telecommunications, then mobile networks, channel coding, RF circuits and machine learning for telecom.",
        "J'ai ensuite intégré le Master Ingénierie des Systèmes de Télécommunications de l'Université Ibn Tofail à Kénitra, un master spécialisé : traitement du signal, antennes et propagation, télécoms optiques, puis réseaux mobiles, codage canal, circuits RF et machine learning pour les télécoms.",
      ),
      L(
        "In the summer of 2026, my internship at ONCF put me in front of real GSM-R data from the Kénitra–Tangier high-speed line. The reported problem was not where the drivers had placed it, and finding that out taught me more about method than any course.",
        "À l'été 2026, mon stage à l'ONCF m'a mis face aux données GSM-R réelles de la LGV Kénitra–Tanger. Le problème signalé n'était pas là où les conducteurs l'avaient situé, et le découvrir m'a appris plus sur la méthode que n'importe quel cours.",
      ),
      L(
        "Since then I have planned an LTE-Advanced network for two areas of Tangier on my own, and written a 167-page course on optical transmission. What interests me now is the radio access network and the infrastructure behind it, as networks move to 5G and use more data-driven optimisation.",
        "Depuis, j'ai planifié seul un réseau LTE-Advanced sur deux zones de Tanger et rédigé un cours de 167 pages sur la transmission optique. Ce qui m'intéresse aujourd'hui, c'est le réseau d'accès radio et l'infrastructure qui le porte, à l'heure où les réseaux passent à la 5G et s'optimisent de plus en plus à partir des données.",
      ),
    ],
    interestsTitle: L("What I want to work on", "Ce sur quoi je veux travailler"),
    interests: [
      L("Radio network planning and optimisation (LTE, 5G NR)", "Planification et optimisation radio (LTE, 5G NR)"),
      L("RAN performance analysis and KPIs", "Analyse de performance RAN et KPI"),
      L("Railway communications (GSM-R, and FRMCS next)", "Communications ferroviaires (GSM-R, puis FRMCS)"),
      L("Optical transport and fibre networks", "Transport optique et réseaux fibre"),
      L("Machine learning applied to network data", "Machine learning appliqué aux données réseau"),
    ],
    pathTitle: L("Path", "Parcours"),
  },
  experience: {
    title: L("Professional experience", "Expérience professionnelle"),
    lead: L(
      "One internship so far, on a live operational network. Figures shown here are aggregates already stated in my CV; cell, beacon and position identifiers stay confidential.",
      "Un stage à ce jour, sur un réseau en exploitation. Les chiffres présentés sont des agrégats déjà indiqués dans mon CV ; les identifiants de cellules, de balises et de positions restent confidentiels.",
    ),
    role: L("Intern, GSM-R radio optimisation", "Stagiaire, optimisation radio GSM-R"),
    corridorTitle: L("Where the problem was reported, and where the data pointed", "Où le problème était signalé, et où les données ont mené"),
    corridorNote: L(
      "Schematic view of GSM-R sites 1 to 6 on the Kénitra–Tangier corridor (not to scale).",
      "Vue schématique des sites GSM-R 1 à 6 du corridor Kénitra–Tanger (pas à l'échelle).",
    ),
    reported: L("Reported by drivers", "Signalé par les conducteurs"),
    found: L("Found in the data", "Trouvé dans les données"),
    hoReported: L("0.036% handover failure", "0,036 % d'échec de handover"),
    hoFound: L("9.4–15.5% handover failure", "9,4 à 15,5 % d'échec de handover"),
    audit: L("Six-axis audit of the Site 5–6 boundary", "Audit de la frontière Site 5–6 sur six axes"),
    axes: [L("Signal level (RxLev)", "Niveau (RxLev)"), L("Signal quality (RxQual)", "Qualité (RxQual)"), L("Interference", "Interférences"), L("UL/DL balance", "Équilibre UL/DL"), L("Timing Advance", "Timing Advance"), L("Handover", "Handover")],
    compliant: L("Compliant", "Conforme"),
    method: L("Analysis workflow", "Démarche d'analyse"),
    workflow: [L("Raw QATS data", "Données QATS brutes"), L("Zone filter", "Filtrage de la zone"), L("Al Boraq filter", "Filtrage Al Boraq"), L("Radio KPIs", "KPI radio"), L("Handover", "Handover"), L("ETCS events", "Événements ETCS"), L("Causes and actions", "Causes et actions")],
  },
  projects: {
    title: L("Technical projects", "Projets techniques"),
    lead: L(
      "Six projects, from an operator internship to academic simulations. Each one says what kind of work it was and what I did myself.",
      "Six projets, d'un stage en entreprise à des simulations académiques. Chacun précise la nature du travail et ce que j'ai fait moi-même.",
    ),
  },
  caseStudy: {
    background: L("Background", "Contexte"),
    objectives: L("Objectives", "Objectifs"),
    methodology: L("Methodology", "Méthodologie"),
    tools: L("Tools and technologies", "Outils et technologies"),
    implementation: L("What I did", "Ce que j'ai réalisé"),
    results: L("Results", "Résultats"),
    figures: L("Figures from the project", "Figures du projet"),
    lessons: L("What I learned", "Ce que j'en retiens"),
    limitations: L("Limitations", "Limites"),
    skills: L("Skills demonstrated", "Compétences mobilisées"),
    onThisPage: L("On this page", "Sur cette page"),
    nature: L("Nature of the work", "Nature du travail"),
  },
  skills: {
    title: L("Technical skills", "Compétences techniques"),
    lead: L(
      "No percentages. Each skill says whether I used it in practice, studied it, or am learning it now, and where.",
      "Pas de pourcentages. Chaque compétence indique si je l'ai pratiquée, étudiée ou si je l'apprends en ce moment, et où.",
    ),
  },
  education: {
    title: L("Education & certifications", "Formation & certifications"),
    lead: L(
      "A specialised telecommunications Master's after a Bachelor's in physical sciences.",
      "Un Master spécialisé en télécommunications après une Licence en sciences physiques.",
    ),
    degrees: L("Degrees", "Diplômes"),
    curriculum: L("Master's curriculum", "Programme du Master"),
    grade: L("Semester average", "Moyenne du semestre"),
    inProgress: L("In progress", "En cours"),
    certs: L("Certifications", "Certifications"),
    certsNote: L("Currently preparing two certifications; none is obtained yet.", "Je prépare actuellement deux certifications ; aucune n'est encore obtenue."),
    languages: L("Languages", "Langues"),
  },
  contact: {
    title: L("Contact", "Contact"),
    lead: L(
      "For a PFE internship from February 2027, or a question about one of my projects.",
      "Pour un stage PFE à partir de février 2027, ou une question sur l'un de mes projets.",
    ),
    email: L("Email", "Email"),
    phone: L("Phone", "Téléphone"),
    location: L("Location", "Localisation"),
    availability: L("Availability", "Disponibilité"),
    formTitle: L("Write to me", "M'écrire"),
    name: L("Your name", "Votre nom"),
    company: L("Company (optional)", "Entreprise (facultatif)"),
    yourEmail: L("Your email", "Votre email"),
    message: L("Message", "Message"),
    send: L("Open in my email app", "Ouvrir dans ma messagerie"),
    formNote: L(
      "This form prepares the email in your own email application; nothing is stored on this site.",
      "Ce formulaire prépare l'email dans votre propre messagerie ; rien n'est enregistré sur ce site.",
    ),
    copy: L("Copy email", "Copier l'email"),
    copied: L("Copied", "Copié"),
    required: L("Please fill in your name, email and message.", "Merci de renseigner votre nom, votre email et votre message."),
    subject: L("PFE 2027 – contact from your portfolio", "PFE 2027 – contact depuis votre portfolio"),
  },
  footer: {
    rights: L("Telecommunications engineering portfolio", "Portfolio d'ingénierie des télécommunications"),
  },
};
