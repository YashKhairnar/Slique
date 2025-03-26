//for middleware , we are seperating auth.tsx such that only auth things remain here while the combination of auth and model remain in auth.tsx
import type { NextAuthConfig } from "next-auth"


export default {
    session: { 
        strategy: "jwt",  // Use JWT for session handling
        maxAge: 30 * 24 * 60 * 60, // Session expires in 30 days
      },

       providers: [], //overriden in auth.tsx file
      
}satisfies NextAuthConfig