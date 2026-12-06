/**
 * The visual language of the site: oscilloscope traces, masts, cells and fibres.
 * Everything that carries data is drawn from the project reports (see content/*.ts).
 * Labels are HTML so they stay readable at every width; SVG only draws shapes.
 */
import Image from "next/image";
import { num, t, type L, type Lang } from "@/lib/i18n";
import { audit, ddl2, diagnosis, eventTimeline, hoBySite } from "@/content/oncf";

const L = (en: string, fr: string): L => ({ en, fr });
const fr = (lang: Lang, v: number, d = 1) => num(v.toFixed(d), lang);

/* ------------------------------------------------------------------ */
/* Hero: an AM-modulated carrier across the screen                     */
/* ------------------------------------------------------------------ */
export function CarrierTrace({ className = "" }: { className?: string }) {
  const W = 1600, H = 420, mid = H / 2;
  const pts: string[] = [];
  const env: string[] = [];
  const envB: string[] = [];
  for (let x = 0; x <= W; x += 2) {
    const m = 0.55 + 0.45 * Math.sin((x / W) * Math.PI * 3 - 0.6);
    const a = 150 * m * (0.35 + 0.65 * Math.sin((x / W) * Math.PI));
    pts.push(`${x},${(mid - a * Math.sin(x / 7.5)).toFixed(1)}`);
    if (x % 8 === 0) {
      env.push(`${x},${(mid - a).toFixed(1)}`);
      envB.push(`${x},${(mid + a).toFixed(1)}`);
    }
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={className} aria-hidden="true">
      <line x1="0" y1={mid} x2={W} y2={mid} stroke="#22d3e6" strokeOpacity=".25" strokeDasharray="2 6" />
      <polyline points={env.join(" ")} fill="none" stroke="#9ff0f8" strokeOpacity=".35" strokeDasharray="3 5" />
      <polyline points={envB.join(" ")} fill="none" stroke="#9ff0f8" strokeOpacity=".35" strokeDasharray="3 5" />
      <polyline className="draw" style={{ ["--len" as string]: "9000" }} points={pts.join(" ")} fill="none" stroke="#22d3e6" strokeWidth="1.6" strokeOpacity=".9" />
    </svg>
  );
}

