"use client";

import Image from "next/image";
import { useState } from "react";
import { num, t, type L, type Lang } from "@/lib/i18n";

const L = (en: string, fr: string): L => ({ en, fr });

type Tab = {
  id: string;
  label: string;
  a: { src: string; stat?: string; note: L };
  b: { src: string; stat?: string; note: L };
  verdict: L;
};

/** Same network, two cities in one: switch the indicator, compare zone A and zone B side by side. */
const tabs: Tab[] = [
  {
    id: "rsrp",
    label: "RSRP",
    a: { src: "/images/lte/zone-a-rsrp-b3.webp", stat: "68.8%", note: L("above the same threshold at 1800 MHz (100% at 800 MHz)", "au-dessus du même seuil à 1 800 MHz (100 % à 800 MHz)") },
    b: { src: "/images/lte/zone-b-rsrp-b3.webp", stat: "52.1%", note: L("above the indoor threshold at 1800 MHz (83.0% at 800, 36.0% at 2600)", "au-dessus du seuil indoor à 1 800 MHz (83,0 % à 800, 36,0 % à 2 600)") },
    verdict: L("Coverage: dense sites cover the city centre; the relief masks the port's slopes.", "Couverture : la densité de sites couvre le centre-ville ; le relief masque les versants du port."),
  },
  {
    id: "cinr",
    label: "C/(I+N)",
    a: { src: "/images/lte/zone-a-cinr-b3.webp", stat: "25.4%", note: L("of the area reaches the C/(I+N) threshold at 1800 MHz (21.7% at 800)", "de la zone atteint le seuil de C/(I+N) à 1 800 MHz (21,7 % à 800)") },
    b: { src: "/images/lte/zone-b-cinr-b3.webp", note: L("Fewer, sparser sites: interference is not the first limit here.", "Des sites moins nombreux et plus espacés : l'interférence n'est pas la première limite.") },
    verdict: L("Quality: in the dense centre, the signal is there but interference makes it unusable.", "Qualité : dans le centre dense, le signal est là mais l'interférence le rend inexploitable."),
  },
  {
    id: "thr",
    label: L("Throughput", "Débit").en,
    a: { src: "/images/lte/zone-a-throughput.webp", stat: "15.7%", note: L("of the area reaches 2 Mbit/s with carrier aggregation, Cat 6 (30.2% with Cat 8)", "de la zone atteint 2 Mbit/s avec agrégation, cat. 6 (30,2 % en cat. 8)") },
    b: { src: "/images/lte/zone-b-throughput.webp", stat: "65.6%", note: L("of the area reaches 2 Mbit/s with carrier aggregation, Cat 6", "de la zone atteint 2 Mbit/s avec agrégation, cat. 6") },
    verdict: L("Throughput: the port, limited by coverage, ends up faster than the city centre.", "Débit : le port, limité par la couverture, finit plus rapide que le centre-ville."),
  },
];

export default function LteCompare({ lang }: { lang: Lang }) {
  const [i, setI] = useState(0);
  const label = (x: Tab) => (x.id === "thr" ? t(L("Throughput", "Débit"), lang) : x.label);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") setI((i + 1) % tabs.length);
    if (e.key === "ArrowLeft") setI((i + tabs.length - 1) % tabs.length);
  };
  return (
    <div className="night border border-white/10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
        <div role="tablist" aria-label={t(L("Indicator", "Indicateur"), lang)} className="flex gap-1" onKeyDown={onKey}>
          {tabs.map((x, k) => (
            <button
              key={x.id}
              role="tab"
              id={`tab-${x.id}`}
              aria-selected={k === i}
              aria-controls={`lte-panel-${x.id}`}
              data-lte-tab={k}
              tabIndex={k === i ? 0 : -1}
              onClick={() => setI(k)}
              className={`mono min-h-[40px] px-4 text-[13px] transition-colors ${k === i ? "bg-cyan text-night" : "text-white/70 hover:text-white"}`}
            >
              {label(x)}
            </button>
          ))}
        </div>
        <span className="anno">{t(L("Atoll 3.3.0 predictions · not measurements", "Prédictions Atoll 3.3.0 · pas des mesures"), lang)}</span>
      </div>
      {tabs.map((tb, k) => (
        <div key={tb.id} id={`lte-panel-${tb.id}`} role="tabpanel" aria-labelledby={`tab-${tb.id}`} hidden={k !== i} data-lte-panel={k}>
          <div className="grid gap-px bg-white/10 md:grid-cols-2">
            {([["A", tb.a, L("Zone A · city centre", "Zone A · centre-ville")], ["B", tb.b, L("Zone B · Tanger Med port", "Zone B · port Tanger Med")]] as const).map(([z, d, name]) => (
              <figure key={z} className="bg-night p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-[18px] font-extrabold uppercase [font-stretch:125%]">{t(name, lang)}</span>
                  <span className="mono text-[12px] text-cyan">1800 MHz</span>
                </div>
                <div className="relative mt-4 aspect-square overflow-hidden bg-white">
                  <Image src={d.src} alt={`${label(tb)} · ${t(name, lang)}`} fill sizes="(min-width:768px) 560px, 92vw" className="object-contain" />
                </div>
                <figcaption className="mt-4 flex items-baseline gap-3">
                  {d.stat && <span className="font-display text-[34px] font-extrabold leading-none text-cyan [font-stretch:125%]">{num(d.stat, lang)}</span>}
                  <span className="text-[14.5px] text-white/75">{t(d.note, lang)}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="border-t border-white/10 px-5 py-4 text-[16px] font-semibold text-white">{t(tb.verdict, lang)}</p>
        </div>
      ))}
    </div>
  );
}
