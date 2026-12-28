import type { BowlData } from "./bowl-types";
import { sampleBowls } from "./sample-bowls";

/**
 * Where bowls come from. With a database connected (DATABASE_URL set) they come
 * from Postgres; without one, the site runs read-only on the built-in launch
 * bowls, so a preview deploy shows the real look before any database exists.
 */
export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

async function db() {
  const { prisma } = await import("./prisma");
  return prisma;
}

const withAuthor = {
  submittedBy: { select: { id: true, name: true, avatarUrl: true, xp: true } },
} as const;

export async function listPublishedBowls(): Promise<BowlData[]> {
  if (!hasDatabase()) return sampleBowls();
  return (await db()).bowl.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
    include: withAuthor,
  });
}

export async function getPublishedBowl(slug: string): Promise<BowlData | null> {
  if (!hasDatabase()) return sampleBowls().find((b) => b.slug === slug) ?? null;
  return (await db()).bowl.findFirst({ where: { slug, status: "PUBLISHED" }, include: withAuthor });
}

/** Any status, for the kitchen. */
export async function listBowls(status?: BowlData["status"]): Promise<BowlData[]> {
  if (!hasDatabase()) return status && status !== "PUBLISHED" ? [] : sampleBowls();
  return (await db()).bowl.findMany({
    where: status ? { status } : undefined,
    orderBy: { updatedAt: "desc" },
    include: withAuthor,
  });
}

export async function getBowlById(id: string): Promise<BowlData | null> {
  if (!hasDatabase()) return sampleBowls().find((b) => b.id === id) ?? null;
  return (await db()).bowl.findUnique({ where: { id }, include: withAuthor });
}

/** Bowls a member recommended, any status. */
export async function listBowlsBy(userId: string, onlyPublished = false): Promise<BowlData[]> {
  if (!hasDatabase()) return [];
  return (await db()).bowl.findMany({
    where: { submittedById: userId, ...(onlyPublished ? { status: "PUBLISHED" as const } : {}) },
    orderBy: { updatedAt: "desc" },
    include: withAuthor,
  });
}

/** Published bowls a member liked, newest like first. */
export async function listLikedBowls(userId: string): Promise<BowlData[]> {
  if (!hasDatabase()) return [];
  const likes = await (await db()).like.findMany({
    where: { userId, bowl: { status: "PUBLISHED" } },
    orderBy: { createdAt: "desc" },
    include: { bowl: { include: withAuthor } },
  });
  return likes.map((l) => l.bowl);
}

/** Like counts for a set of bowls, for the feed cards. */
export async function likeCounts(bowlIds: string[]): Promise<Record<string, number>> {
  if (!hasDatabase() || bowlIds.length === 0) return {};
  const rows = await (await db()).like.groupBy({
    by: ["bowlId"],
    where: { bowlId: { in: bowlIds } },
    _count: { _all: true },
  });
  return Object.fromEntries(rows.map((r) => [r.bowlId, r._count._all]));
}
