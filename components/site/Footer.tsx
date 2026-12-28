import Link from "next/link";
import { Wordmark } from "@/components/brand/Logo";

export function Footer() {
  return (
    <footer className="mt-20 border-t-[3px] border-ink bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Wordmark className="text-3xl text-paper" />
          <p className="mt-2 max-w-sm text-paper/70">
            Slop, but make it good. Bowls built from a base, a protein, a sauce and toppings, tested until
            they slap.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-5 text-sm text-paper/70">
          <Link href="/slopopedia" className="hover:text-mustard">
            Slopopedia
          </Link>
          <Link href="/recommend" className="hover:text-mustard">
            Recommend a bowl
          </Link>
          <Link href="/profile" className="hover:text-mustard">
            Profile
          </Link>
          <Link href="/donate" className="font-bold text-mustard hover:text-paper">
            Donate
          </Link>
        </nav>
      </div>
    </footer>
  );
}
