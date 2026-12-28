import type { BowlPart } from "@/lib/bowl-types";

const CHIP: Record<BowlPart, string> = {
  base: "bg-part-base text-ink",
  protein: "bg-part-protein text-paper",
  sauce: "bg-part-sauce text-ink",
  toppings: "bg-part-toppings text-paper",
};

export function PartChip({ part, children, className }: { part: BowlPart; children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border-2 border-ink px-2.5 py-0.5 text-xs font-bold ${CHIP[part]} ${className ?? ""}`}
    >
      {children}
    </span>
  );
}
