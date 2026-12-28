import Link from "next/link";
import type { BowlData } from "@/lib/bowl-types";
import { BowlDiagram } from "./BowlDiagram";
import { PartChip } from "./PartChip";

export function BowlCard({ bowl }: { bowl: BowlData }) {
  return (
    <Link href={`/slopopedia/${bowl.slug}`} className="sticker sticker-hover group flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden border-b-[3px] border-ink bg-cream">
        {bowl.photoUrl ? (
          // Photos come from Vercel Blob at any size, so a plain img keeps this simple.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={bowl.photoUrl} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
        ) : (
          <BowlDiagram slug={bowl.slug} className="mx-auto h-full p-5 transition-transform duration-300 group-hover:rotate-6" />
        )}
        {bowl.minutes && (
          <span className="absolute right-3 top-3 rotate-3 rounded-full border-2 border-ink bg-paper px-2.5 py-1 font-display text-sm font-bold shadow-sticker-sm">
            {bowl.minutes} min
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="font-display text-xl font-extrabold leading-tight">{bowl.title}</h3>
          {bowl.tagline && <p className="mt-1 text-sm text-ink-soft">{bowl.tagline}</p>}
        </div>
        <div className="mt-auto flex flex-wrap gap-1.5">
          <PartChip part="base">{bowl.baseName}</PartChip>
          <PartChip part="protein">{bowl.proteinName}</PartChip>
          <PartChip part="sauce">{bowl.sauceName}</PartChip>
        </div>
      </div>
    </Link>
  );
}
