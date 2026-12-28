import Link from "next/link";
import type { BowlData } from "@/lib/bowl-types";

const STATUS: Record<BowlData["status"], { label: string; className: string }> = {
  DRAFT: { label: "Draft", className: "bg-cream" },
  PENDING: { label: "Waiting for review", className: "bg-mustard" },
  PUBLISHED: { label: "Live", className: "bg-pickle-light" },
  REJECTED: { label: "Sent back", className: "bg-tomato text-paper" },
};

/** A compact list of bowls for profiles. Owners see status and can fix bowls that were sent back. */
export function MiniBowlList({ bowls, owner = false, empty }: { bowls: BowlData[]; owner?: boolean; empty: string }) {
  if (!bowls.length) return <p className="text-ink-soft">{empty}</p>;
  return (
    <ul className="space-y-2">
      {bowls.map((b) => {
        const live = b.status === "PUBLISHED";
        const editable = owner && (b.status === "PENDING" || b.status === "REJECTED");
        return (
          <li key={b.id} className="flex flex-wrap items-center gap-2 rounded-xl border-2 border-ink bg-paper px-3 py-2">
            {live ? (
              <Link href={`/slopopedia/${b.slug}`} className="font-bold hover:text-tomato hover:underline">
                {b.title}
              </Link>
            ) : (
              <span className="font-bold">{b.title}</span>
            )}
            {owner && (
              <span className={`rounded-full border-2 border-ink px-2 py-0.5 text-[11px] font-bold uppercase ${STATUS[b.status].className}`}>
                {STATUS[b.status].label}
              </span>
            )}
            {editable && (
              <Link href={`/recommend/${b.id}/edit`} className="ml-auto text-sm font-bold underline underline-offset-4">
                {b.status === "REJECTED" ? "Fix and resend" : "Edit"}
              </Link>
            )}
            {owner && b.status === "REJECTED" && b.rejectionReason && (
              <p className="w-full text-sm text-ink-soft">Note from the kitchen: {b.rejectionReason}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
