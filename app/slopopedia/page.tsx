import type { Metadata } from "next";
import { listPublishedBowls } from "@/lib/bowls";
import { SlopopediaBrowser } from "@/components/bowl/SlopopediaBrowser";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Slopopedia",
  description: "Every Slop Central bowl, searchable by base, protein, sauce and topping.",
};

export default async function SlopopediaPage() {
  const bowls = await listPublishedBowls();
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
        Slopo<span className="text-tomato">pedia</span>
      </h1>
      <p className="mt-3 max-w-xl text-lg text-ink-soft">
        The index of every bowl. Search by what you have in the fridge, or what you&rsquo;re craving.
      </p>
      <div className="mt-8">
        <SlopopediaBrowser bowls={bowls} />
      </div>
    </div>
  );
}
