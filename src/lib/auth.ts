import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Resend from "next-auth/providers/resend";
import { prisma } from "@/lib/prisma";

const providers = [
  ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
    ? [
        Google({
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET
        })
      ]
    : []),
  Resend({
    apiKey: process.env.RESEND_API_KEY || "missing",
    from: process.env.EMAIL_FROM || "noreply@portify.pk"
  })
];

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "database"
  },
  trustHost: true,
  providers,
  pages: {
    signIn: "/auth/login",
    error: "/auth/error",
    verifyRequest: "/auth/verify-email"
  },
  callbacks: {
    session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
        session.user.username = user.username ?? undefined;
        session.user.plan = user.plan;
        session.user.role = user.role;
      }
      return session;
    }
  },
  events: {
    async createUser({ user }) {
      const fallbackUsername = user.email?.split("@")[0]?.toLowerCase().replace(/[^a-z0-9_.-]/g, "-") ?? `user-${Date.now()}`;
      await prisma.user.update({
        where: { id: user.id },
        data: {
          username: fallbackUsername,
          displayName: user.name ?? fallbackUsername,
          avatar: user.image
        }
      }).catch(() => undefined);
    }
  }
});
