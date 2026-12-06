import { CarrierTrace } from "@/components/art";
import Photo, { type PhotoName } from "@/components/Photo";

const grade = (p: PhotoName) => `grade-${p}`;

/** Page opening: a "stage" of the transmission chain, a very wide title and the lead. */
export default function Intro({
  stage,
  title,
  lead,
  children,
  photo,
}: {
  photo?: PhotoName;
  stage: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className={`${photo ? "dusk" : "night"} relative overflow-hidden`}>
      {photo && <Photo name={photo} grade={grade(photo)} fade="none" priority className="inset-0" imgClassName="h-full w-full object-cover object-[65%_60%] md:object-[75%_55%]" />}
      <CarrierTrace className="pointer-events-none absolute inset-x-0 bottom-[-40px] h-[180px] w-full opacity-40" />
      <div className={`wrap relative pb-16 pt-14 sm:pb-20 ${photo ? "sm:pt-32 lg:pb-28" : "sm:pt-20"}`}>
        <p className="stage rise">{stage}</p>
        <h1 className="rise mt-6 max-w-5xl text-[clamp(40px,7.4vw,96px)] uppercase">{title}</h1>
        {lead && <p className="rise mt-6 max-w-2xl text-[18px] leading-relaxed text-white/75 sm:text-[20px]">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

/** Section label used across pages: a channel number and a name, like a band plan. */
export function Channel({ n, label, dark = false }: { n: string; label: string; dark?: boolean }) {
  return (
    <div className={`flex items-center gap-4 ${dark ? "text-cyan" : "text-electric"}`}>
      <span className="mono shrink-0 whitespace-nowrap text-[13px]">CH-{n}</span>
      <span aria-hidden="true" className={`h-px w-10 shrink-0 ${dark ? "bg-cyan/60" : "bg-electric/50"}`} />
      <span className={`mono text-[13px] uppercase tracking-[0.12em] ${dark ? "text-white/70" : "text-grey"}`}>{label}</span>
    </div>
  );
}
