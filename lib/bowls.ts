import type { BowlData } from "./bowl-types";
import { sampleBowls } from "./sample-bowls";

/**
 * Where bowls come from. With a database connected (DATABASE_URL set) they come
 * from Postgres; without one, the site runs read-only on the built-in sample
 * bowls, so a preview deploy shows the real look before any database exists.
 */
export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

async function db() {
  const { prisma } = await import("./prisma");
  return prisma;
}

export async function listPublishedBowls(): Promise<BowlData[]> {
  if (!hasDatabase()) return sampleBowls();
  return (await db()).bowl.findMany({ where: { status: "PUBLISHED" }, orderBy: { createdAt: "desc" } });
}

export async function getPublishedBowl(slug: string): Promise<BowlData | null> {
  if (!hasDatabase()) return sampleBowls().find((b) => b.slug === slug) ?? null;
  return (await db()).bowl.findFirst({ where: { slug, status: "PUBLISHED" } });
}

/** Drafts included, for the kitchen. */
export async function listAllBowls(): Promise<BowlData[]> {
  if (!hasDatabase()) return sampleBowls();
  return (await db()).bowl.findMany({ orderBy: { updatedAt: "desc" } });
}

export async function getBowlById(id: string): Promise<BowlData | null> {
  if (!hasDatabase()) return sampleBowls().find((b) => b.id === id) ?? null;
  return (await db()).bowl.findUnique({ where: { id } });
}

/** A few published bowls for the home page, newest first. */
export async function featuredBowls(count = 3): Promise<BowlData[]> {
  return (await listPublishedBowls()).slice(0, count);
}