/** Portrait as a two-tone print; colour returns on hover. Concentric rings = the transmitter. */
export function TxPortrait({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[380px]">
      <svg viewBox="0 0 400 400" className="absolute inset-[-18%] h-[136%] w-[136%]" aria-hidden="true">
        {[150, 178, 206, 234, 262].map((r, i) => (
          <circle key={r} cx="200" cy="200" r={r * 0.72} fill="none" stroke={i % 2 ? "#22d3e6" : "#ffffff"} strokeOpacity={0.5 - i * 0.08} strokeWidth={i === 0 ? 1.5 : 1} strokeDasharray={i > 2 ? "2 5" : undefined} />
        ))}
      </svg>
      <div className="group relative h-full w-full overflow-hidden rounded-full bg-[linear-gradient(160deg,#ffd3a1_0%,#f0a35e_45%,#2b3542_100%)] shadow-[0_30px_80px_-20px_rgb(240_163_94_/_0.45)]">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(min-width:1024px) 380px, 70vw"
          className="object-cover object-[50%_20%] mix-blend-multiply grayscale contrast-125 transition duration-700 group-hover:mix-blend-normal group-hover:grayscale-0 group-hover:contrast-100"
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Datasheet: the profile as a component specification                */
/* ------------------------------------------------------------------ */
export function Datasheet({ rows, lang }: { rows: { p: L; v: L; u?: string }[]; lang: Lang }) {
  return (
    <div className="sheet overflow-hidden">
      <div className="flex items-center justify-between border-b border-line bg-navy px-5 py-3 text-white">
        <span className="font-display text-[15px] font-extrabold uppercase [font-stretch:125%]">EK-2027</span>
        <span className="anno">{t(L("Datasheet · rev. Dec 2026", "Fiche technique · rév. déc. 2026"), lang)}</span>
      </div>
      <dl>
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-1 gap-1 border-b border-line px-5 py-4 last:border-0 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6">
            <dt className="anno !text-grey">{t(r.p, lang)}</dt>
            <dd className="text-[16px] font-medium">{t(r.v, lang)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ONCF figures, redrawn and anonymised                                */
/* ------------------------------------------------------------------ */
function Mast({ hot = false }: { hot?: boolean }) {
  const c = hot ? "#ff5a36" : "#ffffff";
  return (
    <svg viewBox="0 0 40 56" className="h-12 w-9" aria-hidden="true">
      <path d="M20 14 L12 54 M20 14 L28 54 M14.5 42 L25.5 42 M16.5 30 L23.5 30 M13 50 L27 50" stroke={c} strokeWidth="1.6" fill="none" />
      <circle cx="20" cy="11" r="3" fill={c} />
      <path d="M12 5 a11 11 0 0 0 0 12 M28 5 a11 11 0 0 1 0 12" stroke="#22d3e6" strokeWidth="1.3" fill="none" />
    </svg>
  );
}

/** Handover failure per GSM-R site (min–max of its two cells), drawn along the line. */
export function CorridorChart({ lang }: { lang: Lang }) {
  const max = 16;
  return (
    <figure className="night border border-white/10 p-5 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-[clamp(20px,2.4vw,28px)]">{t(L("Handover failure, site by site", "Échec de handover, site par site"), lang)}</h3>
        <span className="anno">{t(L("min–max of the two cells per site · 6–15 Aug 2026", "min–max des deux cellules par site · 6–15 août 2026"), lang)}</span>
      </div>
      <div className="relative mt-8 grid grid-cols-6 gap-1 sm:gap-3">
        {/* track */}
        <div aria-hidden="true" className="absolute inset-x-0 top-[46px] h-[6px] bg-[repeating-linear-gradient(90deg,#ffffff55_0_10px,transparent_10px_16px)]" />
        {hoBySite.map((s) => {
          const hot = s.max > 5.5 && s.site !== 1;
          return (
            <div key={s.site} className="relative flex flex-col items-center">
              <Mast hot={hot} />
              <span className={`mono mt-3 text-[12px] ${hot ? "text-hot" : "text-white/80"}`}>S{s.site}</span>
              <div className="relative mt-3 h-44 w-3 bg-white/8 sm:h-56 sm:w-4" role="img" aria-label={`Site ${s.site}: ${s.min}–${s.max}%`}>
                <div
                  className={`absolute inset-x-0 ${hot ? "bg-hot" : "bg-cyan"}`}
                  style={{ top: `${(s.min / max) * 100}%`, height: `max(3px, ${((s.max - s.min) / max) * 100}%)` }}
                />
              </div>
              <span className={`mono mt-2 text-center text-[11px] leading-tight sm:text-[12.5px] ${hot ? "text-hot" : "text-white/70"}`}>
                {s.max === 0 ? "0" : `${fr(lang, s.min, s.min < 1 ? 2 : 1)}–${fr(lang, s.max, s.max < 1 ? 2 : 1)}`}%
              </span>
            </div>
          );
        })}
        <div aria-hidden="true" className="pointer-events-none absolute left-[calc(16.66%+2px)] top-[-6px] w-[33.3%] border-x border-t border-hot/70 pt-1 text-center">
          <span className="mono relative -top-5 bg-night px-1 text-[11px] text-hot">{t(L("found", "trouvé"), lang)}</span>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-[-6px] w-[33.3%] border-x border-t border-cyan/70 text-center">
          <span className="mono relative -top-5 bg-night px-1 text-[11px] text-cyan">{t(L("reported", "signalé"), lang)}</span>
        </div>
      </div>
      <div className="mt-3 flex justify-between anno"><span>Tanger</span><span>{t(L("bar scale 0–16 %, top = 0", "échelle 0–16 %, haut = 0"), lang)}</span><span>{t(L("towards Kénitra →", "vers Kénitra →"), lang)}</span></div>
      <figcaption className="mt-6 max-w-3xl text-[14.5px] text-white/70">
        {t(L(
          "Redrawn from the internship report (handover tracing export, sites 1 to 6). Site identifiers simplified; cell, beacon and position identifiers removed.",
          "Redessiné d'après le rapport de stage (export du tracing handover, sites 1 à 6). Identifiants simplifiés ; identifiants de cellules, de balises et de positions retirés.",
        ), lang)}
      </figcaption>
    </figure>
  );
}

/** Six-axis audit of the Site 5–6 boundary: measured range against the alert zone. */
export function AuditGauges({ lang }: { lang: Lang }) {
  return (
    <figure className="sheet p-5 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-[clamp(20px,2.4vw,28px)]">{t(L("Site 5–6 boundary: six axes, all clear", "Frontière Site 5–6 : six axes, tous conformes"), lang)}</h3>
        <span className="anno">{t(L("20 May – 15 Aug 2026 · passive monitoring", "20 mai – 15 août 2026 · monitoring passif"), lang)}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-4 anno">
        <span className="flex items-center gap-2"><i className="inline-block h-2.5 w-6 bg-cyan" />{t(L("measured range", "plage mesurée"), lang)}</span>
        <span className="flex items-center gap-2"><i className="inline-block h-2.5 w-6 bg-[repeating-linear-gradient(135deg,#ff5a36_0_3px,transparent_3px_6px)]" />{t(L("alert zone", "zone d'alerte"), lang)}</span>
      </div>
      <ul className="mt-6 space-y-6">
        {audit.map((a, i) => {
          const { from, to, lo, hi, limit, bad } = a.scale;
          const pos = (v: number) => ((v - from) / (to - from)) * 100;
          const zone = bad === "below" ? { left: 0, width: pos(limit) } : { left: pos(limit), width: 100 - pos(limit) };
          return (
            <li key={i} className="grid gap-2 md:grid-cols-[14rem_minmax(0,1fr)_13rem] md:items-center md:gap-6">
              <span className="font-semibold">{t(a.axis, lang)}</span>
              <div className="relative h-4 bg-paper-2">
                {zone.width > 0 && <div className="absolute inset-y-0 bg-[repeating-linear-gradient(135deg,#ff5a3666_0_3px,transparent_3px_6px)]" style={{ left: `${zone.left}%`, width: `${zone.width}%` }} />}
                <div className="absolute inset-y-[-3px] bg-cyan" style={{ left: `${pos(lo)}%`, width: `max(4px, ${pos(hi) - pos(lo)}%)` }} />
              </div>
              <span className="text-[14px]">
                <span className="mono block text-ink">{t(a.measured, lang)}</span>
                <span className="block text-grey">{t(a.threshold, lang)}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <figcaption className="mt-6 text-[14px] text-grey">
        {t(L(
          "Redrawn from report tables 2.2 to 2.8. Each bar uses its own scale. Thresholds are usual GSM-R orders of magnitude, not values validated by ONCF.",
          "Redessiné d'après les tableaux 2.2 à 2.8 du rapport. Chaque barre a sa propre échelle. Les seuils sont des ordres de grandeur usuels du GSM-R, non validés par l'ONCF.",
        ), lang)}
      </figcaption>
    </figure>
  );
}

/** Where the 209 ETCS disconnections (DDL2) ended. */
export function Ddl2Split({ lang }: { lang: Lang }) {
  return (
    <figure className="sheet p-5 sm:p-8">
      <h3 className="text-[clamp(20px,2.4vw,28px)]">{t(L("209 ETCS disconnections, located", "209 déconnexions ETCS, localisées"), lang)}</h3>
      <p className="mt-2 text-[15px] text-grey">{t(L("End point of each DDL2 event (Disconnection During Level 2), Al Boraq fleet, three months.", "Point de fin de chaque événement DDL2 (Disconnection During Level 2), flotte Al Boraq, trois mois."), lang)}</p>
      <div className="mt-6 flex h-14 w-full overflow-hidden" role="img" aria-label="DDL2 split">
        {ddl2.map((d, i) => (
          <div key={i} className={`flex items-center justify-center border-r-2 border-white last:border-0 ${d.hot ? "bg-hot text-white" : "bg-paper-2 text-ink"}`} style={{ width: `${d.pct}%` }}>
            <span className="mono text-[13px] font-medium">{num(d.pct.toFixed(1), lang)}%</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex">
        <div className="w-[66.5%] border-t-2 border-hot pt-2 text-[14px] font-semibold text-hot">
          {t(L("66.5% at Site 2 (confirmed by Call Trace)", "66,5 % au Site 2 (confirmé par Call Trace)"), lang)}
        </div>
      </div>
      <ul className="mt-5 grid gap-2 text-[14px] sm:grid-cols-3">
        {ddl2.map((d, i) => (
          <li key={i} className="flex items-baseline gap-2">
            <i className={`inline-block h-2.5 w-2.5 shrink-0 ${d.hot ? "bg-hot" : "bg-paper-2 ring-1 ring-line"}`} />
            <span>{t(d.k, lang)} <span className="mono text-grey">· {d.n}</span></span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-5 text-[14px] text-grey">
        {t(L("Redrawn from report table 2.10; beacon group identifiers replaced by A and B. Recorded cause in 100% of cases: “Radio interface failure”.", "Redessiné d'après le tableau 2.10 ; identifiants de groupes de balises remplacés par A et B. Cause enregistrée dans 100 % des cas : « Radio interface failure »."), lang)}
      </figcaption>
    </figure>
  );
}

/** Reconstruction of one typical disconnection. */
export function EventTimeline({ lang }: { lang: Lang }) {
  return (
    <figure className="night border border-white/10 p-5 sm:p-8">
      <h3 className="text-[clamp(20px,2.4vw,28px)]">{t(L("Anatomy of one disconnection", "Anatomie d'une déconnexion"), lang)}</h3>
      <p className="mt-2 text-[15px] text-white/70">{t(L("The radio layer breaks first; ETCS follows, then recovers on its own in about thirty seconds.", "La couche radio cède en premier ; l'ETCS suit, puis se rétablit seul en une trentaine de secondes."), lang)}</p>
      <ol className="relative mt-8 grid gap-6 sm:grid-cols-4 sm:gap-4">
        <span aria-hidden="true" className="absolute left-[7px] top-2 bottom-2 w-px bg-white/25 sm:left-0 sm:right-0 sm:top-[7px] sm:bottom-auto sm:h-px sm:w-auto" />
        {eventTimeline.map((e, i) => (
          <li key={i} className="relative pl-8 sm:pl-0 sm:pt-8">
            <span aria-hidden="true" className={`absolute left-0 top-1 h-[15px] w-[15px] rounded-full sm:top-0 ${e.cut ? "bg-hot ring-4 ring-hot/30" : "border-2 border-cyan bg-night"}`} />
            <span className={`mono text-[13px] ${e.cut ? "text-hot" : "text-cyan"}`}>{e.t}</span>
            <p className="mt-1 font-semibold">{t(e.k, lang)}</p>
            <p className="anno mt-1">{t(e.d, lang)}</p>
          </li>
        ))}
      </ol>
      <figcaption className="mt-6 text-[14px] text-white/60">
        {t(L("Redrawn from report table 2.12. Times are relative to the cut; date, trainset and positions removed.", "Redessiné d'après le tableau 2.12. Temps relatifs à la coupure ; date, rame et positions retirées."), lang)}
      </figcaption>
    </figure>
  );
}

/** Diagnostic chain from the report's synthesis. */
export function DiagnosisChain({ lang }: { lang: Lang }) {
  return (
    <ol className="grid gap-0 md:grid-cols-4">
      {diagnosis.map((d, i) => (
        <li key={i} className={`relative border-l-4 p-5 md:border-l-0 md:border-t-4 ${i === diagnosis.length - 1 ? "border-hot bg-white" : "border-electric bg-white/60"}`}>
          <span className="mono text-[12.5px] text-grey">{`${i + 1}/4`}</span>
          <p className="mt-2 text-[15.5px] font-medium">{t(d, lang)}</p>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Optics: a fibre with total internal reflection and five splices     */
/* ------------------------------------------------------------------ */
export function Fibre({ lang, dark = true }: { lang: Lang; dark?: boolean }) {
  const chapters = [
    { n: 1, k: L("Light–matter interaction", "Interaction lumière–matière") },
    { n: 2, k: L("Semiconductors", "Semi-conducteurs") },
    { n: 3, k: L("Emitters · E/O", "Émetteurs · E/O") },
    { n: 5, k: L("Optical fibre", "Fibre optique") },
    { n: 4, k: L("Detectors · O/E", "Détecteurs · O/E") },
  ];
  const W = 1000, top = 34, bot = 86;
  let d = `M0 ${(top + bot) / 2}`;
  const seg = 50;
  for (let x = seg / 2, up = true; x <= W; x += seg, up = !up) d += ` L${x} ${up ? top + 3 : bot - 3}`;
  return (
    <figure>
      <svg viewBox={`0 0 ${W} 120`} className="h-auto w-full" aria-hidden="true">
        <rect x="0" y="18" width={W} height="84" rx="42" fill={dark ? "#1c2633" : "#e9ebe6"} />
        <rect x="0" y={top} width={W} height={bot - top} fill={dark ? "#111a25" : "#ffffff"} />
        <line x1="0" y1={top} x2={W} y2={top} stroke="#22d3e6" strokeOpacity=".35" />
        <line x1="0" y1={bot} x2={W} y2={bot} stroke="#22d3e6" strokeOpacity=".35" />
        <path id="ray" d={d} fill="none" stroke="#22d3e6" strokeWidth="1.6" className="draw" style={{ ["--len" as string]: "1600" }} />
        {chapters.map((_, i) => (
          <line key={i} x1={100 + i * 200} x2={100 + i * 200} y1="14" y2="106" stroke={dark ? "#ffffff" : "#111a25"} strokeOpacity=".5" strokeDasharray="3 4" />
        ))}
        <circle className="photon" r="5" fill="#ffffff">
          <animateMotion dur="5s" repeatCount="indefinite" path={d} />
        </circle>
      </svg>
      <ol className="mt-3 grid grid-cols-5 gap-2">
        {chapters.map((c) => (
          <li key={c.n} className="text-center">
            <span className={`mono text-[12px] ${dark ? "text-cyan" : "text-electric"}`}>Ch. {c.n}</span>
            <span className={`mt-1 block text-[12.5px] leading-snug sm:text-[14px] ${dark ? "text-white" : "text-ink"}`}>{t(c.k, lang)}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Massive MIMO arrays drawn to count                                   */
/* ------------------------------------------------------------------ */
export function MimoArrays({ lang }: { lang: Lang }) {
  const arrays = [
    { n: 2, cols: 2, label: "2×2", sub: L("4G", "4G") },
    { n: 8, cols: 4, label: "8×8", sub: L("4G", "4G") },
    { n: 64, cols: 8, label: "N = 64", sub: L("Massive MIMO", "Massive MIMO") },
    { n: 256, cols: 16, label: "N = 256", sub: L("Massive MIMO", "Massive MIMO") },
  ];
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {arrays.map((a) => {
        const rows = Math.ceil(a.n / a.cols), cell = 100 / 17;
        return (
          <figure key={a.n} className="flex flex-col items-center">
            <svg viewBox="0 0 100 100" className="h-28 w-28 sm:h-32 sm:w-32" role="img" aria-label={`${a.label} ${t(a.sub, lang)}`}>
              <rect x="1" y="1" width="98" height="98" fill="none" stroke="#22d3e6" strokeOpacity=".35" strokeDasharray="2 3" />
              {Array.from({ length: a.n }).map((_, i) => {
                const x = 50 - (a.cols * cell) / 2 + (i % a.cols) * cell + cell / 2;
                const y = 50 - (rows * cell) / 2 + Math.floor(i / a.cols) * cell + cell / 2;
                return <rect key={i} x={x - 1.6} y={y - 1.6} width="3.2" height="3.2" fill={a.n >= 64 ? "#22d3e6" : "#ffffff"} />;
              })}
            </svg>
            <figcaption className="mt-3 text-center">
              <span className="mono block text-[13px] text-white">{a.label}</span>
              <span className="anno">{t(a.sub, lang)}</span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* AM over AWGN: traces computed for this page                         */
/* ------------------------------------------------------------------ */
export function AmScopes({ lang }: { lang: Lang }) {
  const snrs = [5, 10, 20, 30];
  const W = 300, H = 120;
  const trace = (snr: number) => {
    let s = 12345 + snr;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());
    const sigma = Math.sqrt(0.5 / 10 ** (snr / 10));
    const p: string[] = [];
    for (let i = 0; i <= 600; i++) {
      const tt = i / 600;
      const v = (1 + 0.75 * Math.sin(2 * Math.PI * 2 * tt)) * Math.sin(2 * Math.PI * 20 * tt) + sigma * gauss();
      p.push(`${((i / 600) * W).toFixed(1)},${(H / 2 - v * 28).toFixed(1)}`);
    }
    return p.join(" ");
  };
  return (
    <figure>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {snrs.map((snr) => (
          <div key={snr} className="border border-white/15 bg-night p-2">
            <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" aria-hidden="true">
              {[1, 2, 3].map((k) => <line key={k} x1={(W / 4) * k} x2={(W / 4) * k} y1="0" y2={H} stroke="#22d3e6" strokeOpacity=".12" />)}
              <line x1="0" x2={W} y1={H / 2} y2={H / 2} stroke="#22d3e6" strokeOpacity=".2" />
              <polyline points={trace(snr)} fill="none" stroke="#22d3e6" strokeWidth="1" />
            </svg>
            <span className="mono mt-1 block text-[12px] text-cyan-2">SNR = {snr} dB</span>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-[13.5px] text-white/60">
        {t(L("Illustration computed for this page (AM, m = 0.75, AWGN), not a capture of the lab output.", "Illustration calculée pour cette page (AM, m = 0,75, AWGN), pas une capture du TP."), lang)}
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Block chain (weather station, Simulink)                             */
/* ------------------------------------------------------------------ */
export function BlockChain({ blocks, lang }: { blocks: L[]; lang: Lang }) {
  return (
    <ol className="flex flex-wrap items-center gap-2">
      {blocks.map((b, i) => (
        <li key={i} className="flex items-center gap-2">
          <span className="border border-white/25 px-3 py-2.5 text-[14px] font-medium text-white">{t(b, lang)}</span>
          {i < blocks.length - 1 && (
            <svg width="26" height="10" viewBox="0 0 26 10" aria-hidden="true"><path d="M0 5 Q3 1 6 5 T12 5 T18 5 L22 5 M19 1.5 L23 5 L19 8.5" stroke="#22d3e6" strokeWidth="1.4" fill="none" /></svg>
          )}
        </li>
      ))}
    </ol>
  );
}

export const weatherBlocks = [L("5 sensors", "5 capteurs"), L("ESP32", "ESP32"), L("Wi-Fi · MQTT", "Wi-Fi · MQTT"), L("Visualisation", "Visualisation")];
export const simulinkBlocks = [L("Message 1 kHz", "Message 1 kHz"), L("AM modulator", "Modulateur AM"), L("AWGN channel", "Canal AWGN"), L("Envelope detector", "Détecteur d'enveloppe"), L("Scopes", "Oscilloscopes")];
