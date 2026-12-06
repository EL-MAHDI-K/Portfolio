/** A small drawing per project, so that each one is recognisable in lists. */
import type { Project } from "@/content/projects";

export default function ProjectGlyph({ visual, className = "" }: { visual: Project["visual"]; className?: string }) {
  const c = "#22d3e6";
  const w = "#ffffff";
  const common = { viewBox: "0 0 160 90", className, "aria-hidden": true as const };
  switch (visual) {
    case "corridor":
      return (
        <svg {...common}>
          <line x1="6" y1="60" x2="154" y2="60" stroke={w} strokeOpacity=".5" strokeDasharray="5 4" />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x = 16 + i * 26, hot = i === 1 || i === 2;
            return (
              <g key={i}>
                <path d={`M${x} 30 L${x - 6} 58 M${x} 30 L${x + 6} 58`} stroke={hot ? "#ff5a36" : w} strokeWidth="1.5" fill="none" />
                <circle cx={x} cy="27" r="2.5" fill={hot ? "#ff5a36" : w} />
                {hot && <path d={`M${x - 9} 18 a12 12 0 0 1 18 0`} stroke="#ff5a36" fill="none" />}
              </g>
            );
          })}
          <text x="6" y="80" fill={c} fontSize="9" fontFamily="monospace">S1 … S6</text>
        </svg>
      );
    case "lte": {
      const hex = (cx: number, cy: number, r: number) =>
        Array.from({ length: 6 }, (_, k) => `${(cx + r * Math.cos((Math.PI / 3) * k)).toFixed(1)},${(cy + r * Math.sin((Math.PI / 3) * k)).toFixed(1)}`).join(" ");
      const cells: [number, number][] = [];
      for (let row = 0; row < 4; row++) for (let col = 0; col < 7; col++) cells.push([14 + col * 21, 12 + row * 22 + (col % 2 ? 11 : 0)]);
      return (
        <svg {...common}>
          {cells.map(([x, y], i) => (
            <polygon key={i} points={hex(x, y, 12)} fill={i % 5 === 0 ? c : "none"} fillOpacity=".35" stroke={c} strokeOpacity=".6" />
          ))}
        </svg>
      );
    }
    case "optics": {
      let d = "M0 45";
      for (let x = 10, up = true; x <= 160; x += 20, up = !up) d += ` L${x} ${up ? 30 : 60}`;
      return (
        <svg {...common}>
          <rect x="0" y="22" width="160" height="46" rx="23" fill="#1c2633" />
          <rect x="0" y="28" width="160" height="34" fill="#111a25" />
          <path d={d} stroke={c} strokeWidth="1.5" fill="none" />
        </svg>
      );
    }
    case "mimo":
      return (
        <svg {...common}>
          {Array.from({ length: 64 }).map((_, i) => (
            <rect key={i} x={50 + (i % 8) * 8} y={13 + Math.floor(i / 8) * 8} width="3.5" height="3.5" fill={c} />
          ))}
          <path d="M20 45 h20 M120 45 h20" stroke={w} strokeOpacity=".5" strokeDasharray="3 3" />
        </svg>
      );
    case "chain": {
      let p = "";
      let s = 7;
      for (let i = 0; i <= 160; i += 2) {
        s = (s * 16807) % 2147483647;
        const n = ((s / 2147483647) - 0.5) * 8;
        const v = (1 + 0.7 * Math.sin((i / 160) * Math.PI * 4)) * Math.sin(i / 3);
        p += `${i},${(45 - v * 16 + n).toFixed(1)} `;
      }
      return (
        <svg {...common}>
          <line x1="0" y1="45" x2="160" y2="45" stroke={c} strokeOpacity=".2" />
          <polyline points={p} fill="none" stroke={c} strokeWidth="1.2" />
        </svg>
      );
    }
    case "weather":
      return (
        <svg {...common}>
          <rect x="62" y="30" width="36" height="30" fill="none" stroke={w} strokeWidth="1.5" />
          <text x="80" y="49" fill={w} fontSize="9" fontFamily="monospace" textAnchor="middle">ESP32</text>
          {[14, 34, 50, 66, 82].map((y, i) => (
            <g key={i}>
              <circle cx="20" cy={y} r="3.5" fill="none" stroke={c} />
              <path d={`M24 ${y} L62 45`} stroke={c} strokeOpacity=".5" />
            </g>
          ))}
          <path d="M106 45 a10 10 0 0 1 0 -1 M110 36 a14 14 0 0 1 0 18 M118 30 a22 22 0 0 1 0 30 M126 24 a30 30 0 0 1 0 42" stroke={c} fill="none" />
        </svg>
      );
  }
}
