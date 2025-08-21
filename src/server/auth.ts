import { type GetServerSidePropsContext } from "next";
import {
  getServerSession,
  type DefaultSession,
  type NextAuthOptions,
} from "next-auth";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import GitHubProvider from "next-auth/providers/github";

import { db } from "@/lib/db";

// Admin users - define before using in callbacks
const ADMIN_EMAILS = ["chg@claygendron.io"];
const ADMIN_GITHUB_USERNAMES = ["ClayGendron"]; // Exact match only

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: DefaultSession["user"] & {
      id: string;
    };
  }
}

export const authOptions: NextAuthOptions = {
  callbacks: {
    async signIn({ user, account, profile }) {
      // Block unauthorized users at the sign-in level
      if (account?.provider === "github") {
        const userEmail = user.email?.toLowerCase();
        const userName = user.name?.toLowerCase();
        
        const isAdminEmail = ADMIN_EMAILS.some(email => email.toLowerCase() === userEmail);
        const isAdminUsername = ADMIN_GITHUB_USERNAMES.some(username => username.toLowerCase() === userName);
        
        if (!isAdminEmail && !isAdminUsername) {
          console.log(`Blocking unauthorized user: ${user.name} (${user.email})`);
          return "/auth/error?error=AccessDenied"; // Redirect to custom error
        }
      }
      return true; // Allow sign-in
    },
    session: ({ session, user }) => ({
      ...session,
      user: {
        ...session.user,
        id: user.id,
      },
    }),
  },
  pages: {
    error: "/auth/error",
  },
  adapter: PrismaAdapter(db),
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],
};

export const getServerAuthSession = (ctx: {
  req: GetServerSidePropsContext["req"];
  res: GetServerSidePropsContext["res"];
}) => {
  return getServerSession(ctx.req, ctx.res, authOptions);
};

export const isAdmin = (session: any): boolean => {
  if (!session?.user) return false;
  
  const userEmail = session.user.email?.toLowerCase();
  const userName = session.user.name?.toLowerCase();
  
  // Exact match for emails
  const isAdminEmail = ADMIN_EMAILS.some(email => email.toLowerCase() === userEmail);
  
  // Exact match for usernames
  const isAdminUsername = ADMIN_GITHUB_USERNAMES.some(username => username.toLowerCase() === userName);
  
  return isAdminEmail || isAdminUsername;
};