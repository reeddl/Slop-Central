import { PART_LABELS, type BowlPart } from "@/lib/bowl-types";

/**
 * A bowl seen from above, split into its parts: base across the bottom half,
 * protein and toppings on top, and the sauce drizzled across. It stands in for
 * a photo until a bowl has one, and labels the build on a bowl's own page.
 */

const PART_FILL: Record<BowlPart, string> = {
  base: "var(--color-part-base)",
  protein: "var(--color-part-protein)",
  sauce: "var(--color-part-sauce)",
  toppings: "var(--color-part-toppings)",
};

// A small, stable number from the slug, so each bowl gets its own spin and
// sprinkle without any randomness between renders.
function seed(text: string): number {
  let h = 7;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  return h;
}

export function BowlDiagram({
  slug,
  labels = false,
  className,
}: {
  slug: string;
  labels?: boolean;
  className?: string;
}) {
  const s = seed(slug);
  const turn = (s % 8) * 45 - 20;
  // Topping dots placed around the top-right quarter.
  const dots = Array.from({ length: 9 }, (_, i) => {
    const a = (Math.PI / 2) * ((i * 0.37 + ((s >> i) % 7) / 20) % 1);
    const r = 22 + (((s >> (i + 3)) % 5) * 5);
    return { x: 100 + r * Math.cos(-a), y: 100 + r * Math.sin(-a), big: (s >> i) % 3 === 0 };
  });

  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="The bowl's build: base, protein, sauce and toppings">
      <circle cx="100" cy="104" r="88" fill="#1e1a16" />
      <circle cx="100" cy="100" r="88" fill="#fffaf0" stroke="#1e1a16" strokeWidth="4" />
      <g transform={`rotate(${turn} 100 100)`}>
        {/* Base: the bottom half. */}
        <path d="M24 100a76 76 0 0 0 152 0z" fill={PART_FILL.base} stroke="#1e1a16" strokeWidth="3" />
        {/* Rice-ish texture on the base. */}
        {Array.from({ length: 14 }, (_, i) => (
          <ellipse
            key={i}
            cx={44 + ((i * 37) % 112)}
            cy={118 + ((i * 23) % 40)}
            rx="4"
            ry="2"
            fill="#fffaf0"
            opacity="0.55"
            transform={`rotate(${(i * 40) % 180} ${44 + ((i * 37) % 112)} ${118 + ((i * 23) % 40)})`}
          />
        ))}
        {/* Protein: the top-left quarter. */}
        <path d="M100 100H24a76 76 0 0 1 76-76z" fill={PART_FILL.protein} stroke="#1e1a16" strokeWidth="3" />
        <path d="M52 62l14 8M44 80l14 6M70 46l10 12" stroke="#1e1a16" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
        {/* Toppings: the top-right quarter, scattered. */}
        <path d="M100 100V24a76 76 0 0 1 76 76z" fill="var(--color-pickle-light)" stroke="#1e1a16" strokeWidth="3" />
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={d.big ? 6 : 4}
            fill={i % 3 === 0 ? PART_FILL.toppings : i % 3 === 1 ? "#e8462a" : "#fffaf0"}
            stroke="#1e1a16"
            strokeWidth="2"
          />
        ))}
        {/* Sauce: a zigzag drizzle across everything. */}
        <path
          d="M40 128c10-30 20 10 30-20s20 10 30-20 20 10 30-20 20 10 30-20"
          fill="none"
          stroke="#1e1a16"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40 128c10-30 20 10 30-20s20 10 30-20 20 10 30-20 20 10 30-20"
          fill="none"
          stroke={PART_FILL.sauce}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {labels && (
        <g className="font-display" fontWeight="800" fontSize="13">
          {(["protein", "toppings", "sauce", "base"] as const).map((part, i) => {
            const pos = [
              { x: 4, y: 16, anchor: "start" },
              { x: 196, y: 16, anchor: "end" },
              { x: 4, y: 196, anchor: "start" },
              { x: 196, y: 196, anchor: "end" },
            ][i] as { x: number; y: number; anchor: "start" | "end" };
            return (
              <text key={part} x={pos.x} y={pos.y} textAnchor={pos.anchor} fill="#1e1a16">
                {PART_LABELS[part].toUpperCase()}
              </text>
            );
          })}
        </g>
      )}
    </svg>
  );
}
