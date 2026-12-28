"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireMember } from "@/lib/authz";
import { parseBowlForm } from "@/lib/validations/bowl";
import { uniqueSlug } from "@/lib/slug";
import { fieldErrorsFrom, type BowlFormState } from "@/lib/form-errors";

/** A member recommends a bowl. It waits for the kitchen to review it before going live. */
export async function recommendBowl(_prev: BowlFormState, formData: FormData): Promise<BowlFormState> {
  const session = await requireMember();
  formData.set("status", "PENDING");
  const parsed = parseBowlForm(formData);
  if (!parsed.success) return fieldErrorsFrom(parsed.error);
  const data = parsed.data;
  await prisma.bowl.create({
    data: { ...data, slug: await uniqueSlug(data.slug), status: "PENDING", submittedById: session.user.id },
  });
  revalidatePath("/profile");
  revalidatePath("/kitchen");
  redirect("/recommend/thanks");
}

/** The author fixes a bowl that's waiting or was sent back; it goes back in the queue. */
export async function updateRecommendation(id: string, _prev: BowlFormState, formData: FormData): Promise<BowlFormState> {
  const session = await requireMember();
  const bowl = await prisma.bowl.findUnique({ where: { id }, select: { submittedById: true, status: true } });
  if (!bowl || bowl.submittedById !== session.user.id || (bowl.status !== "PENDING" && bowl.status !== "REJECTED")) {
    return { error: "This bowl can't be edited any more." };
  }
  formData.set("status", "PENDING");
  const parsed = parseBowlForm(formData);
  if (!parsed.success) return fieldErrorsFrom(parsed.error);
  const data = parsed.data;
  await prisma.bowl.update({
    where: { id },
    data: { ...data, slug: await uniqueSlug(data.slug, id), status: "PENDING", rejectionReason: null },
  });
  revalidatePath("/profile");
  revalidatePath("/kitchen");
  redirect("/recommend/thanks");
}
