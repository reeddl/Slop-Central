/**
 * Who runs the site. The Google accounts in ADMIN_EMAIL (comma-separated)
 * become admins the first time they sign in; everyone else who signs in is a
 * member. Browsing never needs an account.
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

/** True once everything Google sign-in needs is set: the secret, the Google keys and a database. */
export function authConfigured(): boolean {
  return Boolean(
    process.env.AUTH_SECRET?.trim() &&
      process.env.AUTH_GOOGLE_ID?.trim() &&
      process.env.AUTH_GOOGLE_SECRET?.trim() &&
      process.env.DATABASE_URL?.trim()
  );
}
