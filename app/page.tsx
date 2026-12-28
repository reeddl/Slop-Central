import Link from "next/link";
import { listPublishedBowls } from "@/lib/bowls";
import { SlopopediaBrowser } from "@/components/bowl/SlopopediaBrowser";
import { buttonClass } from "@/components/ui/button";
import { SECTIONS } from "@/components/site/sections";
import { DonateButton, DonateNote } from "@/components/site/DonateButton";

export const dynamic = "force-dynamic";

const PARTS = [
  { part: "Base", color: "bg-part-base" },
  { part: "Protein", color: "bg-part-protein text-paper" },
  { part: "Sauce", color: "bg-part-sauce" },
  { part: "Toppings", color: "bg-part-toppings text-paper" },
];

const TICKER = [
  "white rice",
  "sweet potato",
  "gochujang",
  "fire-roasted tomato",
  "garlic chili oil",
  "green chilis",
  "sesame seeds",
  "jalapeño",
  "mirin",
  "black beans",
];

/** The front door: a one-line welcome, then straight into the feed of bowls. */
export default async function Home() {
  const bowls = await listPublishedBowls();

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-8 sm:pt-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-block -rotate-2 rounded-full border-2 border-ink bg-mustard px-3 py-1 font-display text-sm font-bold shadow-sticker-sm">
              Slop, but make it good
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl">
              Really good <span className="text-tomato">slop bowls.</span>
            </h1>
            <p className="mt-3 flex flex-wrap items-center gap-1.5 text-ink-soft">
              Every bowl is four parts:
              {PARTS.map((p) => (
                <span key={p.part} className={`rounded-full border-2 border-ink px-2 py-0.5 text-xs font-bold ${p.color}`}>
                  {p.part}
                </span>
              ))}
            </p>
          </div>
          <Link href="/recommend" className={buttonClass("secondary", "self-start sm:self-auto")}>
            Recommend a bowl
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <SlopopediaBrowser bowls={bowls} />
      </section>

      <div className="overflow-hidden border-y-[3px] border-ink bg-tomato py-3 text-paper" aria-hidden>
        <div className="slop-marquee flex w-max gap-8 whitespace-nowrap font-display text-xl font-extrabold uppercase">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="flex items-center gap-8">
              {t}
              <span className="text-mustard">✺</span>
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 pt-14">
        <div className="sticker flex flex-col gap-4 bg-pickle-light p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Slop for good</h2>
            <p className="mt-1 max-w-xl">Free to cook, no ads. If a bowl fed you well, help feed someone else.</p>
            <DonateNote className="mt-2 max-w-xl" />
          </div>
          <DonateButton className="shrink-0 self-start sm:self-auto" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Around the slop</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {SECTIONS.map((s) => (
            <Link key={s.href} href={s.href} className={`sticker sticker-hover p-6 ${s.open ? "bg-mustard" : ""}`}>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-extrabold">{s.label}</h3>
                {!s.open && (
                  <span className="rotate-3 rounded-full border-2 border-ink bg-paper px-2 py-0.5 text-xs font-bold uppercase">
                    Coming soon
                  </span>
                )}
              </div>
              <p className="mt-2 text-ink-soft">{s.blurb}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
