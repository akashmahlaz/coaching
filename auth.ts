import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import { MongoDBAdapter } from "@auth/mongodb-adapter"
import clientPromise from "@/lib/db"
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: MongoDBAdapter(clientPromise),

  providers: [
    Google({
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
           // Default role for new users
          // role is set in the createUser event, not here
        };
      },
    }),
  ],

  events: {
    // ✅ This runs only once on first-time sign-up
    async createUser({ user }) {
      // Since we're using MongoDB adapter, the user is automatically created
      // We can set default values here if needed
      console.log("New user created:", user.id);
    },
  },

  callbacks: {
    async jwt({ token, user }) {
      // For MongoDB adapter, we'll set a default role for new users
      if (user && !token.role) {
        token.role = "STUDENT";
      }
      return token;
    },
    async session({ session, token }) {
      // Make role available in session with fallback and robust null checks
      if (session?.user) {
        session.user.role = token?.role ? (token.role as "STUDENT" | "COACH" | "ADMIN") : "STUDENT";
      }
      return session;
    },
  },
})



