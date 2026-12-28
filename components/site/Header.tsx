import Link from "next/link";
import { BowlMark, Wordmark } from "@/components/brand/Logo";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b-[3px] border-ink bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2" aria-label="Slop Central home">
          <BowlMark size={40} />
          <Wordmark className="text-xl sm:text-2xl" />
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
