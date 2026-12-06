import { getImageProps } from "next/image";

/**
 * Photographic backgrounds commissioned for the site (originals in /assets/backgrounds).
 * Each photo has a desktop file (16:9) and a mobile crop (4:5) centred on its subject, so that
 * phones get art-directed framing instead of a squeezed desktop image.
 * They are purely decorative: every technical figure on the site stays a real project figure.
 */
export const photos = {
  rail: { d: "/images/bg/rail.webp", m: "/images/bg/rail-m.webp" },
  tower: { d: "/images/bg/tower.webp", m: "/images/bg/tower-m.webp" },
  city: { d: "/images/bg/city.webp", m: "/images/bg/city-m.webp" },
  fibre: { d: "/images/bg/fibre.webp", m: "/images/bg/fibre-m.webp" },
  arch: { d: "/images/bg/arch.webp", m: "/images/bg/arch-m.webp" },
  // Page headers
  summit: { d: "/images/bg/summit.webp", m: "/images/bg/summit-m.webp" },
  coverage: { d: "/images/bg/coverage.webp", m: "/images/bg/coverage-m.webp" },
  viaduct: { d: "/images/bg/viaduct.webp", m: "/images/bg/viaduct-m.webp" },
  rf: { d: "/images/bg/rf.webp", m: "/images/bg/rf-m.webp" },
  theory: { d: "/images/bg/theory.webp", m: "/images/bg/theory-m.webp" },
  lounge: { d: "/images/bg/lounge.webp", m: "/images/bg/lounge-m.webp" },
  // Education degrees and case-study headers
  degrees: { d: "/images/bg/degrees.webp", m: "/images/bg/degrees-m.webp" },
  weather: { d: "/images/bg/weather.webp", m: "/images/bg/weather-m.webp" },
  transmission: { d: "/images/bg/transmission.webp", m: "/images/bg/transmission-m.webp" },
  mimo: { d: "/images/bg/mimo.webp", m: "/images/bg/mimo-m.webp" },
} as const;

export type PhotoName = keyof typeof photos;

/**
 * A full-bleed background picture. `grade` is a class from globals.css (.grade-*) that applies the
 * photo's own overlay; `fade` dissolves the bottom (and optionally the top) edge into the section colour.
 */
export default function Photo({
  name,
  grade,
  className = "",
  imgClassName = "object-cover",
  fade = "bottom",
  priority = false,
  drift = false,
}: {
  name: PhotoName;
  grade: string;
  className?: string;
  imgClassName?: string;
  fade?: "none" | "bottom" | "both";
  priority?: boolean;
  drift?: boolean;
}) {
  const p = photos[name];
  const common = { alt: "", sizes: "100vw", priority, fill: true } as const;
  const { props: { srcSet: desktop } } = getImageProps({ ...common, src: p.d });
  const { props: mobile } = getImageProps({ ...common, src: p.m });
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute overflow-hidden ${fade === "bottom" ? "fade-b" : fade === "both" ? "fade-tb" : ""} ${className}`}>
      <picture>
        <source media="(min-width: 768px)" srcSet={desktop ?? p.d} sizes="100vw" />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img {...mobile} className={`${imgClassName} ${drift ? "drift" : ""}`} />
      </picture>
      <div className={`absolute inset-0 ${grade}`} />
      {/* The site's grid continues over the picture, so the photo sits inside the same "screen". */}
      <div className="photo-grid absolute inset-0" />
    </div>
  );
}
