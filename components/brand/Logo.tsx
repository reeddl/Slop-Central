/** A bowl, side on, heaped and steaming. Used in the header and as the tab icon. */
export function BowlMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden
      className={className}
    >
      <g className="slop-steam" stroke="#1e1a16" strokeWidth="3" strokeLinecap="round">
        <path d="M22 14c-3-3 3-5 0-9" />
        <path d="M32 13c-3-3 3-5 0-9" />
        <path d="M42 14c-3-3 3-5 0-9" />
      </g>
      {/* The heap: base, a chunk of protein, a sauce drip and a sprig on top. */}
      <path d="M10 33c2-8 10-12 22-12s20 4 22 12z" fill="#f5b82e" stroke="#1e1a16" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="25" cy="26" r="5" fill="#e8462a" stroke="#1e1a16" strokeWidth="2.5" />
      <path d="M33 23c4-2 9-1 12 3" stroke="#f08a24" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M40 21l3-4 2 5" fill="#4e8a3e" stroke="#1e1a16" strokeWidth="2" strokeLinejoin="round" />
      {/* The bowl. */}
      <path
        d="M6 33h52c0 13-11 22-26 22S6 46 6 33z"
        fill="#e8462a"
        stroke="#1e1a16"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M14 40c4 5 10 8 18 8" stroke="#fffaf0" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <path d="M22 55h20" stroke="#1e1a16" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`font-display font-extrabold uppercase leading-none tracking-tight ${className ?? ""}`}>
      Slop<span className="text-tomato">Central</span>
    </span>
  );
}
