// In the context of Auth.js and Next.js, middleware is used to intercept incoming requests before they reach your application's route handlers.
// The middleware exported from auth.ts (via export { auth as middleware }) ensures that the user's session is kept alive and valid by refreshing it as needed.
//https://nextjs.org/docs/app/building-your-application/routing/redirecting#nextresponseredirect-in-middleware
//https://authjs.dev/guides/edge-compatibility#split-config
// we wont be able to fetch userId here becuase authConfig has no association with db here.

import { NextRequest, NextResponse } from 'next/server';
import authConfig  from './app/auth.config';
import NextAuth from 'next-auth';

export const { auth } = NextAuth(authConfig)

export async function middleware(request:NextRequest){
    const session = await auth()
    
    if(!session){
     return NextResponse.redirect(new URL('/auth/login', request.url)) 
    }


   return NextResponse.next(); // Return the modified response
}

export const config = {
    matcher : ["/message", "/jobsPortal", "/quotation", "/mySchedule"]
}





