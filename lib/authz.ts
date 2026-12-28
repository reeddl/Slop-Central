import { redirect } from "next/navigation";
import type { UserRole } from "@prisma/client";
import { auth } from "@/auth";
import { authConfigured } from "@/lib/admin";

/** ADMIN and MODERATOR are staff: they review recommended bowls and moderate comments. */
export function isStaff(role: UserRole | undefined): boolean {
  return role === "ADMIN" || role === "MODERATOR";
}

export function isAdmin(role: UserRole | undefined): boolean {
  return role === "ADMIN";
}

/** The signed-in person's session, or null. Safe to call before sign-in is set up. */
export async function getSession() {
  if (!authConfigured()) return null;
  try {
    return await auth();
  } catch (error) {
    console.error("Reading the session failed:", error);
    return null;
  }
}

/** Signed in and not suspended. Every member write goes through this. */
export async function requireMember() {
  const session = await getSession();
  if (!session) throw new Error("Sign in to do that");
  if (session.user.status !== "ACTIVE") throw new Error("This account is suspended");
  return session;
}

export async function requireStaff() {
  const session = await requireMember();
  if (!isStaff(session.user.role)) throw new Error("Not authorized: staff only");
  return session;
}

export async function requireAdmin() {
  const session = await requireMember();
  if (!isAdmin(session.user.role)) throw new Error("Not authorized: admins only");
  return session;
}

/** Page guard for the kitchen. */
export async function requireStaffPage() {
  const session = await getSession();
  if (!session) redirect("/profile");
  if (!isStaff(session.user.role) || session.user.status !== "ACTIVE") redirect("/");
  return session;
}

export async function requireAdminPage() {
  const session = await requireStaffPage();
  if (!isAdmin(session.user.role)) redirect("/kitchen");
  return session;
}

/** Page guard for signed-in pages, like recommending a bowl. */
export async function requireMemberPage() {
  const session = await getSession();
  if (!session) redirect("/profile");
  return session;
}
