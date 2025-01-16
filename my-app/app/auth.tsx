// This is where you can control the behaviour of the library and specify custom authentication logic, adapters, etc. 
// In this file we’ll pass in all the options to the framework specific initalization function and then export the route handler(s),
// signin and signout methods, and more.
// auth.tsx
// auth.tsx
import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/prisma"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"
import { compare } from 'bcrypt'  // Changed from hash to compare
import { z } from 'zod'

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Schema validation for user input
        const loginSchema = z.object({
          email: z.string().email(),
          password: z.string().min(6),
        }).strict();

        try {
          // Validate the input
          const { email, password } = loginSchema.parse(credentials);

          // Find the user first
          const user = await prisma.user.findUnique({
            where: { email }  // Only search by email
          });

          // If user doesn't exist
          if (!user || !user.password) {
            return new Error("Invalid email");
          }

          // Compare password with stored hash
          const passwordMatch = await compare(password, user.password);

          if (!passwordMatch) {
            return new Error("Invalid password");
          }
    
          // Return user object without password
          const { password: _, ...userWithoutPassword } = user;
          return userWithoutPassword;

        } catch (error) {
          return new Error("Something went wrong");
        }
      }
    })
  ],
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async redirect({ url, baseUrl }) {
      // Redirect to dashboard after successful login
      return `/` // or any other page you want to redirect to
    }
  }
})