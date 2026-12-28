/**
 * Slop Central has one kind of signed-in person: an editor. Anyone can browse;
 * only the Google accounts in ADMIN_EMAIL (comma-separated) can sign in, and
 * everyone who can sign in can add and edit bowls.
 */
export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAIL ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return adminEmails().includes(email.trim().toLowerCase());
}

/** True once the settings that Google sign-in needs are all present. */
export function authConfigured(): boolean {
  return Boolean(
    process.env.AUTH_SECRET?.trim() &&
      process.env.AUTH_GOOGLE_ID?.trim() &&
      process.env.AUTH_GOOGLE_SECRET?.trim() &&
      adminEmails().length
  );
}
