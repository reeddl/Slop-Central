import type { Metadata } from "next";
import Link from "next/link";
import { getSession, isStaff } from "@/lib/authz";
import { listBowlsBy, listLikedBowls } from "@/lib/bowls";
import { getXpSummary } from "@/lib/xp";
import { prisma } from "@/lib/prisma";
import { SignInCard } from "@/components/auth/SignInCard";
import { LevelCard } from "@/components/profile/LevelCard";
import { BadgeGrid } from "@/components/profile/BadgeGrid";
import { MiniBowlList } from "@/components/profile/MiniBowlList";
import { buttonClass } from "@/components/ui/button";
import { signOutAction, updateDisplayName } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Profile", robots: { index: false } };

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const [{ error }, session] = await Promise.all([searchParams, getSession()]);
  if (!session) {
    return (
      <div className="px-4 py-16">
        <SignInCard error={error} />
      </div>
    );
  }

  const userId = session.user.id;
  const [user, summary, mine, liked] = await Promise.all([
    prisma.user.findUniqueOrThrow({ where: { id: userId }, select: { name: true, email: true, avatarUrl: true, xp: true, status: true } }),
    getXpSummary(userId),
    listBowlsBy(userId),
    listLikedBowls(userId),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <header className="flex flex-wrap items-center gap-4">
        {user.avatarUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.avatarUrl} alt="" className="size-20 rounded-full border-[3px] border-ink object-cover shadow-sticker-sm" />
        )}
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-display text-4xl font-extrabold">{user.name}</h1>
          <p className="text-sm text-ink-soft">{user.email}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/profile/${userId}`} className={buttonClass("ghost", "text-sm")}>
            Public view
          </Link>
          {isStaff(session.user.role) && (
            <Link href="/kitchen" className={buttonClass("secondary", "text-sm")}>
              Kitchen
            </Link>
          )}
          <form action={signOutAction}>
            <button type="submit" className={buttonClass("ghost", "text-sm")}>
              Sign out
            </button>
          </form>
        </div>
      </header>

      {user.status === "SUSPENDED" && (
        <p className="mt-6 rounded-xl border-2 border-ink bg-cream p-3">
          Your account is suspended, so you can browse but can&rsquo;t like, comment or recommend bowls.
        </p>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <LevelCard xp={user.xp} breakdown={summary.breakdown} />
          <form action={updateDisplayName} className="sticker flex flex-wrap items-end gap-3 p-5">
            <label className="min-w-0 flex-1">
              <span className="font-display font-bold">Display name</span>
              <input name="name" defaultValue={user.name} maxLength={60} required className="field mt-1.5" />
            </label>
            <button type="submit" className={buttonClass("secondary", "py-2.5 text-sm")}>
              Save
            </button>
          </form>
        </div>
        <section>
          <h2 className="font-display text-2xl font-extrabold">Badges</h2>
          <div className="mt-3">
            <BadgeGrid earned={summary.badges.map((b) => b.badgeKey)} />
          </div>
        </section>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-extrabold">Your bowls</h2>
            <Link href="/recommend" className="text-sm font-bold underline underline-offset-4 hover:text-tomato">
              Recommend a bowl
            </Link>
          </div>
          <div className="mt-3">
            <MiniBowlList bowls={mine} owner empty="You haven't recommended a bowl yet." />
          </div>
        </section>
        <section>
          <h2 className="font-display text-2xl font-extrabold">Liked</h2>
          <div className="mt-3">
            <MiniBowlList bowls={liked} empty="Bowls you like show up here." />
          </div>
        </section>
      </div>
    </div>
  );
}
