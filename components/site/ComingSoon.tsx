import Link from "next/link";
import { buttonClass } from "@/components/ui/button";

export function ComingSoon({ title, accent, blurb }: { title: string; accent: string; blurb: string }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
      <span className="-rotate-3 rounded-full border-2 border-ink bg-mustard px-3 py-1 font-display text-sm font-bold uppercase shadow-sticker-sm">
        Still simmering
      </span>
      <h1 className="mt-6 font-display text-5xl font-extrabold tracking-tight sm:text-7xl">
        {title}
        <span className="text-tomato">{accent}</span>
      </h1>
      <p className="mt-5 max-w-lg text-lg text-ink-soft">{blurb}</p>
      <Link href="/slopopedia" className={buttonClass("primary", "mt-10")}>
        Cook something from the Slopopedia
      </Link>
    </div>
  );
}
