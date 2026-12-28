import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { authConfigured, isAdminEmail } from "@/lib/admin";

/** The signed-in editor's session, or null. Safe to call before auth is set up. */
export async function getEditorSession() {
  if (!authConfigured()) return null;
  const session = await auth();
  return session && isAdminEmail(session.user?.email) ? session : null;
}

/** Every write goes through this. */
export async function requireEditor() {
  const session = await getEditorSession();
  if (!session) throw new Error("Not authorized: only Slop Central's editors can change bowls");
  return session;
}

/** Page guard for the kitchen (the editing pages). */
export async function requireEditorPage() {
  const session = await getEditorSession();
  if (!session) redirect("/login");
  return session;
}
