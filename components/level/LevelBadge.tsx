import { levelProgress } from "@/lib/levels";

/** A small level pill that sits next to a member's name. */
export function LevelBadge({ xp, className }: { xp: number; className?: string }) {
  const { level, rank } = levelProgress(xp);
  return (
    <span
      title={`${rank}, level ${level}`}
      className={`inline-flex items-center rounded-full border-2 border-ink bg-mustard px-1.5 py-px text-[11px] font-bold leading-tight ${className ?? ""}`}
    >
      Lv {level}
    </span>
  );
}
