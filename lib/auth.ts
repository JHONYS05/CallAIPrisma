/*import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "../lib/prisma";


export const { handlers, auth, signIn, signOut } = NextAuth ({
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId:     process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth/login",
    error:  "/auth/login", 
  },
  callbacks: {
    async signIn({ user }) {
      // Auto-provision tenant for new users
      if (user.id) {
        const existing = await prisma.tenant.findUnique({ where: { userId: user.id } });
        if (!existing) {
          const slug = user.email!
            .split("@")[0]
            .toLowerCase()
            .replace(/[^a-z0-9]/g, "")
            .slice(0, 20);
          const uniqueSlug = await makeUniqueSlug(slug);
          await prisma.tenant.create({
            data: { userId: user.id, slug: uniqueSlug, brandName: "CallAI" },
          });
        }
      }
      return true;
    },
    async session({ session, user }) {
      if (session.user) {
        (session.user as any).id = user.id;
      }
      return session;
    },
  },
  session: { strategy: "database" },
});

async function makeUniqueSlug(base: string): Promise<string> {
  let slug = base || "user";
  let i = 1;
  while (await prisma.tenant.findUnique({ where: { slug } })) {
    slug = `${base}${i++}`;
  }
  return slug;
}


import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        return null;
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/auth/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
}; */

import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/auth/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
};