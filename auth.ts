import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { UserRole, UserStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { isAdminEmail } from "@/lib/admin";

/**
 * Anyone can sign in with Google; nobody has to. Signing in is what lets
 * people like, comment, recommend bowls and earn XP. Accounts in ADMIN_EMAIL
 * become admins on their first sign-in.
 */
export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: {
    ...PrismaAdapter(prisma),
    // The default createUser writes `image` and `emailVerified`, which this
    // schema doesn't have (it uses `avatarUrl`). Map them here, not in the
    // signIn callback, which runs before Auth.js links the Google account.
    async createUser({ id: _id, image, emailVerified: _verified, ...data }) {
      void _id;
      void _verified;
      const user = await prisma.user.create({
        data: {
          ...data,
          name: data.name ?? data.email.split("@")[0],
          avatarUrl: image ?? null,
          role: isAdminEmail(data.email) ? UserRole.ADMIN : UserRole.MEMBER,
        },
      });
      return { ...user, image: user.avatarUrl, emailVerified: null };
    },
  },
  providers: [Google],
  session: {
    strategy: "jwt",
    // Stays signed in on the same browser for 30 days after the last visit.
    maxAge: 30 * 24 * 60 * 60,
  },
  pages: { signIn: "/profile", error: "/profile" },
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;
      // An existing member whose email is later added to ADMIN_EMAIL.
      if (isAdminEmail(user.email)) {
        await prisma.user.updateMany({
          where: { email: user.email, NOT: { role: UserRole.ADMIN } },
          data: { role: UserRole.ADMIN, status: UserStatus.ACTIVE },
        });
      }
      return true;
    },
    async jwt({ token }) {
      if (!token.email) return token;
      // Role and status are re-read on every request, so a change applies on the next page.
      const dbUser = await prisma.user.findUnique({ where: { email: token.email } });
      if (!dbUser) return null;
      token.id = dbUser.id;
      token.role = dbUser.role;
      token.status = dbUser.status;
      token.name = dbUser.name;
      token.picture = dbUser.avatarUrl;
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as UserRole;
        session.user.status = token.status as UserStatus;
      }
      return session;
    },
  },
});
