import { BADGES } from "@/lib/badges";

/** Every badge, with the earned ones lit up. `showLocked` hides unearned ones on public profiles. */
export function BadgeGrid({ earned, showLocked = true }: { earned: string[]; showLocked?: boolean }) {
  const have = new Set(earned);
  const list = showLocked ? BADGES : BADGES.filter((b) => have.has(b.key));
  if (!list.length) return <p className="text-ink-soft">No badges yet.</p>;
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {list.map((b) => {
        const on = have.has(b.key);
        return (
          <li
            key={b.key}
            className={`rounded-2xl border-2 border-ink p-3 ${on ? "bg-paper shadow-sticker-sm" : "border-dashed bg-transparent opacity-60"}`}
            title={b.description}
          >
            <span className={`text-2xl ${on ? "" : "grayscale"}`} aria-hidden>
              {b.icon}
            </span>
            <p className="mt-1 font-display font-extrabold leading-tight">{b.name}</p>
            <p className="text-xs text-ink-soft">{b.description}</p>
          </li>
        );
      })}
    </ul>
  );
}
