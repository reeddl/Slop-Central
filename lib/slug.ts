import { prisma } from "./prisma";

/**
 * A URL name nobody else is using: the one asked for, or the same with -2,
 * -3… added. `exceptId` lets a bowl keep its own slug when it's edited.
 */
export async function uniqueSlug(base: string, exceptId?: string): Promise<string> {
  const taken = new Set(
    (
      await prisma.bowl.findMany({
        where: { slug: { startsWith: base }, ...(exceptId ? { NOT: { id: exceptId } } : {}) },
        select: { slug: true },
      })
    ).map((b) => b.slug)
  );
  if (!taken.has(base)) return base;
  for (let n = 2; ; n++) {
    const candidate = `${base}-${n}`;
    if (!taken.has(candidate)) return candidate;
  }
}
