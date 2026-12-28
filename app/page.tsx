import Link from "next/link";
import { featuredBowls } from "@/lib/bowls";
import { BowlCard } from "@/components/bowl/BowlCard";
import { BowlDiagram } from "@/components/bowl/BowlDiagram";
import { buttonClass } from "@/components/ui/button";
import { SECTIONS } from "@/components/site/sections";

export const dynamic = "force-dynamic";

const TICKER = [
  "jasmine rice",
  "gochujang mayo",
  "crispy tofu",
  "pickled onion",
  "chili crisp",
  "lime crema",
  "furikake",
  "charred corn",
  "hot honey",
  "tzatziki",
  "smashed potatoes",
  "special sauce",
];

const RULES = [
  { part: "Base", color: "bg-part-base", text: "Rice, grains, noodles or potatoes. Seasoned, never plain." },
  { part: "Protein", color: "bg-part-protein text-paper", text: "Marinated, seared hard, sliced right." },
  { part: "Sauce", color: "bg-part-sauce", text: "Made from scratch. There is always enough." },
  { part: "Toppings", color: "bg-part-toppings text-paper", text: "Something crunchy, something sharp, something fresh." },
];

export default async function Home() {
  const bowls = await featuredBowls(3);

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-12 pt-12 sm:pt-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="inline-block -rotate-2 rounded-full border-2 border-ink bg-mustard px-3 py-1 font-display text-sm font-bold shadow-sticker-sm">
            Slop, but make it good
          </p>
          <h1 className="mt-5 font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl">
            Bowls worth
            <br />
            <span className="relative inline-block text-tomato">
              getting sloppy
              <svg viewBox="0 0 300 20" className="absolute -bottom-3 left-0 w-full" aria-hidden preserveAspectRatio="none">
                <path d="M4 14c40-10 80 6 120-2s90-8 172 0" fill="none" stroke="#1e1a16" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>{" "}
            over.
          </h1>
          <p className="mt-8 max-w-lg text-lg text-ink-soft">
            Every recipe here is one bowl, built from four parts: a base, a protein, a sauce and toppings.
            Pick one, cook it on a weeknight, and eat well for days.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/slopopedia" className={buttonClass("primary", "px-7 py-3.5 text-lg")}>
              Open the Slopopedia
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <BowlDiagram slug="slop-central-hero" labels className="w-full drop-shadow-none" />
        </div>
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

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">The four-part rule</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RULES.map((r, i) => (
            <div key={r.part} className="sticker p-5">
              <span className={`inline-flex size-10 items-center justify-center rounded-full border-2 border-ink font-display text-lg font-extrabold ${r.color}`}>
                {i + 1}
              </span>
              <h3 className="mt-3 font-display text-xl font-extrabold">{r.part}</h3>
              <p className="mt-1 text-ink-soft">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {bowls.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Fresh out the pan</h2>
            <Link href="/slopopedia" className="font-display font-bold underline decoration-[3px] underline-offset-4 hover:text-tomato">
              All bowls
            </Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bowls.map((b) => (
              <BowlCard key={b.id} bowl={b} />
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 py-16">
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
