"use client";

import { useMemo, useState } from "react";
import type { BowlData } from "@/lib/bowl-types";
import { BowlCard } from "./BowlCard";

function haystack(b: BowlData): string {
  return [b.title, b.tagline, b.baseName, b.proteinName, b.sauceName, ...b.toppings, ...b.tags]
    .join(" ")
    .toLowerCase();
}

/** The Slopopedia's grid, with a search box and tag filters. */
export function SlopopediaBrowser({ bowls }: { bowls: BowlData[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  // Tags used by more than one bowl first, then the rest, capped so the row stays short.
  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const b of bowls) for (const t of b.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 12)
      .map(([t]) => t);
  }, [bowls]);

  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return bowls.filter((b) => {
      if (tag && !b.tags.includes(tag)) return false;
      const text = haystack(b);
      return words.every((w) => text.includes(w));
    });
  }, [bowls, query, tag]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <label className="relative block flex-1">
          <span className="sr-only">Search bowls</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by bowl, protein, sauce, topping…"
            className="field py-3 pl-11 text-lg shadow-sticker"
          />
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2" aria-hidden>
            <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </label>
        <p className="font-display font-bold text-ink-soft" aria-live="polite">
          {shown.length} {shown.length === 1 ? "bowl" : "bowls"}
        </p>
      </div>

      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
          {tags.map((t) => {
            const on = tag === t;
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                onClick={() => setTag(on ? null : t)}
                className={`rounded-full border-2 border-ink px-3 py-1 text-sm font-bold transition-colors ${
                  on ? "bg-ink text-paper" : "bg-paper hover:bg-cream"
                }`}
              >
                #{t}
              </button>
            );
          })}
        </div>
      )}

      {shown.length ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((b) => (
            <BowlCard key={b.id} bowl={b} />
          ))}
        </div>
      ) : (
        <div className="sticker mt-8 p-10 text-center">
          <p className="font-display text-2xl font-extrabold">No slop matches that.</p>
          <p className="mt-1 text-ink-soft">Try fewer words, or clear the tag filter.</p>
        </div>
      )}
    </div>
  );
}
