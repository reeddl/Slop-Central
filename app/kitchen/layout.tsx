import type { Metadata } from "next";
import Link from "next/link";
import { isAdmin, requireStaffPage } from "@/lib/authz";
import { hasDatabase } from "@/lib/bowls";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Kitchen", robots: { index: false } };

/** Staff only: review recommended bowls, and for admins, add and edit bowls and manage members. */
export default async function KitchenLayout({ children }: { children: React.ReactNode }) {
  const session = await requireStaffPage();
  const admin = isAdmin(session.user.role);
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex flex-wrap items-center gap-4">
        <Link href="/kitchen" className="font-display text-3xl font-extrabold">
          Kitchen
        </Link>
        {admin && (
          <nav className="flex gap-3 text-sm font-bold">
            <Link href="/kitchen" className="underline-offset-4 hover:underline">
              Bowls
            </Link>
            <Link href="/kitchen/members" className="underline-offset-4 hover:underline">
              Members
            </Link>
          </nav>
        )}
      </div>
      {!hasDatabase() && (
        <p className="mt-4 rounded-xl border-2 border-ink bg-mustard p-3 text-sm font-medium">
          No database is connected, so nothing can be saved yet.
        </p>
      )}
      <div className="mt-8">{children}</div>
    </div>
  );
}
