import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasDatabase, listBowlsBy } from "@/lib/bowls";
import { levelProgress } from "@/lib/levels";
import { LevelCard } from "@/components/profile/LevelCard";
import { BadgeGrid } from "@/components/profile/BadgeGrid";
import { BowlCard } from "@/components/bowl/BowlCard";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ userId: string }> };

async function loadMember(userId: string) {
  if (!hasDatabase()) return null;
  const { prisma } = await import("@/lib/prisma");
  return prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, avatarUrl: true, xp: true, createdAt: true, badges: { select: { badgeKey: true } } },
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const member = await loadMember((await params).userId);
  return { title: member ? member.name : "Member not found", robots: { index: false } };
}

/** What anyone can see about a member: name, level, badges and their live bowls. No email. */
export default async function MemberPage({ params }: Props) {
  const { userId } = await params;
  const member = await loadMember(userId);
  if (!member) notFound();
  const bowls = await listBowlsBy(member.id, true);
  const { rank } = levelProgress(member.xp);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <header className="flex items-center gap-4">
        {member.avatarUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={member.avatarUrl} alt="" className="size-20 rounded-full border-[3px] border-ink object-cover shadow-sticker-sm" />
        )}
        <div>
          <h1 className="font-display text-4xl font-extrabold">{member.name}</h1>
          <p className="text-ink-soft">
            {rank} · joined {member.createdAt.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </p>
        </div>
      </header>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <LevelCard xp={member.xp} />
        <section>
          <h2 className="font-display text-2xl font-extrabold">Badges</h2>
          <div className="mt-3">
            <BadgeGrid earned={member.badges.map((b) => b.badgeKey)} showLocked={false} />
          </div>
        </section>
      </div>
      <section className="mt-10">
        <h2 className="font-display text-2xl font-extrabold">Bowls in the Slopopedia</h2>
        {bowls.length ? (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bowls.map((b) => (
              <BowlCard key={b.id} bowl={b} />
            ))}
          </div>
        ) : (
          <p className="mt-3 text-ink-soft">None yet.</p>
        )}
      </section>
    </div>
  );
}
