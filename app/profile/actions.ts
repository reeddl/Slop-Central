"use server";

import { revalidatePath } from "next/cache";
import { signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import { requireMember } from "@/lib/authz";

export async function updateDisplayName(formData: FormData) {
  const session = await requireMember();
  const raw = formData.get("name");
  const name = typeof raw === "string" ? raw.trim().replace(/\s+/g, " ").slice(0, 60) : "";
  if (!name) return;
  await prisma.user.update({ where: { id: session.user.id }, data: { name } });
  revalidatePath("/profile");
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
