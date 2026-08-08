import NextAuth from "next-auth";
import EmailProvider from "next-auth/providers/email";
import GoogleProvider from "next-auth/providers/google";
import { MongoDBAdapter } from "@next-auth/mongodb-adapter";
import clientPromise from "@/lib/mongodb";

export const authOptions = {
  adapter: MongoDBAdapter(clientPromise),
  providers: [
    EmailProvider({
      server: {
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD
        }
      },
      from: process.env.EMAIL_FROM || process.env.SMTP_USER
    }),
    // Optional Google OAuth
    process.env.GOOGLE_CLIENT_ID &&
      process.env.GOOGLE_CLIENT_SECRET && {
        id: "google",
        name: "Google",
        type: "oauth",
        version: "2.0",
        scope: "openid email profile",
        params: { grant_type: "authorization_code" },
        accessTokenUrl: "https://oauth2.googleapis.com/token",
        requestTokenUrl: "https://accounts.google.com/o/oauth2/auth",
        authorization: `https://accounts.google.com/o/oauth2/auth?response_type=code&prompt=consent`,
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET
      }
  ].filter(Boolean),
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ user }) {
      const allowed = (process.env.ADMIN_EMAILS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
      if (allowed.length === 0) return true;
      if (!user.email) return false;
      return allowed.includes(user.email.toLowerCase());
    },
    async jwt({ token, user }) {
      if (user?.email) {
        const allowed = (process.env.ADMIN_EMAILS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
        if (allowed.includes(user.email.toLowerCase())) (token as any).role = "admin";
      }
      return token;
    },
    async session({ session, token }) {
      if ((token as any)?.role) (session as any).user.role = (token as any).role;
      return session;
    }
  },
  pages: {
    // You can make a custom sign-in page at /app/auth/signin if you want
  }
};

const handler = NextAuth(authOptions as any);
export { handler as GET, handler as POST };