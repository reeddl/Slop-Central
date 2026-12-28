import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { isAdminEmail } from "@/lib/admin";

/**
 * Google sign-in for editors only. There is no user table: a session is a
 * signed cookie (JWT), and the signIn callback turns away every Google account
 * that isn't listed in ADMIN_EMAIL, so a stranger can't even get a session.
 */
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google],
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  pages: { signIn: "/login", error: "/login" },
  callbacks: {
    async signIn({ user }) {
      return isAdminEmail(user.email);
    },
    async jwt({ token }) {
      // Someone taken off ADMIN_EMAIL loses access on their next page load.
      if (!isAdminEmail(token.email)) return null;
      return token;
    },
  },
});
