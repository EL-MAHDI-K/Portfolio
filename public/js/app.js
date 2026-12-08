/* El Mahdi Kechbal · portfolio
   Separate pages (clean URLs /en/… /fr/… on the website, hash routes in the stand-alone prototype), photo headers with a grid of "carreaux", paper-white content,
   and the motion system of v1: intro, page wipe, reveals, counters, magnetic buttons, cursor, live diagrams. No libraries. */
(function () {
  'use strict';
  var D = window.DATA;
  var root = document.documentElement;
  var MO = root.classList.contains('mo');
  var FINE = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var LIVE = 'https://elmahdi-kechbal.vercel.app';
  var lang = 'fr';
  try { var saved = localStorage.getItem('emk-lang'); if (saved === 'en' || saved === 'fr') lang = saved; } catch (e) {}
  /* PATHS: served as a website with clean URLs (/en/about, /fr/projects/…); otherwise hash routes (#a-propos). */
  var PATHS = /^\/(en|fr)(\/|$)/.test(location.pathname);
  if (PATHS) lang = location.pathname.slice(1, 3);

  /* ---------------- helpers ---------------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function T(x) { if (x == null) return ''; if (typeof x === 'string') return x; return x[lang] != null ? x[lang] : x.en; }
  function t(x) { return esc(T(x)); }
  function F(fr, en) { return { fr: fr, en: en }; }
  function num(v) {
    v = String(v);
    if (lang === 'en') return v;
    return v.replace(/(\d),(\d{3})/g, '$1 $2').replace(/(\d)\.(\d)/g, '$1,$2').replace(/(\d)%/g, '$1 %');
  }
  function fmt(n, dec) { return num(n.toFixed(dec)); }
  var WAVE = '<svg viewBox="0 0 34 12" aria-hidden="true"><path d="M1 6c3-6 6-6 8 0s5 6 8 0 5-6 8 0 5 6 8 0" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  function ch(n, label) { return '<p class="ch">' + WAVE + '<span>' + esc(n) + '</span><b>' + esc(label) + '</b></p>'; }
  function split(text) {
    return String(text).split(/\s+/).filter(Boolean).map(function (w, i) { return '<span class="wd"><span style="--i:' + i + '">' + esc(w) + '</span></span>'; }).join(' ');
  }
  function list(items) { return '<ul>' + items.map(function (x) { return '<li>' + t(x) + '</li>'; }).join('') + '</ul>'; }
  function cvUrl(l) { return (PATHS ? '' : LIVE) + D.profile.cv[l].file; }
  function bySlug(s) { for (var i = 0; i < D.projects.length; i++) if (D.projects[i].slug === s) return D.projects[i]; return null; }
  function pic(name, pos) { return '<picture><source media="(max-width:760px)" srcset="/images/bg/' + name + '-m.webp"><img src="/images/bg/' + name + '.webp" alt="" decoding="async"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></picture>'; }
  var ui = D.ui;

  /* ---------------- interface strings written for this prototype ---------------- */
  var U = {
    skip: F('Aller au contenu', 'Skip to content'),
    focus: [F('Réseaux mobiles', 'Mobile Networks'), F('RF/RAN', 'RF/RAN'), F('LTE & 5G NR', 'LTE & 5G NR'), F('Réseaux IP & optiques', 'IP & Optical Networks')],
    geo: F('f₀ = Salé, Maroc · 34.04°N 6.80°W', 'f₀ = Salé, Morocco · 34.04°N 6.80°W'),
    emitter: F('émetteur', 'transmitter'),
    scroll: F('Défiler', 'Scroll'),
    apCap: F('Diagramme de rayonnement calculé en direct. Un site tri-sectoriel : le secteur face à votre curseur oriente électroniquement son faisceau (N antennes espacées de λ/2, ±60°). C’est la formation de faisceau, au cœur de mon projet Massive MIMO.',
      'A radiation pattern computed live. A three-sector site: the sector facing your cursor steers its beam electronically (N antennas spaced λ/2, ±60°). This is beamforming, the idea at the heart of my Massive MIMO project.'),
    apTouch: F('Touchez le diagramme pour orienter le faisceau.', 'Tap the diagram to steer the beam.'),
    antennas: F('Antennes', 'Antennas'),
    words: F('En quelques mots', 'In my words'),
    aboutT: F('Les télécoms, du photon au train.', 'Telecom, from the photon to the train.'),
    projT: F('Six canaux, six supports.', 'Six channels, six media.'),
    skT: F('Ce que je sais capter.', 'What I can tune into.'),
    edT: F('La formation derrière le signal.', 'The training behind the signal.'),
    coT: F('Ouvrir un canal.', 'Open a channel.'),
    specT: F('Lire la fiche avant le signal.', 'Read the spec before the signal.'),
    exploreT: F('Explorer le portfolio', 'Explore the portfolio'),
    pagesDesc: {
      'a-propos': F('Parcours, portrait et ce sur quoi je veux travailler.', 'Path, portrait and what I want to work on.'),
      experience: F('Stage GSM-R à l’ONCF : l’enquête en quatre actes.', 'GSM-R internship at ONCF: the investigation in four acts.'),
      projets: F('Cinq projets, chacun avec sa démonstration interactive.', 'Five projects, each with its own interactive demo.'),
      competences: F('Ce que j’ai pratiqué, étudié, ou que j’apprends.', 'What I have practised, studied, or am learning.'),
      formation: F('Master IST, Licence SMP, certifications en préparation.', 'Master IST, Bachelor SMP, certifications in progress.'),
      contact: F('Email, LinkedIn, CV et formulaire.', 'Email, LinkedIn, CV and a form.')
    },
    railK: F('Radio ferroviaire · stage', 'Rail radio · internship'),
    railT: F('Signalé aux sites 5–6. Trouvé au site 2.', 'Reported at sites 5–6. Found at site 2.'),
    company: F('Entreprise', 'Company'), period: F('Période', 'Period'), type: F('Type', 'Type'),
    companyV: F('ONCF · Service Optimisation Réseaux, Rabat', 'ONCF · Network Optimisation Department, Rabat'),
    typeV: F('Stage de fin d’année (PFA)', 'Year-end engineering internship (PFA)'),
    story: F('L’enquête en quatre actes', 'The investigation in four acts'),
    corTitle: F('Corridor GSM-R Tanger – Kénitra', 'GSM-R corridor, Tangier – Kénitra'),
    acts: [F('Le signalement', 'The report'), F('L’audit', 'The audit'), F('Le basculement', 'The turn'), F('Le vrai coupable', 'The real culprit')],
    act: F('Acte', 'Act'),
    ctx: function (o) {
      return F('À l’échelle du réseau, les transactions ETCS échouaient dans ' + num(o.etcsFail.toFixed(2)) + ' % des cas, contre ' + num(o.voiceFail.toFixed(0)) + ' % pour les appels vocaux ordinaires (MOC). Une moyenne basse, mais une moyenne peut masquer un point noir local : c’était la question à trancher.',
        'Network-wide, ETCS transactions failed ' + o.etcsFail.toFixed(2) + '% of the time, against ' + o.voiceFail.toFixed(0) + '% for ordinary voice calls (MOC). A low average, but an average can hide one local black spot: that was the question to settle.');
    },
    measured: F('plage mesurée', 'measured range'), alert: F('zone d’alerte', 'alert zone'),
    gaugeNote: F('Chaque barre a sa propre échelle. Seuils : ordres de grandeur usuels du GSM-R, non validés par l’ONCF.', 'Each bar has its own scale. Thresholds: usual GSM-R orders of magnitude, not validated by ONCF.'),
    failure: F('échec', 'failure'), failures: F('échec', 'failures'),
    ddlTitle: F('Où se terminaient les 209 DDL2', 'Where the 209 DDL2 ended'),
    eventTitle: F('Un événement DDL2 type, reconstitué', 'One typical DDL2 event, reconstructed'),
    s1: F('Juin – juillet 2026 : coupures signalées entre les sites 5 et 6.', 'June – July 2026: disconnections reported between sites 5 and 6.'),
    s2: F('Frontière 5–6 auditée sur six axes (20 mai – 15 août 2026) : conforme.', 'Site 5–6 boundary audited on six axes (20 May – 15 Aug 2026): compliant.'),
    s3: F('209 DDL2 : groupes A et B au Site 2, le reste dispersé. Positions schématiques.', '209 DDL2: groups A and B at Site 2, the rest dispersed. Schematic positions.'),
    s4: F('Échec de handover min–max par site, 6–15 août 2026 : le Site 2–3 ressort.', 'Handover failure min–max per site, 6–15 Aug 2026: Site 2–3 stands out.'),
    reported: F('signalé', 'reported'), compliant: F('conforme · 6 axes', 'compliant · 6 axes'), found: F('trouvé', 'found'),
    dispersed: F('dispersés', 'dispersed'), groupA: F('groupe A', 'group A'), groupB: F('groupe B', 'group B'),
    schematic: F('Schéma, pas à l’échelle. Identifiants de cellules, de balises et de positions retirés.', 'Schematic, not to scale. Cell, beacon and position identifiers removed.'),
    also: F('Aussi sur le terrain', 'Also on site'),
    confT: F('Confidentialité', 'Confidentiality'),
    seeXp: F('voir l’expérience', 'see experience'),
    explore: F('Explorer', 'Explore'), zoom: F('Agrandir', 'Enlarge'), close: F('Fermer', 'Close'), prev: F('Précédente', 'Previous'), next: F('Suivante', 'Next'),
    open: F('Ouvrir', 'Open'),
    pred: F('Prédictions Atoll 3.3.0 · pas des mesures', 'Atoll 3.3.0 predictions · not measurements'),
    indicator: F('Indicateur', 'Indicator'),
    zoneA: F('Zone A · centre-ville', 'Zone A · city centre'), zoneB: F('Zone B · port Tanger Med', 'Zone B · Tanger Med port'),
    scopeT: F('Oscilloscope de la chaîne', 'Chain oscilloscope'),
    scopeNote: F('Illustration calculée dans le navigateur à partir des paramètres du TP, pas une capture du TP.', 'Illustration computed in the browser from the lab parameters, not a capture from the lab.'),
    modulation: F('Modulation', 'Modulation'), index: F('Indice m', 'Index m'),
    traces: [F('1 · message', '1 · message'), F('2 · signal modulé', '2 · modulated signal'), F('3 · après canal AWGN', '3 · after AWGN channel'), F('4 · démodulé', '4 · demodulated')],
    bits: F('bits', 'bits'), errors: F('Erreurs', 'Errors'),
    mimoT: F('Efficacité spectrale simulée · 10 dB, K = 8', 'Simulated spectral efficiency · 10 dB, K = 8'),
    mimoNote: F('Résultats simulés du groupe sur un modèle idéalisé (liaison montante, Rayleigh i.i.d.). Valeurs du rapport.', 'Group results simulated on an idealised model (uplink, i.i.d. Rayleigh). Values from the report.'),
    eeL: F('optimum simulé d’efficacité énergétique, environ 19,6 bit/J à 10 dB, K = 8 : au-delà, les chaînes RF dominent la consommation.', 'simulated energy-efficiency optimum, about 19.6 bit/J at 10 dB, K = 8: beyond it, RF chains dominate consumption.'),
    users: F('K = 8 utilisateurs', 'K = 8 users'),
    wxT: F('Flux de données de la station', 'Station data flow'),
    wxHint: F('Choisissez un élément pour voir son interface.', 'Pick an element to see its interface.'),
    fibT: F('La chaîne optique, chapitre par chapitre', 'The optical chain, chapter by chapter'),
    fibNote: F('Fibre à saut d’indice : la lumière reste dans le cœur par réflexion totale interne.', 'Step-index fibre: light stays in the core by total internal reflection.'),
    demo: F('Démonstration interactive', 'Interactive demo'),
    projects: F('Projets', 'Projects'),
    all: F('Tout', 'All'),
    sources: F('Où je les ai utilisées', 'Where I used them'),
    domains: F('Domaines', 'Domains'),
    courses: F('Cours du Master', 'Master’s courses'),
    learning: F('En apprentissage', 'Learning now'),
    openMail: F('Ouvrir ma messagerie', 'Open my email app'),
    copyMsg: F('Copier le message', 'Copy the message'),
    copiedMsg: F('Message copié. Collez-le dans un email à kechbalpro@gmail.com.', 'Message copied. Paste it into an email to kechbalpro@gmail.com.'),
    cvFr: F('CV · français (PDF)', 'CV · French (PDF)'), cvEn: F('CV · anglais (PDF)', 'CV · English (PDF)'),
    copyMail: F('Copier l’email', 'Copy email'),
    writeMe: F('Écrire un message', 'Write a message'),
    proto: F('Prototype de refonte · version de travail, non publiée', 'Redesign prototype · working version, not published'),
    top: F('Haut de page', 'Back to top'),
    home: F('Accueil', 'Home')
  };

  /* the six pages after home, in the order of the original site's navigation */
  var NAV = [['a-propos', ui.nav.about], ['experience', ui.nav.experience], ['projets', ui.nav.projects], ['competences', ui.nav.skills], ['formation', ui.nav.education], ['contact', ui.nav.contact]];
  var PAGE_BG = { 'a-propos': 'summit', experience: 'viaduct', projets: 'coverage', competences: 'rf', formation: 'theory', contact: 'lounge' };

  /* projects: route, channel number, accent (deep enough to read on paper), header photo, demo */
  var PROJ = [
    { slug: 'lte-advanced-tangier', r: 'projet-lte', n: 'CH-02', acc: '#0e7f8f', accL: '#45c9d9', bg: 'city', vis: 'lte', peek: '/images/covers/lte-advanced-tangier.webp' },
    { slug: 'connected-weather-station', r: 'projet-meteo', n: 'CH-03', acc: '#b9601c', accL: '#eea062', bg: 'weather', vis: 'weather', peek: '/images/covers/connected-weather-station.webp' },
    { slug: 'matlab-simulink-transmission', r: 'projet-simulink', n: 'CH-04', acc: '#2b4fd6', accL: '#8ea6ff', bg: 'transmission', vis: 'scope', peek: '/images/simulink/model.webp', contain: true },
    { slug: 'massive-mimo-4g-5g', r: 'projet-mimo', n: 'CH-05', acc: '#9a6a0c', accL: '#f6c47c', bg: 'mimo', vis: 'mimo', peek: '/images/covers/massive-mimo-4g-5g.webp' },
    { slug: 'optical-transmission-course', r: 'projet-optique', n: 'CH-06', acc: '#c0441f', accL: '#ff8a6b', bg: 'fibre', vis: 'fibre', peek: '/images/optics/cover.webp', contain: true }
  ];
  function projByRoute(r) { for (var i = 0; i < PROJ.length; i++) if (PROJ[i].r === r) return PROJ[i]; return null; }

  var PATH = [
    { y: '2022', k: F('Baccalauréat Sciences Physiques (BIOF)', 'Baccalaureate, Physical Sciences (BIOF)'), d: F('Mention Assez Bien.', 'With honours (Assez Bien).') },
    { y: '2022–25', k: F('Licence SMP · Informatique, Électronique, Automatique', 'Bachelor’s SMP · Computer Science, Electronics, Automation'), d: F('Université Mohammed V, Rabat. PFE : station météo connectée, mention Très Bien.', 'Mohammed V University, Rabat. Final project: connected weather station, graded Très Bien.') },
    { y: '2025–26', k: F('Master IST · M1', 'Master IST · M1'), d: F('Université Ibn Tofail, Kénitra. Validé avec mention Bien en session normale, tous les modules validés.', 'Ibn Tofail University, Kénitra. Passed with honours (mention Bien) at the first session, every module validated.') },
    { y: '2026', k: F('Stage · ONCF', 'Internship · ONCF'), d: F('Optimisation radio GSM-R sur la LGV Kénitra–Tanger.', 'GSM-R radio optimisation on the Kénitra–Tangier high-speed line.') },
    { y: '2026–27', k: F('Master IST · M2', 'Master IST · M2'), d: F('S3 en cours : réseaux mobiles, codage canal, circuits RF, ML pour les télécoms. S4 : stage PFE. Prépare CCNA ITN et HCIA-5G.', 'S3 in progress: mobile networks, channel coding, RF circuits, ML for telecom. S4: PFE internship. Preparing CCNA ITN and HCIA-5G.') },
    { y: '02 · 2027', k: F('Stage PFE · 5 à 6 mois', 'PFE internship · 5–6 months'), d: F('Ouvert : France ou Maroc. C’est là que vous intervenez.', 'Open: France or Morocco. This is where you come in.'), next: true }
  ];

  var LTE_TABS = [
    { id: 'rsrp', label: F('RSRP', 'RSRP'),
      a: { src: '/images/lte/zone-a-rsrp-b3.webp', stat: '68.8%', note: F('au-dessus du même seuil à 1 800 MHz (100 % à 800 MHz)', 'above the same threshold at 1800 MHz (100% at 800 MHz)') },
      b: { src: '/images/lte/zone-b-rsrp-b3.webp', stat: '52.1%', note: F('au-dessus du seuil indoor à 1 800 MHz (83,0 % à 800, 36,0 % à 2 600)', 'above the indoor threshold at 1800 MHz (83.0% at 800, 36.0% at 2600)') },
      verdict: F('Couverture : la densité de sites couvre le centre-ville ; le relief masque les versants du port.', 'Coverage: dense sites cover the city centre; the relief masks the port’s slopes.') },
    { id: 'cinr', label: F('C/(I+N)', 'C/(I+N)'),
      a: { src: '/images/lte/zone-a-cinr-b3.webp', stat: '25.4%', note: F('de la zone atteint le seuil de C/(I+N) à 1 800 MHz (21,7 % à 800)', 'of the area reaches the C/(I+N) threshold at 1800 MHz (21.7% at 800)') },
      b: { src: '/images/lte/zone-b-cinr-b3.webp', note: F('Des sites moins nombreux et plus espacés : l’interférence n’est pas la première limite.', 'Fewer, sparser sites: interference is not the first limit here.') },
      verdict: F('Qualité : dans le centre dense, le signal est là mais l’interférence le rend inexploitable.', 'Quality: in the dense centre, the signal is there but interference makes it unusable.') },
    { id: 'thr', label: F('Débit', 'Throughput'),
      a: { src: '/images/lte/zone-a-throughput.webp', stat: '15.7%', note: F('de la zone atteint 2 Mbit/s avec agrégation, cat. 6 (30,2 % en cat. 8)', 'of the area reaches 2 Mbit/s with carrier aggregation, Cat 6 (30.2% with Cat 8)') },
      b: { src: '/images/lte/zone-b-throughput.webp', stat: '65.6%', note: F('de la zone atteint 2 Mbit/s avec agrégation, cat. 6', 'of the area reaches 2 Mbit/s with carrier aggregation, Cat 6') },
      verdict: F('Débit : le port, limité par la couverture, finit plus rapide que le centre-ville.', 'Throughput: the port, limited by coverage, ends up faster than the city centre.') }
  ];

  /* ---------------- shared pieces ---------------- */
  /* the carrier trace that runs along the bottom of every photo header */
  var TRACE = (function () {
    var d = 'M0 60', W = 2880, P = 960;
    for (var x = 0; x <= W; x += 4) { var env = .45 + .55 * Math.pow(Math.sin(Math.PI * (x % P) / P), 2); d += ' L' + x + ' ' + (60 + Math.sin(x * 2 * Math.PI / 48) * 26 * env).toFixed(1); }
    return '<div class="trace" aria-hidden="true"><svg viewBox="0 0 2880 120" width="2880" height="120"><path d="' + d + '"/></svg></div>';
  })();
  function cells() { return '<div class="grid-ov" aria-hidden="true"></div><canvas class="cells" aria-hidden="true"></canvas>'; }

  /* page header: photo, grade, grid of carreaux, carrier trace, title */
  function pHero(o) {
    return '<header class="phero dk" data-hero data-cells>' +
      '<div class="ph-img" data-ph>' + pic(o.bg, o.pos) + '</div><div class="ph-grade"></div>' + cells() + TRACE +
      '<div class="wrap ph-in">' +
        (o.crumb || '') +
        '<p class="kick hrv" style="--d:.1s">' + WAVE + '<span>' + esc(o.stage) + '</span></p>' +
        '<h1 class="ph-t split' + (String(o.title).length > 44 ? ' long' : '') + '" id="pt">' + split(o.title) + '</h1>' +
        (o.lead ? '<p class="ph-lead hrv" style="--d:.35s">' + esc(o.lead) + '</p>' : '') +
        (o.extra || '') +
      '</div></header>';
  }

  function rKpis(p, cls) {
    return '<div class="kpis ' + (cls || '') + '">' + p.metrics.map(function (m, i) { return '<div class="kpi rv" style="--d:' + (i * .08) + 's"><b data-count="' + esc(m.value) + '">' + esc(num(m.value)) + '</b><span>' + t(m.label) + '</span></div>'; }).join('') + '</div>';
  }

  /* closing band, on every page but Contact */
  function rBand() {
    var h = ui.home, c = ui.contact, p = D.profile;
    return '<section class="band-rx dk" id="rxBand" data-cells aria-labelledby="rx-t">' +
      '<div class="ph-img" data-ph>' + pic('arch', '70% 50%') + '</div><div class="ph-grade"></div>' + cells() +
      '<div class="wrap">' +
        '<p class="kick rv">' + WAVE + '<span>Rx · ' + t(c.title) + '</span></p>' +
        '<h2 class="split" id="rx-t">' + split(T(h.closing)) + '</h2>' +
        '<svg class="rx-wave" id="rxWave" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path id="rxPath" fill="none" stroke="#45c9d9" stroke-width="1.5"/><path id="rxPath2" fill="none" stroke="#f0a35e" stroke-width="1" opacity=".55"/></svg>' +
        '<p class="lead rv">' + t(h.closingText) + '</p>' +
        '<div class="ctas rv">' +
          '<button type="button" class="btn btn-cu mag" id="cpMail2" data-mail>' + esc(p.email) + ' <span class="bi" aria-hidden="true">⧉</span></button>' +
          '<a class="btn btn-ln mag out" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener">LinkedIn <span class="bi" aria-hidden="true">↗</span></a>' +
          '<a class="btn btn-ln mag dl" href="' + esc(cvUrl(lang)) + '" target="_blank" rel="noopener">' + t(ui.cta.cv) + ' <span class="bi" aria-hidden="true">↓</span></a>' +
          '<a class="lk" href="#contact">' + t(U.writeMe) + ' →</a>' +
        '</div>' +
      '</div></section>';
  }

  function rFooter() {
    return '<footer class="foot"><div class="wrap">' +
      '<div class="f1"><a class="brand" href="#accueil"><span class="bars" aria-hidden="true"><i style="height:6px"></i><i style="height:10px"></i><i style="height:14px"></i><i style="height:18px"></i></span><span><em>EL MAHDI</em> KECHBAL.</span></a>' +
        '<p>' + t(D.profile.role) + ' · ' + t(D.profile.location) + '</p></div>' +
      '<nav class="f2" aria-label="' + t(U.home) + '">' + NAV.map(function (n) { return '<a class="lk" href="#' + n[0] + '">' + t(n[1]) + '</a>'; }).join('') + '</nav>' +
      '<div class="f3"><span>© ' + new Date().getFullYear() + ' El Mahdi Kechbal · ' + t(ui.footer.rights) + '</span>' + (PATHS ? '' : '<span class="proto">' + t(U.proto) + '</span>') + '<a class="lk" href="#top" data-top>' + t(U.top) + ' ↑</a></div>' +
    '</div></footer>';
  }

  /* ---------------- HOME ---------------- */
  function rHome() {
    var p = D.profile, h = ui.home;
    var name = function (s, d) { return s.split('').map(function (c, i) { return c === ' ' ? ' ' : '<span class="chr" style="--i:' + (i + d) + '">' + esc(c) + '</span>'; }).join(''); };
    var hero = '<section class="hero dk" data-hero data-cells id="top">' +
      '<div class="hero-photo" data-ph><picture><source media="(max-width:760px)" srcset="/images/bg/tower-m.webp"><img src="/images/bg/tower.webp" alt="" decoding="async"></picture></div>' +
      '<div class="fslot"></div><div class="hero-shade"></div>' + cells() + TRACE +
      '<div class="wrap hero-grid">' +
        '<div class="hero-main">' +
          '<div class="tx hrv" style="--d:.15s">' + ch('Tx', T(U.emitter)) + '<span class="av">' + t(p.availability.short) + '</span></div>' +
          '<h1 class="name disp" aria-label="El Mahdi Kechbal" id="pt"><span class="ln" aria-hidden="true"><span class="li l1">' + name('EL MAHDI', 0) + '</span></span><span class="ln" aria-hidden="true"><span class="li l2">KECHBAL</span></span></h1>' +
        '</div><div class="hero-left">' +
          '<p class="role hrv" style="--d:.55s">' + t(p.role) + '</p>' +
          '<ul class="focus hrv" style="--d:.65s" aria-label="Focus">' + U.focus.map(function (f) { return '<li class="chip">' + t(f) + '</li>'; }).join('') + '</ul>' +
          '<p class="lede hrv" style="--d:.75s">' + t(h.intro) + '</p>' +
          '<div class="ctas hrv" style="--d:.85s">' +
            '<a class="btn btn-cu mag dl" href="' + esc(cvUrl(lang)) + '" target="_blank" rel="noopener">' + t(ui.cta.cv) + ' <span class="bi" aria-hidden="true">↓</span></a>' +
            '<a class="btn btn-ln mag" href="#contact">' + t(ui.cta.contact) + ' <span class="bi" aria-hidden="true">→</span></a>' +
          '</div>' +
          '<div class="sub hrv" style="--d:.95s">' +
            '<a class="lk" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener">LinkedIn <span aria-hidden="true">↗</span></a>' +
            '<a class="lk" href="#projets">' + t(ui.cta.explore) + '</a>' +
            '<a class="lk" href="' + esc(cvUrl(lang === 'fr' ? 'en' : 'fr')) + '" target="_blank" rel="noopener">' + t(ui.cta.cvOther) + '</a>' +
          '</div>' +
        '</div>' +
        '<figure class="hero-pt hrv" style="--d:.7s"><div class="pt-wrap"><span class="pt-rings" aria-hidden="true"><i></i><i></i><i></i></span>' +
          '<span class="pt-ph"><img src="/images/portrait.webp" alt="' + esc(lang === 'fr' ? 'Portrait d’El Mahdi Kechbal' : 'Portrait of El Mahdi Kechbal') + '" decoding="async"></span></div>' +
          '<figcaption>' + t(p.location) + ' · Master IST · M2</figcaption></figure>' +
      '</div>' +
      '<p class="geo hrv" style="--d:1.2s">' + t(U.geo) + '</p>' +
      '<a class="cue" href="#spec" data-scroll="spec"><span>' + t(U.scroll) + '</span><i></i></a>' +
    '</section>';

    var spec = '<section class="band" id="spec"><div class="wrap spec">' +
      '<div>' + ch('00', T(h.glanceTitle)) +
        '<h2 class="h2 split" style="margin-top:22px">' + split(T(U.specT)) + '</h2>' +
        '<p class="lead rv" style="margin-top:22px">' + t(ui.about.lead) + '</p>' +
        '<div class="ctas rv"><a class="btn btn-ink mag" href="#a-propos">' + t(ui.nav.about) + ' <span class="bi" aria-hidden="true">→</span></a></div>' +
      '</div>' +
      '<aside class="readout rv" id="ro" aria-label="' + t(h.glanceTitle) + '">' +
        '<span class="ro-crn" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
        '<header><span class="ro-id"><b>EK-2027</b><span class="ro-live" aria-hidden="true"><i></i>RX</span></span>' +
          '<span class="anno">' + t(h.glanceTitle) + '</span>' +
          '<span class="ro-timer" aria-hidden="true"><svg viewBox="0 0 40 40"><circle class="tr" cx="20" cy="20" r="17"/><circle class="tf" id="roRing" cx="20" cy="20" r="17" pathLength="100"/></svg><em id="roSec">30</em></span></header>' +
        '<div class="ro-wave" aria-hidden="true"><svg viewBox="0 0 800 44" preserveAspectRatio="none"><path class="w1" d="' + roWave(800, 44, 16, 9) + '"/><path class="w2" d="' + roWave(800, 44, 40, 5) + '"/></svg><span class="ro-scan"></span></div>' +
        '<dl>' + h.glance.map(function (g, i) { return '<div data-i="' + i + '" tabindex="0"><span class="ro-ic" aria-hidden="true">' + RO_ICONS[i] + '<em>0' + (i + 1) + '</em></span><dt>' + t(g.k) + '</dt><dd>' + t(g.v) + '</dd><span class="ro-bar" aria-hidden="true"><i></i></span></div>'; }).join('') + '</dl>' +
        '<footer><span class="ro-dot" aria-hidden="true"></span><span>' + t(D.profile.availability.short) + '</span><a href="#contact" class="ro-cta">' + T(F('Me contacter', 'Get in touch')) + ' <span aria-hidden="true">→</span></a></footer>' +
      '</aside>' +
    '</div></section>';

    var tiles = '<section class="band band-2"><div class="wrap">' + ch('CH', T(U.exploreT)) +
      '<div class="tiles">' + NAV.map(function (n, i) {
        return '<a class="tile rv" href="#' + n[0] + '" style="--d:' + (i * .06) + 's">' +
          '<div class="tile-ph dk" data-cells><div class="ph-img">' + pic(PAGE_BG[n[0]]) + '</div>' + cells() + '<span class="tn">0' + (i + 1) + '</span></div>' +
          '<div class="tile-tx"><span class="tt">' + t(n[1]) + '</span><span class="td">' + t(U.pagesDesc[n[0]]) + '</span></div><span class="ta" aria-hidden="true">→</span></a>';
      }).join('') + '</div></div></section>';

    var oncf = bySlug('gsm-r-oncf');
    var rail = '<section class="band"><div class="wrap rail">' +
      '<div>' + ch('CH-01', T(U.railK)) +
        '<h2 class="h2 split" style="margin-top:22px">' + split(T(U.railT)) + '</h2>' +
        '<p class="lead rv" style="margin-top:22px">' + t(oncf.summary) + '</p>' +
        '<div class="ctas rv"><a class="btn btn-ink mag" href="#experience">' + t(ui.cta.readCase) + ' <span class="bi" aria-hidden="true">→</span></a></div>' +
      '</div>' +
      '<figure class="rail-ph dk rv" data-cells><div class="ph-img">' + pic('rail', '72% 88%') + '</div>' + cells() + '<figcaption><img src="/images/logos/oncf.webp" alt="ONCF" width="74" height="30">' + t(U.companyV) + ' · ' + t(oncf.period) + '</figcaption></figure>' +
      rKpis(oncf, 'k4') +
    '</div></section>';

    var feat = '<section class="band band-2"><div class="wrap">' + ch('CH-02…06', T(h.featured)) +
      '<h2 class="h2 split" style="margin-top:22px;max-width:16em">' + split(T(h.featuredIntro)) + '</h2>' +
      '<div class="pcards">' + PROJ.map(function (q, i) { return pCard(q, i); }).join('') + '</div>' +
      '<div class="ctas rv"><a class="btn btn-ink mag" href="#projets">' + t(ui.cta.allProjects) + ' <span class="bi" aria-hidden="true">→</span></a></div>' +
    '</div></section>';

    return hero + spec + tiles + rail + feat;
  }

  /* the 30-second readout: a carrier trace and one line icon per row */
  function roWave(w, h, per, amp) {
    var d = 'M0 ' + (h / 2), k;
    for (k = 2; k <= w; k += 4) d += ' L' + k + ' ' + (h / 2 + amp * Math.sin(k / per * Math.PI * 2) * (0.55 + 0.45 * Math.sin(k / w * Math.PI * 4))).toFixed(1);
    return d;
  }
  var RO_ICONS = [
    '<svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5"/><path d="M22 9v6"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M12 9v13M8 22h8M9 14l3-5 3 5"/><path d="M7.5 5.5a6 6 0 0 0 0 7M16.5 5.5a6 6 0 0 1 0 7M5 3a9.5 9.5 0 0 0 0 12M19 3a9.5 9.5 0 0 1 0 12"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M3 20h18"/><path d="M6 20v-5M11 20V9M16 20v-7M21 20V4"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/></svg>'
  ];

  function pCard(q, i) {
    var p = bySlug(q.slug);
    return '<a class="pcard rv" href="#' + q.r + '" style="--acc:' + q.acc + ';--d:' + (i * .07) + 's" data-cur="' + t(U.open) + '">' +
      '<div class="pc-img' + (q.contain ? ' contain' : '') + '"><img src="' + q.peek + '" alt="" loading="lazy" decoding="async"></div>' +
      '<div class="pc-tx"><span class="pc-n">' + q.n + ' · ' + t(D.kindLabel[p.kind]) + '</span><span class="pc-t">' + t(p.title) + '</span><span class="pc-p">' + t(p.period) + '</span></div></a>';
  }

  /* ---------------- ABOUT ---------------- */
  function rAboutPage() {
    var a = ui.about;
    var hero = pHero({ bg: 'summit', stage: 'Tx · ' + T(a.title), title: T(U.aboutT), lead: T(a.lead) });
    var body = '<section class="band"><div class="wrap about">' +
      '<div class="aperture rv">' +
        '<div class="ap-fig" id="apFig" data-cur="θ"><svg id="apSvg" viewBox="0 0 600 600" aria-hidden="true"></svg>' +
          '<div class="ap-photo"><img src="/images/portrait.webp" alt="' + esc(lang === 'fr' ? 'Portrait d’El Mahdi Kechbal' : 'Portrait of El Mahdi Kechbal') + '" loading="lazy" decoding="async"></div>' +
        '</div>' +
        '<div class="ap-ctl"><div class="seg" role="group" aria-label="' + t(U.antennas) + '"><button type="button" data-n="4" aria-pressed="false">N = 4</button><button type="button" data-n="8" aria-pressed="true">8</button><button type="button" data-n="16" aria-pressed="false">16</button></div><span class="anno" id="apRead">θ = 0°</span></div>' +
        '<p class="ap-cap">' + t(U.apCap) + (FINE ? '' : ' ' + t(U.apTouch)) + '</p>' +
      '</div>' +
      '<div>' + ch('00', T(U.words)) +
        '<div class="prose">' + a.body.map(function (b, i) { return '<p class="rv' + (i === 0 ? ' first' : '') + '" style="--d:' + (i * .06) + 's">' + t(b) + '</p>'; }).join('') + '</div>' +
        '<h3 class="h3 rv" style="margin-top:56px">' + t(a.interestsTitle) + '</h3>' +
        '<ul class="interests">' + a.interests.map(function (x, i) { return '<li class="rv" style="--d:' + (i * .07) + 's">' + WAVE + '<span>' + t(x) + '</span></li>'; }).join('') + '</ul>' +
      '</div>' +
    '</div></section>';
    var path = '<section class="band band-2"><div class="wrap">' + ch('01', T(a.pathTitle)) +
      '<ol class="path" id="path">' + PATH.map(function (s, i) {
        return '<li class="rv' + (s.next ? ' nx' : '') + '" style="--d:' + (i * .08) + 's"><span class="py">' + esc(num(s.y)) + '</span><span class="pd" aria-hidden="true"></span><b>' + t(s.k) + '</b><p>' + t(s.d) + '</p></li>';
      }).join('') + '</ol>' +
      '<div class="ctas rv"><a class="btn btn-ink mag" href="#formation">' + t(ui.nav.education) + ' <span class="bi" aria-hidden="true">→</span></a><a class="btn btn-ol mag" href="#experience">' + t(ui.nav.experience) + ' <span class="bi" aria-hidden="true">→</span></a></div>' +
    '</div></section>';
    return hero + body + path;
  }

  /* ---------------- EXPERIENCE ---------------- */
  function rXpPage() {
    var p = bySlug('gsm-r-oncf'), o = D.oncf, x = ui.experience;
    var gauges = o.audit.map(function (a, i) {
      var s = a.scale, pos = function (v) { return (v - s.from) / (s.to - s.from) * 100; };
      var zl = s.bad === 'below' ? 0 : pos(s.limit), zw = s.bad === 'below' ? pos(s.limit) : 100 - pos(s.limit);
      return '<li><div class="gt"><b>' + t(a.axis) + '</b><span>' + t(a.measured) + '</span></div>' +
        '<div class="gbar">' + (zw > 0 ? '<span class="z" style="left:' + zl + '%;width:' + zw + '%"></span>' : '') +
        '<span class="m" style="left:' + pos(s.lo) + '%;width:max(4px,' + (pos(s.hi) - pos(s.lo)) + '%);transition-delay:' + (i * .08) + 's"></span></div>' +
        '<small>' + t(a.threshold) + '</small></li>';
    }).join('');
    var dirs = o.hoDirections.map(function (d) {
      return '<div><b>' + num(d.n.toLocaleString('en-US')) + '</b><span>' + t(d.k) + '</span><em class="' + (d.fail ? 'f' : '') + '">' + d.fail + ' ' + t(d.fail === 1 ? U.failure : U.failures) + '</em></div>';
    }).join('');
    var ddl = o.ddl2.map(function (d) {
      return '<div class="row' + (d.hot ? ' h' : '') + '"><span>' + t(d.k) + '</span><b>' + num(d.pct.toFixed(1) + '%') + '</b><div class="tr"><i style="transform:scaleX(' + (d.pct / 100) + ')"></i></div></div>';
    }).join('');
    var tl = o.eventTimeline.map(function (e) { return '<li class="' + (e.cut ? 'cut' : '') + '"><b>' + esc(num(lang === 'fr' ? e.t.replace(' to ', ' à ') : e.t)) + '</b>' + t(e.k) + ' <span style="color:var(--di)">· ' + t(e.d) + '</span></li>'; }).join('');
    var acts = [
      '<p class="big">' + t(p.background[1]) + '</p><p>' + t(p.background[0]) + '</p><p>' + t(U.ctx(o.context)) + '</p>',
      '<p class="big">' + t(p.implementation[0]) + '</p><ul class="gauges">' + gauges + '</ul>' +
        '<p class="legend2"><span><i class="lm"></i>' + t(U.measured) + '</span><span><i class="la"></i>' + t(U.alert) + '</span><span>' + t(U.gaugeNote) + '</span></p>' +
        '<div class="dirs">' + dirs + '</div><p class="note">' + t(o.context.driveTest) + '</p>',
      '<p class="big">' + t(p.implementation[2]) + '</p><div class="flip" aria-label="1 → 209"><span class="a">1</span><span aria-hidden="true" style="color:var(--di);font-size:28px">→</span><span class="b" data-count="209">209</span></div>' +
        '<h4 class="h4">' + t(U.ddlTitle) + '</h4><div class="split3">' + ddl + '</div>' +
        '<h4 class="h4">' + t(U.eventTitle) + '</h4><ul class="tline">' + tl + '</ul>',
      '<p class="big">' + t(p.implementation[3]) + '</p><ol class="chain">' + o.diagnosis.map(function (d) { return '<li>' + t(d) + '</li>'; }).join('') + '</ol><p>' + t(p.results[1]) + '</p>'
    ];
    var meta = '<dl class="meta hrv" style="--d:.5s">' +
      '<div><dt>' + t(U.company) + '</dt><dd><img src="/images/logos/oncf.webp" alt="ONCF" width="74" height="30">' + t(U.companyV) + '</dd></div>' +
      '<div><dt>' + t(U.period) + '</dt><dd>' + t(p.period) + '</dd></div>' +
      '<div><dt>' + t(U.type) + '</dt><dd>' + t(U.typeV) + '</dd></div></dl>';
    var hero = pHero({ bg: 'viaduct', pos: '60% 50%', stage: 'CH-01 · ' + T(x.title), title: T(x.role), lead: T(p.summary), extra: meta });
    var body = '<section class="band" style="--acc:var(--cu2);--accL:#eea062"><div class="wrap">' +
        rKpis(p, 'k4') +
        '<p class="conf-l rv">' + t(x.lead) + '</p>' +
        '<div class="sh2">' + ch('CH-01', T(U.story)) + '</div>' +
        '<div class="story" id="story">' +
          '<figure class="stage" aria-label="' + t(U.corTitle) + '">' +
            '<div class="stage-hd"><b>' + t(U.corTitle) + '</b><span class="steps" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></span></div>' +
            '<div class="cor" id="cor"><svg id="corSvg" data-s="1" role="img" aria-label="' + t(x.corridorNote) + '"></svg></div>' +
            '<figcaption class="stage-ft" id="corFt">' + t(U.s1) + '</figcaption>' +
          '</figure>' +
          '<div class="acts">' + acts.map(function (h, i) {
            return '<article class="act' + (i === 0 ? ' on' : '') + '" data-act="' + (i + 1) + '"><p class="an">' + t(U.act) + ' ' + (i + 1) + ' / 4</p><h3 class="h3">' + t(U.acts[i]) + '</h3>' + h + '</article>';
          }).join('') + '</div>' +
        '</div>' +
        '<div class="flow rv"><p class="ch">' + WAVE + '<b>' + t(x.method) + '</b></p><ol>' + x.workflow.map(function (w) { return '<li>' + t(w) + '</li>'; }).join('') + '</ol></div>' +
      '</div></section>' +
      '<section class="band band-2"><div class="wrap">' +
        '<div class="xp-grid">' +
          '<div class="rv"><h4>' + t(ui.caseStudy.results) + '</h4>' + list(p.results) + '</div>' +
          '<div class="rv" style="--d:.08s"><h4>' + t(ui.caseStudy.lessons) + '</h4>' + list(p.lessons) + '</div>' +
          '<div class="rv" style="--d:.16s"><h4>' + t(U.also) + '</h4><ul><li>' + t(p.implementation[4]) + '</li></ul>' +
            '<div class="conf"><b>' + t(U.confT) + '</b>' + t(ui.cta.reportConfidential) + '</div>' +
            '<div class="tools">' + p.tools.map(function (x2) { return '<span class="chip">' + esc(x2) + '</span>'; }).join('') + '</div></div>' +
        '</div>' +
        '<details class="cs"><summary>' + t(ui.caseStudy.limitations) + '<span class="pm" aria-hidden="true"></span></summary><div class="cs-in"><div class="cs-body"><div class="wide">' + list(p.limitations) + '</div></div></div></details>' +
        '<div class="ctas rv"><a class="btn btn-ink mag" href="#projets">' + t(ui.cta.allProjects) + ' <span class="bi" aria-hidden="true">→</span></a></div>' +
      '</div></section>';
    return hero + body;
  }

  /* ---------------- PROJECTS INDEX ---------------- */
  function rProjectsPage() {
    var pr = ui.projects, oncf = bySlug('gsm-r-oncf');
    var rows = [{ r: 'experience', n: 'CH-01', acc: '#b9601c', peek: '/images/covers/gsm-r-oncf.webp', p: oncf }].concat(PROJ.map(function (q) { return { r: q.r, n: q.n, acc: q.acc, peek: q.peek, contain: q.contain, p: bySlug(q.slug) }; }));
    var hero = pHero({ bg: 'coverage', stage: T(F('Canal', 'Channel')) + ' · ' + T(pr.title), title: T(U.projT), lead: T(pr.lead) });
    var body = '<section class="band"><div class="wrap">' + ch('CH-01…06', T(pr.title)) +
      '<p class="lead rv" style="margin-top:18px">' + t(ui.home.featuredIntro) + '</p>' +
      '<ol class="plist">' + rows.map(function (x, i) {
        var p = x.p;
        return '<li class="rv" style="--d:' + (i * .05) + 's;--acc:' + x.acc + '"><a href="#' + x.r + '" data-peek="' + x.peek + '"' + (x.contain ? ' data-contain="1"' : '') + '>' +
          '<span class="pl-n">' + x.n + '</span>' +
          '<span class="pl-img' + (x.contain ? ' contain' : '') + '"><img src="' + x.peek + '" alt="" loading="lazy" decoding="async"></span>' +
          '<span class="pl-tx"><span class="pl-k">' + t(D.kindLabel[p.kind]) + ' · ' + t(p.period) + '</span><span class="pl-t">' + t(p.title) + '</span><span class="pl-s">' + t(p.short || p.summary) + '</span>' +
            '<span class="pl-tools">' + p.tools.slice(0, 5).map(function (x2) { return '<span class="chip">' + esc(x2) + '</span>'; }).join('') + '</span></span>' +
          '<span class="pl-a" aria-hidden="true">→</span></a></li>';
      }).join('') + '</ol></div></section>';
    return hero + body;
  }

  /* ---------------- PROJECT PAGE ---------------- */
  function rVis(q, p) {
    if (q.vis === 'lte') {
      return '<div class="p-vis rv" data-vis="lte" id="lteVis"><div class="vh2"><div class="tabs" role="tablist" aria-label="' + t(U.indicator) + '">' +
        LTE_TABS.map(function (x, i) { return '<button type="button" role="tab" id="lt-' + x.id + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-i="' + i + '">' + t(x.label) + '</button>'; }).join('') +
        '</div><span class="anno">' + t(U.pred) + '</span></div>' +
        '<div class="lte" role="tabpanel" aria-labelledby="lt-rsrp" id="ltePanel">' +
          ['a', 'b'].map(function (z) {
            var d = LTE_TABS[0][z];
            return '<figure data-z="' + z + '"><div class="zt"><b>' + t(z === 'a' ? U.zoneA : U.zoneB) + '</b><span class="anno">1 800 MHz</span></div>' +
              '<div class="map" data-cur="' + t(U.explore) + '"><img class="new" src="' + d.src + '" alt="' + t(LTE_TABS[0].label) + ' · ' + t(z === 'a' ? U.zoneA : U.zoneB) + '" loading="lazy" decoding="async"><span class="scan"></span></div>' +
              '<figcaption>' + (d.stat ? '<b data-count="' + esc(d.stat) + '">' + esc(num(d.stat)) + '</b>' : '') + '<span>' + t(d.note) + '</span></figcaption></figure>';
          }).join('') +
        '</div><p class="verdict" id="lteVerdict">' + t(LTE_TABS[0].verdict) + '</p></div>';
    }
    if (q.vis === 'scope') {
      return '<div class="p-vis rv" data-vis="scope" id="scopeVis"><div class="vh2"><b style="font-weight:600">' + t(U.scopeT) + '</b><span class="anno">' + t(U.scopeNote) + '</span></div>' +
        '<div class="scope"><div class="scr"><canvas id="scopeCv" aria-label="' + t(U.scopeT) + '" role="img"></canvas></div>' +
        '<div class="ctl">' +
          '<div><span class="lab">' + t(U.modulation) + '</span><div class="tabs" role="group" id="scMod">' + ['AM', 'OOK', 'BFSK', 'BPSK'].map(function (m, i) { return '<button type="button" aria-selected="' + (i === 0) + '" data-m="' + m + '">' + m + '</button>'; }).join('') + '</div></div>' +
          '<div id="scMwrap"><span class="lab">' + t(U.index) + '</span><div class="tabs" role="group" id="scIdx">' + ['0.25', '0.5', '0.75', '1'].map(function (m, i) { return '<button type="button" aria-selected="' + (i === 1) + '" data-v="' + m + '">' + esc(num(m)) + '</button>'; }).join('') + '</div></div>' +
          '<div><label for="scSnr">SNR <output id="scSnrO">10 dB</output></label><input class="rng" type="range" id="scSnr" min="-5" max="30" step="1" value="10"></div>' +
          '<div class="legend">' + U.traces.map(function (x, i) { return '<span><i style="background:' + ['#ffd3a1', '#45c9d9', '#9a90a6', '#8ea6ff'][i] + '"></i>' + t(x) + '</span>'; }).join('') + '</div>' +
          '<p class="ber" id="scBer"></p>' +
        '</div></div></div>';
    }
    if (q.vis === 'mimo') {
      var rows = [['8×8 MIMO', 29, 8], ['N = 64', 73, 64], ['N = 128', 82, 128], ['N = 256', 90, 256]];
      return '<div class="p-vis rv" data-vis="mimo" id="mimoVis"><div class="vh2"><b style="font-weight:600">' + t(U.mimoT) + '</b><span class="anno">' + t(U.mimoNote) + '</span></div>' +
        '<div class="mimo"><div class="arr"><svg id="mimoSvg" viewBox="0 0 520 380" aria-hidden="true"></svg></div>' +
        '<div class="se"><div class="tabs" role="group" id="mimoTabs">' + rows.map(function (r, i) { return '<button type="button" aria-selected="' + (i === 1) + '" data-i="' + i + '">' + r[0] + '</button>'; }).join('') + '</div>' +
          rows.map(function (r, i) { return '<div class="row' + (i === 1 ? ' on' : '') + '" data-i="' + i + '"><span>' + r[0] + '</span><div class="tr"><i style="transform:scaleX(' + (r[1] / 100) + ')"></i></div><b>≈ ' + r[1] + ' bit/s/Hz</b></div>'; }).join('') +
          '<div class="ee"><b>N* = 16</b><span>' + t(U.eeL) + '</span></div>' +
        '</div></div></div>';
    }
    if (q.vis === 'weather') {
      return '<div class="p-vis rv" data-vis="weather" id="wxVis"><div class="vh2"><b style="font-weight:600">' + t(U.wxT) + '</b><span class="anno">ESP32 · Wi-Fi · MQTT</span></div>' +
        '<div class="wx"><div class="fig" id="wxFig"><svg id="wxSvg" role="img" aria-label="' + t(U.wxT) + '"></svg></div><div class="info" id="wxInfo" aria-live="polite"><b>' + t(U.wxT) + '</b><p>' + t(U.wxHint) + '</p></div></div></div>';
    }
    if (q.vis === 'fibre') {
      var chs = p.implementation.map(function (x) { var s = T(x); var m = s.match(/^(\d)\s·\s([^:]+):\s*(.*)$/); return m ? { n: m[1], t: m[2].trim(), d: m[3] } : { n: '', t: s, d: '' }; });
      return '<div class="p-vis rv fib" data-vis="fibre" id="fibVis"><div class="vh2"><b style="font-weight:600">' + t(U.fibT) + '</b><span class="anno">' + t(U.fibNote) + '</span></div>' +
        '<div class="fig" id="fibFig"><svg id="fibSvg" aria-hidden="true"></svg></div>' +
        '<div class="chaps" role="tablist">' + chs.map(function (c, i) { return '<button type="button" role="tab" aria-selected="' + (i === 0) + '" data-i="' + i + '" data-d="' + esc(c.d) + '"><b>' + esc(c.n) + '</b><span>' + esc(c.t) + '</span></button>'; }).join('') + '</div>' +
        '<p class="chdesc" id="fibDesc">' + esc(chs[0].d) + '</p></div>';
    }
    return '';
  }

  function rProjectPage(q) {
    var p = bySlug(q.slug), cs = ui.caseStudy, i = PROJ.indexOf(q);
    var prev = PROJ[(i + PROJ.length - 1) % PROJ.length], next = PROJ[(i + 1) % PROJ.length];
    var crumb = '<p class="crumb hrv"><a class="lk" href="#projets">' + t(U.projects) + '</a><span aria-hidden="true">/</span><span>' + q.n + '</span></p>';
    var extra = '<div class="pmeta hrv" style="--d:.45s"><span class="chip acc">' + t(D.kindLabel[p.kind]) + '</span><span class="chip">' + t(p.period) + '</span></div>' +
      '<p class="pctx hrv" style="--d:.55s">' + t(p.context) + '</p>';
    var hero = pHero({ bg: q.bg, stage: q.n + ' · ' + T(D.kindLabel[p.kind]), title: T(p.title), lead: T(p.summary), crumb: crumb, extra: extra });
    var secs = [
      ['ctx', cs.background, p.background], ['obj', cs.objectives, p.objectives], ['met', cs.methodology, p.methodology],
      ['imp', cs.implementation, p.implementation], ['res', cs.results, p.results], ['les', cs.lessons, p.lessons], ['lim', cs.limitations, p.limitations]
    ].filter(function (s) { return s[2] && s[2].length; });
    var toc = secs.map(function (s) { return '<li><a href="#cs-' + s[0] + '" data-scroll="cs-' + s[0] + '">' + t(s[1]) + '</a></li>'; }).join('') +
      (p.figures.length ? '<li><a href="#cs-fig" data-scroll="cs-fig">' + t(cs.figures) + '</a></li>' : '');
    var article = secs.map(function (s) {
      return '<section class="cs-s rv' + (s[0] === 'res' ? ' res' : s[0] === 'lim' ? ' lim' : '') + '" id="cs-' + s[0] + '"><h2>' + t(s[1]) + '</h2>' + list(s[2]) + '</section>';
    }).join('') +
      (p.figures.length ? '<section class="cs-s rv" id="cs-fig"><h2>' + t(cs.figures) + '</h2><div class="gal">' + p.figures.map(function (f) {
        return '<button type="button" data-lb="' + esc(f.src) + '" data-cap="' + t(f.caption) + '" data-cur="' + t(U.zoom) + '" aria-label="' + t(U.zoom) + ' · ' + t(f.alt) + '"><img src="' + esc(f.src) + '" alt="' + t(f.alt) + '" loading="lazy" decoding="async"></button>';
      }).join('') + '</div></section>' : '') +
      '<section class="cs-s rv"><h2>' + t(cs.skills) + '</h2><div class="tools">' + (p.skills || []).map(function (x) { return '<span class="chip">' + t(x) + '</span>'; }).join('') + '</div><p class="anno" style="margin-top:18px;color:var(--di)">' + t(ui.cta.reportOnRequest) + '</p></section>';
    var body = '<section class="band" style="--acc:' + q.acc + ';--accL:' + q.accL + '"><div class="wrap">' +
        rKpis(p, 'k4') +
        '<div class="nat rv"><b>' + t(cs.nature) + '</b><p>' + t(p.nature) + '</p></div>' +
        '<div class="sh2">' + ch(q.n, T(U.demo)) + '</div>' +
        rVis(q, p) +
      '</div></section>' +
      '<section class="band band-2" style="--acc:' + q.acc + '"><div class="wrap cs-grid">' +
        '<aside class="toc"><p class="anno">' + t(cs.onThisPage) + '</p><ol>' + toc + '</ol>' +
          '<p class="anno" style="margin-top:22px">' + t(cs.tools) + '</p><div class="tools">' + p.tools.map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div></aside>' +
        '<div class="cs-art">' + article + '</div>' +
      '</div></section>' +
      '<nav class="pnext" aria-label="' + t(U.projects) + '">' +
        '<a href="#' + prev.r + '" class="pn-a dk" data-cells><div class="ph-img">' + pic(prev.bg) + '</div><div class="ph-grade"></div>' + cells() + '<span class="pn-k">← ' + t(ui.cta.prev) + '</span><span class="pn-t">' + t(bySlug(prev.slug).title) + '</span></a>' +
        '<a href="#' + next.r + '" class="pn-a dk r" data-cells><div class="ph-img">' + pic(next.bg) + '</div><div class="ph-grade"></div>' + cells() + '<span class="pn-k">' + t(ui.cta.next) + ' →</span><span class="pn-t">' + t(bySlug(next.slug).title) + '</span></a>' +
      '</nav>';
    return hero + body;
  }

  /* ---------------- SKILLS ---------------- */
  function rSkillsPage() {
    var s = ui.skills, lv = D.levelLabel;
    var legend = '<div class="lgd hrv" style="--d:.5s">' + ['practice', 'academic', 'learning'].map(function (k) { return '<span class="chip"><i class="lv ' + k + '"></i>' + t(lv[k]) + '</span>'; }).join('') + '</div>';
    var hero = pHero({ bg: 'rf', stage: T(F('Spectre', 'Spectrum')) + ' · ' + T(s.title), title: T(U.skT), lead: T(s.lead), extra: legend });
    return hero + '<section class="band"><div class="wrap">' + ch('06', T(s.title)) +
      '<div class="sk rv" id="sk"><div class="sk-sum" id="skSum"></div>' +
        '<div class="net" id="skNet"><svg id="skSvg" role="img" aria-label="' + t(s.title) + '"></svg></div>' +
        '<div><div class="filters" role="group" id="skF"><button type="button" aria-pressed="true" data-l="all">' + t(U.all) + '</button>' +
          ['practice', 'academic', 'learning'].map(function (k) { return '<button type="button" aria-pressed="false" data-l="' + k + '"><i class="lv ' + k + '" style="margin:0"></i>' + t(lv[k]) + '</button>'; }).join('') + '</div>' +
          '<div class="hubchips" id="skChips" role="group" aria-label="' + t(U.domains) + '">' + D.skillGroups.map(function (g, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" data-g="' + g.id + '">' + t(g.title) + '</button>'; }).join('') + '</div>' +
          '<div class="panel" id="skPanel" aria-live="polite"></div></div>' +
      '</div></div></section>';
  }

  /* ---------------- EDUCATION ---------------- */
  function rEduPage() {
    var e = ui.education, deg = D.degrees.slice().reverse(), cur = D.curriculum, curDef = 0;
    cur.forEach(function (x, i) { if (x.courses.length) curDef = i; });
    var tl = deg.map(function (d) {
      return '<li><span class="nd" aria-hidden="true"></span><p class="yr">' + esc(d.years) + '</p><h3>' + t(d.title) + '</h3><p class="sch">' + t(d.school) + '</p>' +
        (d.logos ? '<div class="logos">' + d.logos.map(function (l) { return '<img src="/images/logos/' + l + '.webp" alt="' + esc(l === 'ist' ? 'IST' : l === 'ibn-tofail' ? 'Université Ibn Tofail' : 'Université Mohammed V') + '" loading="lazy">'; }).join('') + '</div>' : '') +
        '<p class="nt">' + t(d.note) + '</p></li>';
    }).join('');
    var hero = pHero({ bg: 'theory', stage: 'Rx · ' + T(e.title), title: T(U.edT), lead: T(e.lead) });
    return hero + '<section class="band band-edu" data-cells>' +
      '<div class="ph-img">' + pic('steps') + '</div><div class="ph-veil" aria-hidden="true"></div>' + cells() +
      '<span class="edu-sweep" aria-hidden="true"></span>' +
      '<div class="wrap">' + ch('05', T(e.degrees)) +
      '<div class="edu"><ol class="tl" id="tl"><span class="prog" aria-hidden="true"></span>' + tl + '</ol>' +
      '<div>' +
        '<div class="curr rv">' +
          '<div class="cu-hd"><span class="cu-t">' + t(e.curriculum) + ' · IST</span><span class="cu-b"><i aria-hidden="true">✓</i>' + T(F('M1 validé · mention Bien', 'M1 passed · mention Bien')) + '</span></div>' +
          '<div class="tabs" role="tablist" aria-label="' + t(e.curriculum) + '">' + cur.map(function (c, i) {
            var lab = { done: F('Validé', 'Validated'), now: F('En cours', 'In progress'), next: F('Stage PFE', 'Internship') }[c.state] || '';
            return '<button type="button" role="tab" class="st-' + (c.state || 'now') + '" aria-selected="' + (i === curDef) + '" aria-controls="currPane" data-i="' + i + '">' +
              '<span class="tb-s">' + esc(c.id) + '</span><span class="tb-y">' + esc(c.year.replace(/(\d{4})\s–\s\d{2}(\d{2})/, '$1–$2')) + '</span>' +
              '<span class="tb-st"><i aria-hidden="true">' + ({ done: '✓', now: '●', next: '→' })[c.state || 'now'] + '</i>' + T(lab) + '</span></button>';
          }).join('') + '</div><div class="pane" id="currPane" role="tabpanel"></div></div>' +
      '</div></div></div></section>' +
      '<section class="band band-2"><div class="wrap side2">' +
        '<div class="rv"><h3 class="box-t">' + t(e.certs) + '</h3><div class="certs">' + D.certs.map(function (c) { return '<div class="cert"><div class="ct"><b>' + esc(c.name) + '</b><span>' + t(c.status) + '</span></div><div class="load"><i></i></div></div>'; }).join('') + '</div><p class="cnote">' + t(e.certsNote) + '</p></div>' +
        '<div class="rv" style="--d:.1s"><h3 class="box-t">' + t(e.languages) + '</h3><div class="langs">' + D.languages.map(function (l) { return '<div><b>' + t(l.name) + '</b><span>' + t(l.level) + '</span></div>'; }).join('') + '</div></div>' +
      '</div></section>';
  }

  /* ---------------- CONTACT ---------------- */
  function rContactPage() {
    var c = ui.contact, p = D.profile;
    var hero = pHero({ bg: 'lounge', stage: 'Rx · ' + T(c.title), title: T(U.coT), lead: T(c.lead) });
    return hero + '<section class="band"><div class="wrap">' +
      '<div class="rx-grid">' +
        '<div class="cards rv">' +
          '<div class="card"><span class="k">' + t(c.email) + '</span><a class="v" href="mailto:' + esc(p.email) + '" style="text-decoration:none">' + esc(p.email) + '</a><button type="button" class="copy" id="cpMail">' + t(c.copy) + '</button></div>' +
          '<a class="card" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener"><span class="k">LinkedIn</span><span class="v">' + esc(p.linkedinLabel) + '</span><span class="ar" aria-hidden="true">↗</span></a>' +
          '<a class="card" href="' + esc(cvUrl('fr')) + '" target="_blank" rel="noopener"><span class="k">CV</span><span class="v">' + t(U.cvFr) + '</span><span class="ar" aria-hidden="true">↓</span></a>' +
          '<a class="card" href="' + esc(cvUrl('en')) + '" target="_blank" rel="noopener"><span class="k">CV</span><span class="v">' + t(U.cvEn) + '</span><span class="ar" aria-hidden="true">↓</span></a>' +
          '<div class="card"><span class="k">' + t(c.location) + ' · ' + t(c.availability) + '</span><span class="v" style="font-weight:500">' + t(p.location) + ' · ' + t(p.availability.short) + '</span></div>' +
        '</div>' +
        '<form class="form rv" id="cform" novalidate style="--d:.1s"><h2 class="box-t" style="margin:0">' + t(c.formTitle) + '</h2>' +
          '<div class="two"><label>' + t(c.name) + '<input id="f-name" name="name" autocomplete="name" required></label><label>' + t(c.company) + '<input id="f-co" name="company" autocomplete="organization"></label></div>' +
          '<label>' + t(c.yourEmail) + '<input id="f-mail" name="email" type="email" autocomplete="email" required></label>' +
          '<label>' + t(c.message) + '<textarea id="f-msg" name="message" required></textarea></label>' +
          '<p class="err" id="f-err" role="alert"></p>' +
          '<div class="acts2"><button class="btn btn-cu mag" type="submit">' + t(U.openMail) + ' <span class="bi" aria-hidden="true">→</span></button><button class="btn btn-ol" type="button" id="f-copy">' + t(U.copyMsg) + '</button></div>' +
          '<p class="fm">' + t(c.formNote) + '</p>' +
        '</form>' +
      '</div></div></section>';
  }

  /* ---------------- routes ---------------- */
  var ROUTES = {
    accueil: { r: rHome, label: function () { return T(U.home); } },
    'a-propos': { r: rAboutPage, label: function () { return T(ui.nav.about); } },
    experience: { r: rXpPage, label: function () { return T(ui.nav.experience); } },
    projets: { r: rProjectsPage, label: function () { return T(ui.nav.projects); } },
    competences: { r: rSkillsPage, label: function () { return T(ui.nav.skills); } },
    formation: { r: rEduPage, label: function () { return T(ui.nav.education); } },
    contact: { r: rContactPage, label: function () { return T(ui.nav.contact); } }
  };
  PROJ.forEach(function (q) { ROUTES[q.r] = { r: function () { return rProjectPage(q); }, label: function () { return q.n + ' · ' + T(bySlug(q.slug).title); }, parent: 'projets' }; });
  function routeOf(hash) { var h = String(hash || '').replace(/^#/, ''); if (!h) return 'accueil'; return ROUTES[h] ? h : null; }
  var URLS = { accueil: '', 'a-propos': '/about', experience: '/experience', projets: '/projects', competences: '/skills', formation: '/education', contact: '/contact' };
  PROJ.forEach(function (q) { URLS[q.r] = '/projects/' + q.slug; });
  function urlOf(route, l) { return '/' + (l || lang) + (URLS[route] || ''); }
  function routeOfPath(path) {
    var m = /^\/(en|fr)(\/.*)?$/.exec(String(path).replace(/\/+$/, '')); if (!m) return null;
    var rest = m[2] || '';
    if (rest === '/projects/gsm-r-oncf') return 'experience';
    for (var k in URLS) if (URLS[k] === rest) return k;
    return null;
  }
  /* after each render, route links get their real address so they can be opened in a new tab and read by crawlers */
  function pathify(scope) {
    if (!PATHS) return;
    $$('a[href^="#"]', scope).forEach(function (a) { var r = routeOf(a.getAttribute('href')); if (r && a.getAttribute('href') !== '#') a.setAttribute('href', urlOf(r)); });
  }

  /* ---------------- mount ---------------- */
  var view = $('#app'), hd = $('#hd'), fieldCv = $('#field'), fieldHold = $('#fieldHold');
  var current = null, obs = [], heroEl = null, phImg = null;
  function disconnectAll() { obs.forEach(function (o) { try { o.disconnect(); } catch (e) {} }); obs = []; cellsOff(); }

  function render(route) {
    disconnectAll();
    root.lang = lang;
    var R = ROUTES[route];
    var pq = projByRoute(route);
    document.title = route === 'accueil' ? T(F('El Mahdi Kechbal · Ingénieur télécoms, stage PFE 2027', 'El Mahdi Kechbal · Telecommunications Engineer, PFE internship 2027')) : (pq ? T(bySlug(pq.slug).title) : R.label()) + ' · El Mahdi Kechbal';
    $('#skip').textContent = T(U.skip);
    if (fieldCv && fieldCv.parentNode !== fieldHold) fieldHold.appendChild(fieldCv);
    view.innerHTML = R.r() + (route === 'contact' ? '' : rBand()) + rFooter();
    heroEl = $('[data-hero]', view); phImg = heroEl ? $('[data-ph]', heroEl) : null;
    if (route === 'accueil' && fieldCv) { $('.fslot', view).appendChild(fieldCv); if (window.FIELD) window.FIELD.kick(); }
    else if (window.FIELD) window.FIELD.stop();
    navState(route);
    ['#hdcv', '#mcv'].forEach(function (s) { $(s).href = cvUrl(lang); });
    $('#lbx').setAttribute('aria-label', t(U.close)); $('#mclose').setAttribute('aria-label', t(U.close)); $('#lbp').setAttribute('aria-label', t(U.prev)); $('#lbn').setAttribute('aria-label', t(U.next));
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    pathify(document);
    initReveal();
    initCounters();
    var V = window.VIZ || {};
    var ctx = { T: T, t: t, F: F, num: num, fmt: fmt, esc: esc, U: U, D: D, lang: lang, MO: MO, FINE: FINE, obs: obs, LTE_TABS: LTE_TABS, cur: setCursorLabel };
    ['beam', 'corridor', 'lte', 'scope', 'mimo', 'weather', 'fibre', 'edu', 'skills', 'rx'].forEach(function (k) {
      if (V[k]) { try { V[k](ctx); } catch (err) { if (window.console) console.error('viz ' + k, err); } }
    });
    initDrawers(); initGallery(); initContact(); initPeek(); initCells(); initPath(); initReadout();
    bindMagnetic();
    onScroll();
  }

  function navState(route) {
    var top = ROUTES[route].parent || route;
    $('#nav').innerHTML = NAV.map(function (n) { return '<a href="#' + n[0] + '"' + (n[0] === top ? ' class="on" aria-current="page"' : '') + '>' + t(n[1]) + '</a>'; }).join('') + '<span class="ind" aria-hidden="true"></span>';
    $('#mlinks').innerHTML = '<a href="#accueil" style="--i:0"' + (route === 'accueil' ? ' aria-current="page"' : '') + '>' + t(U.home) + '</a>' + NAV.map(function (n, i) { return '<a href="#' + n[0] + '" style="--i:' + (i + 1) + '"' + (n[0] === top ? ' aria-current="page"' : '') + '>' + t(n[1]) + '</a>'; }).join('');
    $('.brand', hd).setAttribute('href', '#accueil');
    requestAnimationFrame(moveInd);
  }
  function moveInd() {
    var nav = $('#nav'), ind = nav && nav.querySelector('.ind'); if (!ind) return;
    var a = nav.querySelector('a.on');
    if (!a) { ind.style.opacity = '0'; return; }
    ind.style.opacity = '1'; ind.style.width = a.offsetWidth - 24 + 'px'; ind.style.transform = 'translateX(' + (a.offsetLeft + 12) + 'px)';
  }
  window.addEventListener('resize', moveInd);

  /* page wipe: a sheet of paper with its grid sweeps up, the new page is mounted under it, the sheet leaves */
  var wipe = $('#wipe'), busy = false;
  function heroIn() { if (heroEl) { heroEl.getBoundingClientRect(); requestAnimationFrame(function () { heroEl.classList.add('in'); }); } }
  function go(route, opts) {
    opts = opts || {};
    closeMenu();
    if (route === current && !opts.force) { window.scrollTo({ top: 0, behavior: MO ? 'smooth' : 'auto' }); return; }
    var hash = route;
    var swap = function () {
      current = route;
      if (PATHS) { if (!opts.pop && location.pathname !== urlOf(route)) { try { history.pushState({ r: route }, '', urlOf(route)); } catch (e) {} } }
      else if (location.hash.replace(/^#/, '') !== hash && !(route === 'accueil' && !location.hash)) { try { location.hash = hash; } catch (e) {} }
      render(route);
      window.scrollTo(0, 0);
      heroIn();
      var h1 = $('#pt', view); if (h1 && !opts.first) { h1.setAttribute('tabindex', '-1'); try { h1.focus({ preventScroll: true }); } catch (e) {} }
    };
    if (!MO || opts.instant) { swap(); return; }
    if (busy) return; busy = true;
    $('b', wipe).textContent = ROUTES[route].label();
    wipe.classList.remove('out'); wipe.classList.add('on');
    setTimeout(function () {
      swap();
      wipe.classList.add('out');
      setTimeout(function () { wipe.classList.remove('on', 'out'); busy = false; }, 760);
    }, 640);
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var top = e.target.closest('[data-top]');
    if (top) { e.preventDefault(); window.scrollTo({ top: 0, behavior: MO ? 'smooth' : 'auto' }); return; }
    var sc = e.target.closest('[data-scroll]');
    if (sc) { e.preventDefault(); var el = document.getElementById(sc.dataset.scroll); if (el) { window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: MO ? 'smooth' : 'auto' }); } return; }
    var a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    var href = a.getAttribute('href'), r = null;
    if (href.charAt(0) === '#') r = routeOf(href);
    else if (PATHS && href.charAt(0) === '/') r = routeOfPath(href.split('#')[0]);
    if (!r) return;
    e.preventDefault();
    go(r);
  });
  window.addEventListener('hashchange', function () { if (PATHS) return; var r = routeOf(location.hash); if (r && r !== current) go(r); });
  window.addEventListener('popstate', function () {
    if (!PATHS) return;
    var r = routeOfPath(location.pathname); if (!r) return;
    var l = location.pathname.slice(1, 3);
    if (l !== lang) { lang = l; render(r); current = r; heroIn(); return; }
    if (r !== current) go(r, { pop: true });
  });
  $('#skip').addEventListener('click', function (e) { e.preventDefault(); var h = $('#pt', view); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); } });

  /* ---------------- reveal and counters ---------------- */
  function initReveal() {
    var els = $$('.rv, .split, .kpi, .p-vis', view).filter(function (el) { return !el.closest('[data-hero]'); });
    if (!MO || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in', 'seen'); }); return; }
    var o = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in', 'seen'); o.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });
    els.forEach(function (el) { o.observe(el); });
    obs.push(o);
  }
  function countTo(el) {
    var raw = el.dataset.count;
    var m = /^([\d,]*\.?\d+)(%?)$/.exec(raw);
    if (!m || !MO) { el.textContent = num(raw); return; }
    var target = parseFloat(m[1].replace(/,/g, '')), dec = (m[1].split('.')[1] || '').length, comma = m[1].indexOf(',') > -1, pct = m[2];
    var t0 = performance.now(), dur = 1500;
    function out(v) { var s = v.toFixed(dec); if (comma) s = Number(s).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }); return num(s + pct); }
    (function step(now) { var k = Math.min(1, (now - t0) / dur); var e = 1 - Math.pow(1 - k, 4); el.textContent = out(target * e); if (k < 1) requestAnimationFrame(step); })(t0);
  }
  function initCounters() {
    if (!MO || !('IntersectionObserver' in window)) return;
    var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { countTo(e.target); o.unobserve(e.target); } }); }, { threshold: .6 });
    $$('[data-count]', view).forEach(function (el) { if (!el.closest('.flip')) o.observe(el); });
    obs.push(o);
  }
  window.EMK = { countTo: countTo };

  /* the About path lights up as it scrolls past */
  function initPath() {
    var pth = $('#path', view); if (!pth || !('IntersectionObserver' in window)) return;
    var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('lit'); }); }, { rootMargin: '0px 0px -30% 0px' });
    $$('li', pth).forEach(function (li) { o.observe(li); });
    obs.push(o);
  }

  /* the readout plays through its four lines in thirty seconds, then starts again */
  function initReadout() {
    var ro = $('#ro', view); if (!ro) return;
    var rows = $$('dl > div', ro), ring = $('#roRing', ro), sec = $('#roSec', ro);
    if (!MO || !('IntersectionObserver' in window)) { ro.classList.add('still'); return; }
    var raf = 0, vis = false, hold = -1, last = -1, lastS = -1, acc = 0, prev = 0;
    function set(i, f) {
      if (i !== last) { rows.forEach(function (r, k) { r.classList.toggle('on', k === i); }); last = i; }
      rows[i].style.setProperty('--f', f.toFixed(3));
    }
    function frame(ts) {
      raf = 0; if (!vis) return;
      if (prev && hold < 0) acc += Math.min(ts - prev, 100);
      prev = ts;
      var T30 = (acc / 1000) % 30, i = hold >= 0 ? hold : Math.floor(T30 / 7.5), f = hold >= 0 ? 1 : (T30 % 7.5) / 7.5;
      set(i, f);
      ring.style.strokeDashoffset = (100 - T30 / 30 * 100).toFixed(2);
      var sc = Math.max(1, Math.ceil(30 - T30)); if (sc !== lastS) { sec.textContent = sc; lastS = sc; }
      raf = requestAnimationFrame(frame);
    }
    function go() { if (!raf && vis) { prev = 0; raf = requestAnimationFrame(frame); } }
    function take(k) { hold = k; ro.classList.add('held'); }
    function free(k) { hold = -1; ro.classList.remove('held'); acc = k * 7500; }
    rows.forEach(function (r, k) {
      r.addEventListener('pointerenter', function () { take(k); });
      r.addEventListener('focus', function () { take(k); });
      r.addEventListener('pointerleave', function () { if (document.activeElement !== r) free(k); });
      r.addEventListener('blur', function () { free(k); });
    });
    var io = new IntersectionObserver(function (es) { vis = es[0].isIntersecting; ro.classList.toggle('run', vis); if (vis) go(); }, { threshold: .25 });
    io.observe(ro);
    obs.push({ disconnect: function () { io.disconnect(); vis = false; if (raf) cancelAnimationFrame(raf); raf = 0; } });
  }

  /* ---------------- the "carreaux": grid cells that light up under the pointer ---------------- */
  var cellSets = [];
  function cellsOff() { cellSets.forEach(function (s) { s.off(); }); cellSets = []; }
  function initCells() {
    $$('[data-cells]', view).forEach(function (host) {
      var cv = $('canvas.cells', host); if (!cv) return;
      var g = cv.getContext('2d'); if (!g) return;
      var S = 48, lit = {}, W = 0, H = 0, raf = 0, vis = false, timer = 0, dpr = 1, gold = host.dataset.cells === 'gold';
      function size() { dpr = Math.min(window.devicePixelRatio || 1, 1.5); W = host.clientWidth; H = host.clientHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); }
      function light(cx, cy, a, warm) { if (cx < 0 || cy < 0 || cx * S > W || cy * S > H) return; var k = cx + ',' + cy; var c = lit[k]; if (!c || c.a < a) lit[k] = { x: cx, y: cy, a: a, w: warm }; kick(); }
      function frame() {
        raf = 0;
        g.clearRect(0, 0, W, H);
        var any = false;
        for (var k in lit) {
          var c = lit[k]; c.a *= .945;
          if (c.a < .02) { delete lit[k]; continue; }
          any = true;
          var col = gold ? (c.w ? '255,236,170' : '247,197,66') : (c.w ? '240,163,94' : '69,201,217');
          g.fillStyle = 'rgba(' + col + ',' + (c.a * .2).toFixed(3) + ')'; g.fillRect(c.x * S + 1, c.y * S + 1, S - 1, S - 1);
          g.strokeStyle = 'rgba(' + col + ',' + (c.a * .75).toFixed(3) + ')'; g.lineWidth = 1; g.strokeRect(c.x * S + .5, c.y * S + .5, S, S);
        }
        if (any && vis) raf = requestAnimationFrame(frame);
      }
      function kick() { if (!raf && vis) raf = requestAnimationFrame(frame); }
      function move(e) {
        var r = host.getBoundingClientRect(), cx = Math.floor((e.clientX - r.left) / S), cy = Math.floor((e.clientY - r.top) / S);
        light(cx, cy, 1, false);
        if (Math.random() < .35) light(cx + (Math.random() < .5 ? -1 : 1), cy + (Math.random() < .5 ? -1 : 1), .5, Math.random() < .3);
      }
      function twinkle() { if (!vis || document.hidden) return; light(Math.floor(Math.random() * W / S), Math.floor(Math.random() * H / S), .55 + Math.random() * .35, Math.random() < .35); }
      var ro = new ResizeObserver(size); ro.observe(host);
      var io = new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) kick(); });
      io.observe(host);
      if (MO) { host.addEventListener('pointermove', move); timer = setInterval(twinkle, host.closest('.tile') ? 900 : 420); }
      cellSets.push({ off: function () { ro.disconnect(); io.disconnect(); clearInterval(timer); cancelAnimationFrame(raf); host.removeEventListener('pointermove', move); } });
    });
  }

  /* ---------------- drawers, gallery, contact ---------------- */
  function initDrawers() {
    $$('details.cs', view).forEach(function (d) {
      var s = d.querySelector('summary'), inner = d.querySelector('.cs-in');
      s.addEventListener('click', function (e) {
        if (!MO || !inner.animate) return;
        e.preventDefault();
        if (d.open) {
          var h = inner.offsetHeight;
          var a = inner.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.65,0,.35,1)' });
          a.onfinish = function () { d.open = false; };
        } else {
          d.open = true;
          var h2 = inner.offsetHeight;
          inner.animate([{ height: '0px', opacity: 0 }, { height: h2 + 'px', opacity: 1 }], { duration: 720, easing: 'cubic-bezier(.2,.75,.15,1)' });
        }
      });
    });
  }
  var LB = { list: [], i: 0 };
  function lbShow(i, dir) {
    var n = LB.list.length; if (!n) return;
    LB.i = (i + n) % n;
    var b = LB.list[LB.i], img = $('#lbimg');
    img.src = b.dataset.lb; img.alt = b.querySelector('img').alt; $('#lbcap').textContent = b.dataset.cap;
    $('#lbc').textContent = (LB.i + 1) + ' / ' + n;
    $('.lbnav', $('#lb')).hidden = n < 2;
    if (dir && MO && img.animate) img.animate([{ opacity: 0, transform: 'translateX(' + (dir * 24) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.2,.75,.15,1)' });
  }
  function initGallery() {
    var lb = $('#lb');
    $$('[data-lb]', view).forEach(function (b) {
      b.addEventListener('click', function () {
        var gal = b.closest('.gal') || b.parentNode;
        LB.list = $$('[data-lb]', gal); lbShow(LB.list.indexOf(b), 0);
        if (lb.showModal) { try { lb.showModal(); } catch (e) { lb.setAttribute('open', ''); } } else lb.setAttribute('open', '');
        if (MO && lb.animate) lb.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.75,.15,1)' });
      });
    });
  }
  (function () {
    var lb = $('#lb');
    function close() { if (lb.close) lb.close(); else lb.removeAttribute('open'); }
    $('#lbx').addEventListener('click', close);
    $('#lbp').addEventListener('click', function () { lbShow(LB.i - 1, -1); });
    $('#lbn').addEventListener('click', function () { lbShow(LB.i + 1, 1); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); lbShow(LB.i + 1, 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); lbShow(LB.i - 1, -1); }
    });
    var sx = null;
    lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (sx == null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50) lbShow(LB.i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    }, { passive: true });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  })();
  function copyText(txt, ok, fail) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt).then(ok, fail); return; }
    } catch (e) {}
    try { var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); var r = document.execCommand('copy'); document.body.removeChild(ta); (r ? ok : fail)(); } catch (e2) { fail(); }
  }
  function initContact() {
    var c = ui.contact;
    var cp = $('#cpMail', view);
    if (cp) cp.addEventListener('click', function () {
      copyText(D.profile.email, function () { cp.textContent = T(c.copied); cp.classList.add('ok'); setTimeout(function () { cp.textContent = T(c.copy); cp.classList.remove('ok'); }, 2200); }, function () { cp.textContent = D.profile.email; });
    });
    var cp2 = $('#cpMail2', view);
    if (cp2) cp2.addEventListener('click', function () {
      var orig = cp2.innerHTML;
      copyText(D.profile.email, function () { cp2.innerHTML = esc(T(c.copied)) + ' <span class="bi" aria-hidden="true">✓</span>'; setTimeout(function () { cp2.innerHTML = orig; }, 2200); }, function () {});
    });
    var f = $('#cform', view); if (!f) return;
    function body() {
      var n = $('#f-name').value.trim(), co = $('#f-co').value.trim(), m = $('#f-mail').value.trim(), msg = $('#f-msg').value.trim();
      if (!n || !m || !msg) { $('#f-err').style.color = ''; $('#f-err').textContent = T(c.required); return null; }
      $('#f-err').textContent = '';
      return { subject: T(c.subject), text: msg + '\n\n— ' + n + (co ? ', ' + co : '') + '\n' + m };
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var b = body(); if (!b) return;
      var a = document.createElement('a'); a.href = 'mailto:' + D.profile.email + '?subject=' + encodeURIComponent(b.subject) + '&body=' + encodeURIComponent(b.text); a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    });
    $('#f-copy').addEventListener('click', function () {
      var b = body(); if (!b) return;
      copyText(b.subject + '\n\n' + b.text, function () { $('#f-err').style.color = 'var(--cy2)'; $('#f-err').textContent = T(U.copiedMsg); }, function () { $('#f-err').textContent = D.profile.email; });
    });
  }

  /* ---------------- project list preview ---------------- */
  var peek = $('#peek');
  function initPeek() {
    peek.classList.remove('on');
    if (!FINE || !MO) return;
    var links = $$('[data-peek]', view);
    peek.innerHTML = links.map(function (a) { return '<img src="' + a.dataset.peek + '" alt="" loading="lazy" style="' + (a.dataset.contain ? 'object-fit:contain;object-position:50% 50%' : '') + '">'; }).join('');
    var imgs = $$('img', peek);
    links.forEach(function (a, i) {
      a.addEventListener('pointerenter', function () { imgs.forEach(function (im, k) { im.classList.toggle('on', k === i); }); peek.classList.add('on'); });
      a.addEventListener('pointerleave', function () { peek.classList.remove('on'); });
    });
  }

  /* header behaviour + brand signal bars + parallax: one scroll loop */
  var lastY = window.scrollY, ticking = false;
  var bars = $$('.brand .bars i', hd);
  function onScroll() {
    var y = window.scrollY;
    var hh = hd.offsetHeight || 64;
    var heroH = heroEl ? heroEl.offsetHeight : 0;
    hd.classList.toggle('ov', y < heroH - hh);
    hd.classList.toggle('solid', y >= heroH - hh);
    if (y > 420 && y > lastY + 4 && !document.body.classList.contains('menu')) hd.classList.add('hide');
    else if (y < lastY - 4 || y < 420) hd.classList.remove('hide');
    lastY = y;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? y / max : 0;
    bars.forEach(function (b, i) { b.style.setProperty('--f', Math.max(0, Math.min(1, p * 4 - i)).toFixed(3)); });
    if (MO) {
      var vh = window.innerHeight;
      $$('.band-rx [data-ph], .rail-ph .ph-img, .pn-a .ph-img, .band-edu .ph-img', view).forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var c = (r.top + r.height / 2 - vh / 2);
        var img = el.querySelector('img'); if (img) img.style.transform = 'translate3d(0,' + (-c * .08).toFixed(1) + 'px,0) scale(1.08)';
      });
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* header photo: mouse parallax and a slow push-in on scroll */
  if (MO) {
    var pmx = 0, pmy = 0, tpx = 0, tpy = 0;
    if (FINE) window.addEventListener('pointermove', function (e) { tpx = (e.clientX / window.innerWidth - .5); tpy = (e.clientY / window.innerHeight - .5); }, { passive: true });
    (function loop() {
      pmx += (tpx - pmx) * .06; pmy += (tpy - pmy) * .06;
      if (phImg && phImg.isConnected && window.scrollY < window.innerHeight * 1.2) phImg.style.transform = 'translate3d(' + (-pmx * 18).toFixed(2) + 'px,' + (-pmy * 12 + window.scrollY * .22).toFixed(2) + 'px,0) scale(1.06)';
      requestAnimationFrame(loop);
    })();
  }

  /* mobile menu */
  var mnav = $('#mnav'), mbtn = $('#mbtn');
  function closeMenu() { mnav.classList.remove('open'); mbtn.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu'); }
  mbtn.addEventListener('click', function () { mnav.classList.add('open'); mbtn.setAttribute('aria-expanded', 'true'); document.body.classList.add('menu'); setTimeout(function () { var a = $('#mlinks a'); if (a) a.focus(); }, 300); });
  $('#mclose').addEventListener('click', closeMenu);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* language: re-render the same page in place */
  $$('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.lang === lang) return;
      var y = window.scrollY;
      lang = b.dataset.lang;
      try { localStorage.setItem('emk-lang', lang); } catch (e) {}
      if (PATHS) { try { history.replaceState({ r: current }, '', urlOf(current) + location.hash); } catch (e) {} }
      closeMenu();
      render(current);
      if (heroEl) heroEl.classList.add('in', 'now');
      $$('.rv, .split, .kpi, .p-vis', view).forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < window.innerHeight) el.classList.add('in', 'seen'); });
      window.scrollTo(0, y);
    });
  });

  /* ---------------- magnetic buttons + cursor ---------------- */
  var cur = $('#cur'), curLab = cur.querySelector('span');
  function setCursorLabel(s) { if (!FINE || !MO) return; if (s) { curLab.textContent = s; cur.classList.add('lab'); } else cur.classList.remove('lab'); }
  function bindMagnetic() {
    if (!FINE || !MO) return;
    $$('.mag').forEach(function (b) {
      if (b._mag) return; b._mag = 1;
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); b.style.setProperty('--bx', (dx * .22).toFixed(1) + 'px'); b.style.setProperty('--by', (dy * .32).toFixed(1) + 'px'); });
      b.addEventListener('pointerleave', function () { b.style.setProperty('--bx', '0px'); b.style.setProperty('--by', '0px'); });
    });
  }
  if (FINE && MO) {
    var cx = -100, cy = -100, tx = -100, ty = -100;
    window.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; cur.classList.add('on'); }, { passive: true });
    document.addEventListener('pointerleave', function () { cur.classList.remove('on'); });
    document.addEventListener('pointerover', function (e) {
      var lab = e.target.closest('[data-cur]');
      if (lab) { curLab.textContent = lab.dataset.cur; cur.classList.add('lab'); cur.classList.remove('big'); return; }
      cur.classList.remove('lab');
      cur.classList.toggle('big', !!e.target.closest('a,button,summary,input,textarea,[role=tab]'));
    });
    (function loop() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)'; requestAnimationFrame(loop); })();
    var px2 = 0, py2 = 0, tx2 = 0, ty2 = 0;
    window.addEventListener('pointermove', function (e) { tx2 = e.clientX + 150; ty2 = e.clientY; }, { passive: true });
    (function loop2() { px2 += (tx2 - px2) * .12; py2 += (ty2 - py2) * .12; var rot = Math.max(-8, Math.min(8, (tx2 - px2) * .04)); peek.style.transform = 'translate3d(' + px2.toFixed(1) + 'px,' + py2.toFixed(1) + 'px,0) translate(-50%,-50%) rotate(' + rot.toFixed(2) + 'deg)'; requestAnimationFrame(loop2); })();
  }

  /* ---------------- intro, then the first page ---------------- */
  function runIntro(done) {
    var intro = $('#intro');
    var seen = false;
    try { seen = sessionStorage.getItem('emk-intro') === '1'; } catch (e) {}
    if (!MO || seen) { intro.classList.add('done'); done(); return; }
    try { sessionStorage.setItem('emk-intro', '1'); } catch (e) {}
    var mod = $('#introMod');
    var d = 'M0 60';
    for (var x = 0; x <= 1000; x += 4) { var env = Math.exp(-Math.pow((x - 500) / 210, 2)); d += ' L' + x + ' ' + (60 + Math.sin(x * .09) * 34 * env).toFixed(1); }
    mod.setAttribute('d', d);
    var finished = false;
    function finish() { if (finished) return; finished = true; intro.classList.add('go'); done(); setTimeout(function () { intro.classList.add('done'); }, 1100); }
    var ready = document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 900); })]) : Promise.resolve();
    ready.then(function () { setTimeout(finish, 950); });
    intro.style.pointerEvents = 'auto';
    intro.addEventListener('click', finish);
    document.addEventListener('keydown', finish, { once: true });
  }

  var first = PATHS ? (routeOfPath(location.pathname) || 'accueil') : (routeOf(location.hash) || 'accueil');
  current = first;
  render(first);
  runIntro(heroIn);
})();
