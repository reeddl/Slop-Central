import type { Prisma, XpKind } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { COMMENT_XP_RULES, XP_POINTS } from "@/lib/xp-rules";
import { earnedBadgeKeys, type BadgeStats } from "@/lib/badges";

const DAY_MS = 24 * 60 * 60 * 1000;

type Db = Prisma.TransactionClient | typeof prisma;

/**
 * Record an XP award. Idempotent on (user, kind, refKey): a repeat is a no-op.
 * Ledger row and cached User.xp change together in one transaction.
 */
async function grantXp(input: {
  userId: string;
  kind: XpKind;
  refKey: string;
  bowlId?: string;
}): Promise<boolean> {
  const points = XP_POINTS[input.kind];
  const granted = await prisma.$transaction(async (tx) => {
    const { count } = await tx.xpEvent.createMany({
      data: [{ ...input, points }],
      skipDuplicates: true,
    });
    if (count === 0) return false;
    await tx.user.update({ where: { id: input.userId }, data: { xp: { increment: points } } });
    return true;
  });
  if (granted) await syncBadges(input.userId);
  return granted;
}

/** Calendar day in Pacific time, e.g. "2026-11-08". */
function dayKey(date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(date);
}

export async function awardDailyVisit(userId: string) {
  return grantXp({ userId, kind: "DAILY_VISIT", refKey: dayKey() });
}

export async function awardBowlPublished(bowl: { id: string; submittedById: string | null }) {
  if (!bowl.submittedById) return false;
  return grantXp({
    userId: bowl.submittedById,
    kind: "BOWL_PUBLISHED",
    refKey: bowl.id,
    bowlId: bowl.id,
  });
}

/** Liking pays the liker a little and the author more. Never for your own bowl. */
export async function awardLike(input: {
  likerId: string;
  bowl: { id: string; submittedById: string | null };
}) {
  const { likerId, bowl } = input;
  if (bowl.submittedById === likerId) return;
  await grantXp({ userId: likerId, kind: "LIKE_GIVEN", refKey: bowl.id, bowlId: bowl.id });
  if (bowl.submittedById) {
    // Keyed by liker, so each member can pay a given bowl's author once —
    // un-liking and re-liking never earns again.
    await grantXp({
      userId: bowl.submittedById,
      kind: "LIKE_RECEIVED",
      refKey: `${likerId}:${bowl.id}`,
      bowlId: bowl.id,
    });
  }
}

export function isSubstantiveComment(body: string): boolean {
  const text = body.trim();
  return (
    text.length >= COMMENT_XP_RULES.minLength &&
    text.split(/\s+/).length >= COMMENT_XP_RULES.minWords
  );
}

export async function awardComment(input: {
  userId: string;
  commentId: string;
  body: string;
  bowl: { id: string; submittedById: string | null };
}) {
  const { userId, commentId, body, bowl } = input;
  if (bowl.submittedById === userId || !isSubstantiveComment(body)) return false;

  const [alreadyOnBowl, recentCount] = await Promise.all([
    prisma.xpEvent.findFirst({ where: { userId, kind: "COMMENT", bowlId: bowl.id }, select: { id: true } }),
    prisma.xpEvent.count({
      where: { userId, kind: "COMMENT", createdAt: { gte: new Date(Date.now() - DAY_MS) } },
    }),
  ]);
  if (alreadyOnBowl || recentCount >= COMMENT_XP_RULES.maxPerDay) return false;

  return grantXp({ userId, kind: "COMMENT", refKey: commentId, bowlId: bowl.id });
}

/** A moderator removed a comment: take back any XP it earned. */
export async function revokeCommentXp(commentId: string) {
  const event = await prisma.xpEvent.findFirst({ where: { kind: "COMMENT", refKey: commentId } });
  if (!event) return;
  await prisma.$transaction([
    prisma.xpEvent.delete({ where: { id: event.id } }),
    prisma.user.update({ where: { id: event.userId }, data: { xp: { decrement: event.points } } }),
  ]);
}

export interface XpBreakdownRow {
  kind: XpKind;
  count: number;
  points: number;
}

async function ledgerTotals(userId: string, db: Db = prisma): Promise<XpBreakdownRow[]> {
  const rows = await db.xpEvent.groupBy({
    by: ["kind"],
    where: { userId },
    _count: { _all: true },
    _sum: { points: true },
  });
  return rows.map((r) => ({ kind: r.kind, count: r._count._all, points: r._sum.points ?? 0 }));
}

export function badgeStatsFrom(rows: XpBreakdownRow[]): BadgeStats {
  const count = (kind: XpKind) => rows.find((r) => r.kind === kind)?.count ?? 0;
  return {
    bowlsPublished: count("BOWL_PUBLISHED"),
    likesReceived: count("LIKE_RECEIVED"),
    likesGiven: count("LIKE_GIVEN"),
    commentsWritten: count("COMMENT"),
    visitDays: count("DAILY_VISIT"),
  };
}

/** Grant any badges the member now qualifies for. Safe to call any time. */
export async function syncBadges(userId: string, rows?: XpBreakdownRow[]) {
  const totals = rows ?? (await ledgerTotals(userId));
  const earned = earnedBadgeKeys(badgeStatsFrom(totals));
  if (earned.length === 0) return;
  await prisma.userBadge.createMany({
    data: earned.map((badgeKey) => ({ userId, badgeKey })),
    skipDuplicates: true,
  });
}

/** Everything a profile needs about XP: the ledger breakdown and earned badge keys. */
export async function getXpSummary(userId: string) {
  const breakdown = await ledgerTotals(userId);
  await syncBadges(userId, breakdown);
  const badges = await prisma.userBadge.findMany({
    where: { userId },
    select: { badgeKey: true, awardedAt: true },
  });
  return { breakdown, badges };
}
