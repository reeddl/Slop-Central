import type { Metadata } from "next";
import Link from "next/link";
import { signOut } from "@/auth";
import { requireEditorPage } from "@/lib/authz";
import { hasDatabase } from "@/lib/bowls";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Kitchen", robots: { index: false } };

export default async function KitchenLayout({ children }: { children: React.ReactNode }) {
  const session = await requireEditorPage();
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/kitchen" className="font-display text-3xl font-extrabold">
          Kitchen
        </Link>
        <span className="text-sm text-ink-soft">{session.user?.email}</span>
        <form
          className="ml-auto"
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <button type="submit" className="text-sm font-bold underline underline-offset-4 hover:text-tomato">
            Sign out
          </button>
        </form>
      </div>
      {!hasDatabase() && (
        <p className="mt-4 rounded-xl border-2 border-ink bg-mustard p-3 text-sm font-medium">
          No database is connected, so the site is showing its built-in sample bowls and nothing can be saved.
          Connect a database in the Vercel project&rsquo;s Storage tab to start saving bowls.
        </p>
      )}
      <div className="mt-8">{children}</div>
    </div>
  );
}
