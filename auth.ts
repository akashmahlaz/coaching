import NextAuth from "next-auth";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import clientPromise from "@/lib/db";
import Google from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: MongoDBAdapter(clientPromise),

  // Use JWT instead of sessions
  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/api/auth/signin",
    error: "/auth/error",
  },

  providers: [
    Google({
      profile(profile) {
        // Default fields on first sign-in
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
          role: profile.role ?? "STUDENT", // default role (editable later)
        };
      },
    }),
  ],

  callbacks: {
    // Attach role to JWT token
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role ?? "user"; // from DB or profile
        token.id = user.id;
      }
      return token;
    },

    // Expose role in session
    async session({ session, token }) {
      session.user.id = String(token.id);
      session.user.role = token.role as "STUDENT" | "COACH" | "ADMIN" | undefined;
      return session;
    },
  },
});
