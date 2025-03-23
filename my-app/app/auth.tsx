// 1. Import statements
import NextAuth from "next-auth"  // Core NextAuth library
import { PrismaAdapter } from "@auth/prisma-adapter"  // Adapter for database operations
<<<<<<< HEAD
import { prisma } from "@/prisma"  // Your Prisma client instance
=======
import { prisma } from "@/lib/prisma"  // Your Prisma client instance
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
import GoogleProvider from "next-auth/providers/google"  // Google OAuth provider
import KakaoProvider from "next-auth/providers/kakao"  // Kakao OAuth provider
import CredentialsProvider from "next-auth/providers/credentials"  // Email/password provider
import { compare } from 'bcrypt'  // For password comparison
import Resend from "next-auth/providers/resend"

// 2. Main NextAuth configuration
export const { handlers, signIn, signOut, auth } = NextAuth({
  // Configure Prisma as the database adapter
  adapter: PrismaAdapter(prisma),
  
  // Enable debug mode in development
  debug: process.env.NODE_ENV === 'development',
  
  // Session configuration
  session: { 
    strategy: "jwt",  // Use JWT for session handling
    maxAge: 30 * 24 * 60 * 60, // Session expires in 30 days
  },

  // Custom pages configuration
  pages: {
    signIn: '/auth/login',  // Custom login page
    error: '/auth/error',   // Custom error page
    signOut: '/auth/signout', // Custom signout page
  },

  // Authentication providers configuration
  providers: [
    // 3. Google OAuth Provider
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: "select_account",  // Always show account selector
          access_type: "offline",    // Get refresh token
          response_type: "code"      // Authorization code flow
        }
      }
    }),

    // 4. Kakao OAuth Provider
    KakaoProvider({
      clientId: process.env.KAKAO_CLIENT_ID!,
      clientSecret: process.env.KAKAO_CLIENT_SECRET!
    }),

    // 5. Credentials (Email/Password) Provider
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      // Authorization function for credentials
      async authorize(credentials) {
        try {
          // Validate input
          if (!credentials?.email || !credentials?.password) {
            throw new Error('Please enter an email and password')
          }

          // Find user in database
          const user = await prisma.user.findUnique({
            where: { email: credentials.email },
            select: {  // Only select necessary fields
              id: true,
              email: true,
              password: true,
              name: true,
              image: true
            }
          });

          // Check if user exists
          if (!user || !user.password) {
            throw new Error('No user found with this email')
          }

          // Verify password
          const isPasswordValid = await compare(
            credentials.password,
            user.password
          );

          if (!isPasswordValid) {
            throw new Error('Invalid password')
          }

          // Return user data without password
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            image: user.image
          }
        } catch (error) {
          console.error('Auth error:', error)
          return null
        }
      } 
    }),

    //Resend provider
    Resend
  ],

  // 6. Callback Functions
  callbacks: {
    // Called when signing in
    async signIn({ user, account, profile }) {
      try {
        // Handle OAuth sign ins
        if (account?.provider === "google" ) {
          //check if the user already exists with the same email
          const existingUser = await prisma.user.findUnique({
            where : {email: user.email},
            include : {accounts : true}
          });

          if(existingUser){
            //check if this google account is already linked
            const existingGoogleAccount = existingUser.accounts.find(
              (acc)=>acc.provider === "google"
            );

            if(!existingGoogleAccount){
              // Link google account to existing user
              await prisma.$transaction(async (tx) => {
                await tx.account.create({
                  data: {
                    userId: existingUser.id,
                    type: account.type,
                    provider: account.provider,
                    providerAccountId: account.providerAccountId,
                    access_token: account.access_token,
                    token_type: account.token_type,
                    expires_at: account.expires_at,
                    refresh_token: account.refresh_token,
                    scope: account.scope,
                    id_token: account.id_token,
                    session_state: account.session_state
                  }
                });
    
                await tx.user.update({
                  where: { id: existingUser.id },  // Add where clause
                  data: {
                    name: user.name ?? existingUser.name,
                    image: user.image ?? existingUser.image,
                  }
                });
              });
            }
          } else {
            // Create new user with Google account
            const newUser = await prisma.user.create({
              data: {
                email: user.email,
                name: user.name,
                image: user.image,
                accounts: {
                  create: {
                    type: account.type,
                    provider: account.provider,
                    providerAccountId: account.providerAccountId,
                    access_token: account.access_token,
                    token_type: account.token_type,
                    expires_at: account.expires_at,
                    refresh_token: account.refresh_token,
                    scope: account.scope,
                    id_token: account.id_token,
                    session_state: account.session_state
                  }
                }
              }
            });
        }
      }
        return true
      } catch (error) {
        console.error('SignIn callback error:', error)
        return false
      }
    },

    // JWT callback - called whenever JWT is created or updated
    async jwt({ token, user, account, profile }) {
      if (user) {
        // Add user data to token
        token.id = user.id
        token.email = user.email
        token.name = user.name
        token.picture = user.image
      }
      if (account) {
        token.provider = account.provider
      }
      return token
    },

    // Session callback - called whenever session is checked
    async session({ session, token }) {
      if (session.user) {
        // Add user data to session
        session.user.id = token.id as string
        session.user.email = token.email as string
        session.user.name = token.name as string
        session.user.image = token.picture as string | null
      }
      return session
    }
  },

  // 7. Event Handlers
  events: {
    async signIn({ user, account, profile }) {
      console.log('User signed in:', user.email)
    },
    async signOut({ session, token }) {
      console.log('User signed out')
    },
    async error(error) {
      console.error('Auth error:', error)
    }
  },

  // 8. Logger Configuration
  logger: {
    error(code, ...message) {
      console.error(code, message)
    },
    warn(code, ...message) {
      console.warn(code, message)
    },
    debug(code, ...message) {
      if (process.env.NODE_ENV === 'development') {
        console.debug(code, message)
      }
    }
  }
})