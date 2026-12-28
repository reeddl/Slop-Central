"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "@prisma/client";
import { requireEditor } from "@/lib/authz";
import { hasDatabase } from "@/lib/bowls";
import { parseBowlForm } from "@/lib/validations/bowl";

export interface BowlFormState {
  error?: string;
  fieldErrors?: Record<string, string>;
}

const NO_DB = "No database is connected yet, so bowls can't be saved.";

async function db() {
  const { prisma } = await import("@/lib/prisma");
  return prisma;
}

function refresh(slug?: string) {
  revalidatePath("/");
  revalidatePath("/slopopedia");
  if (slug) revalidatePath(`/slopopedia/${slug}`);
  revalidatePath("/kitchen");
}

function readForm(formData: FormData): { data?: NonNullable<ReturnType<typeof parseBowlForm>["data"]>; state?: BowlFormState } {
  const parsed = parseBowlForm(formData);
  if (parsed.success) return { data: parsed.data };
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = String(issue.path[0] ?? "form");
    fieldErrors[key] ??= issue.message;
  }
  return { state: { error: "Some fields need fixing.", fieldErrors } };
}

function saveError(error: unknown): BowlFormState {
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
    return { error: "Another bowl already uses that URL name.", fieldErrors: { slug: "Pick a different URL name" } };
  }
  console.error("Saving a bowl failed:", error);
  return { error: "The bowl couldn't be saved. Please try again." };
}

export async function createBowl(_prev: BowlFormState, formData: FormData): Promise<BowlFormState> {
  await requireEditor();
  if (!hasDatabase()) return { error: NO_DB };
  const { data, state } = readForm(formData);
  if (!data) return state!;
  try {
    await (await db()).bowl.create({ data });
  } catch (error) {
    return saveError(error);
  }
  refresh(data.slug);
  redirect("/kitchen?saved=1");
}

export async function updateBowl(id: string, _prev: BowlFormState, formData: FormData): Promise<BowlFormState> {
  await requireEditor();
  if (!hasDatabase()) return { error: NO_DB };
  const { data, state } = readForm(formData);
  if (!data) return state!;
  let oldSlug: string | undefined;
  try {
    const prisma = await db();
    oldSlug = (await prisma.bowl.findUnique({ where: { id }, select: { slug: true } }))?.slug;
    await prisma.bowl.update({ where: { id }, data });
  } catch (error) {
    return saveError(error);
  }
  if (oldSlug && oldSlug !== data.slug) revalidatePath(`/slopopedia/${oldSlug}`);
  refresh(data.slug);
  redirect("/kitchen?saved=1");
}

export async function deleteBowl(id: string): Promise<void> {
  await requireEditor();
  if (!hasDatabase()) throw new Error(NO_DB);
  const bowl = await (await db()).bowl.delete({ where: { id } });
  refresh(bowl.slug);
}
