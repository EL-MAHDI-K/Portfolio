import Image from "next/image";

/**
 * Institution logos supplied by Mehdi (originals in /mnt/project-files uploads), trimmed to 200 px high.
 * The university logos are dark blue, so on dark sections they are shown in a white monochrome version;
 * the ONCF logo is orange and reads on both light and dark backgrounds without one.
 */
export const logos = {
  oncf: { src: "/images/logos/oncf.webp", w: 495, alt: "ONCF" },
  "ibn-tofail": { src: "/images/logos/ibn-tofail.webp", w: 178, alt: "Université Ibn Tofail" },
  ist: { src: "/images/logos/ist.webp", w: 244, alt: "Master IST · Ingénierie des Systèmes de Télécommunications" },
  "um5-fsr": { src: "/images/logos/um5-fsr.webp", w: 421, alt: "Université Mohammed V · Faculté des Sciences de Rabat" },
} as const;

export type LogoName = keyof typeof logos;

export default function Logo({ name, h = 40, plate = false, white = false, className = "" }: { name: LogoName; h?: number; plate?: boolean; white?: boolean; className?: string }) {
  const l = logos[name];
  // `white`: a monochrome white version (same transparency) for dark backgrounds, without a plate.
  const src = white ? l.src.replace(".webp", "-white.webp") : l.src;
  const img = <Image src={src} alt={l.alt} width={l.w} height={200} style={{ height: h, width: "auto" }} className="block" />;
  return plate ? <span className={`inline-flex items-center bg-white p-3 shadow-[0_8px_24px_-12px_rgb(0_0_0_/_.6)] ${className}`}>{img}</span> : <span className={`inline-flex ${className}`}>{img}</span>;
}
