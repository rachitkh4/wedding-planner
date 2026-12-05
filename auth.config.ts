import type { NextAuthConfig } from "next-auth";

const PUBLIC_PREFIXES = ["/login", "/invite/", "/invitation/", "/api/auth", "/g/", "/api/cron/", "/api/images/"];
// The guest app (/g) handles its own sign-in with a separate cookie; "/" routes
// guests and planners to the right place. /invitation is the printed-card
// invitation, open to anyone with the link (its images live under /invitation/).
const PUBLIC_PATHS = ["/", "/g", "/invitation", "/manifest.webmanifest", "/sw.js"];

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  providers: [],
  callbacks: {
    authorized({ auth, request }) {
      const { pathname, origin } = request.nextUrl;
      const isPublic =
        PUBLIC_PATHS.includes(pathname) || PUBLIC_PREFIXES.some((p) => pathname.startsWith(p));
      if (isPublic) return true;

      const isLoggedIn = !!auth?.user;
      if (!isLoggedIn) return false;

      const hasName = !!auth.user.displayName;
      if (!hasName && pathname !== "/onboarding/name") {
        return Response.redirect(new URL("/onboarding/name", origin));
      }
      if (hasName && pathname === "/onboarding/name") {
        return Response.redirect(new URL("/dashboard", origin));
      }
      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id as string;
        token.displayName = (user as { displayName?: string | null }).displayName ?? null;
        token.role = (user as { role?: "COUPLE" | "FAMILY" }).role ?? "FAMILY";
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.displayName = token.displayName ?? null;
        session.user.role = token.role ?? "FAMILY";
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
