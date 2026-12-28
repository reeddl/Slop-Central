"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { UserRole, UserStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin, requireStaff } from "@/lib/authz";
import { hasDatabase } from "@/lib/bowls";
import { parseBowlForm } from "@/lib/validations/bowl";
import { uniqueSlug } from "@/lib/slug";
import { awardBowlPublished } from "@/lib/xp";
import { fieldErrorsFrom, type BowlFormState } from "@/lib/form-errors";

const NO_DB = "No database is connected yet, so bowls can't be saved.";

function refresh(...slugs: (string | undefined)[]) {
  revalidatePath("/");
  revalidatePath("/slopopedia");
  for (const slug of slugs) if (slug) revalidatePath(`/slopopedia/${slug}`);
  revalidatePath("/kitchen");
  revalidatePath("/profile");
}

/** Admins add a bowl of their own straight from the kitchen. */
export async function createBowl(_prev: BowlFormState, formData: FormData): Promise<BowlFormState> {
  const session = await requireAdmin();
  if (!hasDatabase()) return { error: NO_DB };
  const parsed = parseBowlForm(formData);
  if (!parsed.success) return fieldErrorsFrom(parsed.error);
  const data = parsed.data;
  const slug = await uniqueSlug(data.slug);
  await prisma.bowl.create({ data: { ...data, slug, submittedById: session.user.id } });
  refresh(slug);
  redirect("/kitchen?saved=1");
}

/** Admins edit any bowl. Publishing a member's bowl this way counts as approving it. */
export async function updateBowl(id: string, _prev: BowlFormState, formData: FormData): Promise<BowlFormState> {
  const session = await requireAdmin();
  if (!hasDatabase()) return { error: NO_DB };
  const parsed = parseBowlForm(formData);
  if (!parsed.success) return fieldErrorsFrom(parsed.error);
  const data = parsed.data;
  const before = await prisma.bowl.findUnique({ where: { id }, select: { slug: true, status: true } });
  if (!before) return { error: "That bowl no longer exists." };
  const slug = await uniqueSlug(data.slug, id);
  const publishing = data.status === "PUBLISHED" && before.status !== "PUBLISHED";
  const bowl = await prisma.bowl.update({
    where: { id },
    data: {
      ...data,
      slug,
      ...(publishing ? { reviewedById: session.user.id, reviewedAt: new Date(), rejectionReason: null } : {}),
    },
  });
  if (publishing) await awardBowlPublished(bowl);
  refresh(before.slug, slug);
  redirect("/kitchen?saved=1");
}

export async function deleteBowl(id: string): Promise<void> {
  await requireAdmin();
  const bowl = await prisma.bowl.delete({ where: { id } });
  refresh(bowl.slug);
}

/**
 * Review decisions only apply to a bowl still waiting for review, so two
 * reviewers (or a stale tab) can't overrule each other by accident.
 */
export async function approveBowl(id: string): Promise<void> {
  const session = await requireStaff();
  const { count } = await prisma.bowl.updateMany({
    where: { id, status: "PENDING" },
    data: { status: "PUBLISHED", reviewedById: session.user.id, reviewedAt: new Date(), rejectionReason: null },
  });
  if (count === 0) return;
  const bowl = await prisma.bowl.findUniqueOrThrow({ where: { id } });
  await awardBowlPublished(bowl);
  refresh(bowl.slug);
}

export async function rejectBowl(id: string, formData: FormData): Promise<void> {
  const session = await requireStaff();
  const raw = formData.get("reason");
  const reason = typeof raw === "string" ? raw.trim().slice(0, 500) : "";
  await prisma.bowl.updateMany({
    where: { id, status: "PENDING" },
    data: { status: "REJECTED", reviewedById: session.user.id, reviewedAt: new Date(), rejectionReason: reason || null },
  });
  refresh();
}

const ROLES: UserRole[] = ["MEMBER", "MODERATOR", "ADMIN"];
const STATUSES: UserStatus[] = ["ACTIVE", "SUSPENDED"];

export async function setMemberRole(userId: string, formData: FormData): Promise<void> {
  const session = await requireAdmin();
  const role = formData.get("role") as UserRole;
  if (!ROLES.includes(role) || userId === session.user.id) return;
  await prisma.user.update({ where: { id: userId }, data: { role } });
  revalidatePath("/kitchen/members");
}

export async function setMemberStatus(userId: string, status: UserStatus): Promise<void> {
  const session = await requireAdmin();
  if (!STATUSES.includes(status) || userId === session.user.id) return;
  await prisma.user.update({ where: { id: userId }, data: { status } });
  revalidatePath("/kitchen/members");
}
