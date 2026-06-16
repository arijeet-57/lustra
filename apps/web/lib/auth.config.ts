import type { NextAuthConfig } from "next-auth";

/**
 * Edge-safe base config (no providers, no bcrypt/Prisma) — used by middleware.
 * The full config in lib/auth.ts extends this with the Credentials provider,
 * which needs the Node.js runtime.
 */
export const authConfig: NextAuthConfig = {
  trustHost: true,
  session: { strategy: "jwt" },
  pages: { signIn: "/admin/login" },
  providers: [],
  callbacks: {
    jwt: ({ token, user }) => {
      if (user) token["role"] = (user as { role?: string }).role;
      return token;
    },
    session: ({ session, token }) => {
      if (session.user) {
        const user = session.user as unknown as Record<string, unknown>;
        user["role"] = token["role"];
        user["id"] = token.sub;
      }
      return session;
    },
  },
};
