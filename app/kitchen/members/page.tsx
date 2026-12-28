import type { UserRole } from "@prisma/client";
import Link from "next/link";
import { requireAdminPage } from "@/lib/authz";
import { hasDatabase } from "@/lib/bowls";
import { LevelBadge } from "@/components/level/LevelBadge";
import { MemberControls } from "@/components/kitchen/MemberControls";

export const dynamic = "force-dynamic";

const ROLE_LABEL: Record<UserRole, string> = { MEMBER: "Member", MODERATOR: "Moderator", ADMIN: "Admin" };

/** Admins: who has joined, their roles, and suspending accounts. */
export default async function MembersPage() {
  const session = await requireAdminPage();
  if (!hasDatabase()) return <p className="text-ink-soft">No database is connected yet.</p>;
  const { prisma } = await import("@/lib/prisma");
  const members = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    take: 500,
    select: { id: true, name: true, email: true, role: true, status: true, xp: true, createdAt: true },
  });

  return (
    <section>
      <h2 className="font-display text-2xl font-extrabold">
        Members <span className="text-ink-soft">({members.length})</span>
      </h2>
      <p className="mt-1 text-sm text-ink-soft">
        Moderators can review recommended bowls and delete comments. Admins can do everything. Suspended accounts can
        browse but can&rsquo;t like, comment or recommend.
      </p>
      <ul className="mt-4 space-y-2">
        {members.map((m) => (
          <li key={m.id} className="flex flex-wrap items-center gap-3 rounded-xl border-2 border-ink bg-paper p-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Link href={`/profile/${m.id}`} className="truncate font-bold hover:underline">
                  {m.name}
                </Link>
                <LevelBadge xp={m.xp} />
                {m.status === "SUSPENDED" && (
                  <span className="rounded-full border-2 border-ink bg-tomato px-2 py-0.5 text-[11px] font-bold uppercase text-paper">
                    Suspended
                  </span>
                )}
              </div>
              <p className="truncate text-sm text-ink-soft">
                {m.email} · joined {m.createdAt.toLocaleDateString()}
              </p>
            </div>
            {m.id === session.user.id ? (
              <span className="text-sm font-bold">{ROLE_LABEL[m.role]} (you)</span>
            ) : (
              <MemberControls id={m.id} role={m.role} status={m.status} />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
