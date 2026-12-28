import type { XpKind } from "@prisma/client";
import { levelProgress } from "@/lib/levels";
import { XP_EXPLAINED, XP_POINTS } from "@/lib/xp-rules";

/** Level, progress to the next one, and where the XP came from. */
export function LevelCard({ xp, breakdown }: { xp: number; breakdown?: { kind: XpKind; count: number; points: number }[] }) {
  const p = levelProgress(xp);
  const earned = (kind: XpKind) => breakdown?.find((r) => r.kind === kind);
  return (
    <div className="sticker p-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-widest text-ink-soft">{p.rank}</p>
          <p className="font-display text-4xl font-extrabold">Level {p.level}</p>
        </div>
        <p className="font-display text-lg font-bold">{p.xp} XP</p>
      </div>
      <div className="mt-3 h-4 overflow-hidden rounded-full border-2 border-ink bg-cream" role="progressbar" aria-valuenow={p.percent} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full bg-tomato" style={{ width: `${p.percent}%` }} />
      </div>
      <p className="mt-1.5 text-sm text-ink-soft">
        {p.xpForNext === null ? "Top level. Nothing left to prove." : `${p.xpForNext - p.xpIntoLevel} XP to level ${p.level + 1}`}
      </p>
      {breakdown && (
        <table className="mt-4 w-full text-sm">
          <caption className="sr-only">How to earn XP</caption>
          <tbody>
            {XP_EXPLAINED.map((row) => {
              const e = earned(row.kind);
              return (
                <tr key={row.kind} className="border-t border-ink/10">
                  <td className="py-1.5 pr-2">{row.label}</td>
                  <td className="py-1.5 pr-2 text-right font-bold whitespace-nowrap">+{XP_POINTS[row.kind]}</td>
                  <td className="py-1.5 text-right text-ink-soft whitespace-nowrap">{e ? `${e.points} earned` : "–"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
