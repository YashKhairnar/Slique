// This is where you can control the behaviour of the library and specify custom authentication logic, adapters, etc. 
// In this file we’ll pass in all the options to the framework specific initalization function and then export the route handler(s),
// signin and signout methods, and more.
import NextAuth from "next-auth"
import {PrismaAdapter} from "@auth/prisma-adapter"
import { prisma } from "@/prisma"
import Google from "next-auth/providers/google"
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter : PrismaAdapter(prisma),
  providers : [Google]
})


