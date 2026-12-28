import Link from "next/link";
import { BowlMark, Wordmark } from "@/components/brand/Logo";
import { getSession } from "@/lib/authz";
import { NavLinks } from "./NavLinks";

export async function Header() {
  const session = await getSession();
  const user = session?.user ? { name: session.user.name ?? "You", avatarUrl: session.user.image ?? null } : null;
  return (
    <header className="sticky top-0 z-30 border-b-[3px] border-ink bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Slop Central home">
          <BowlMark size={36} />
          <Wordmark className="hidden text-xl sm:inline sm:text-2xl" />
        </Link>
        <NavLinks user={user} />
      </div>
    </header>
  );
}
