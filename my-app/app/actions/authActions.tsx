"use server"

import {signIn, signOut} from "@/app/auth"
import { AuthError } from "next-auth"
<<<<<<< HEAD
import {prisma} from "@/prisma"
=======
import {prisma} from "@/lib/prisma"
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
import {hash} from "bcrypt"

//registers new user
export async function registerUser(data: { 
    email: string, 
    password: string,
  }) {
    try {
      //see if the user already signed up with email/password
      const existingUser = await prisma.user.findUnique({
        where: { email: data.email},
        include : { accounts : true} // Include accounts relation
      });
  
      // 2. Handle existing email/password user
      if (existingUser?.password) {
        throw new Error('Email already registered with password');
    }

      const hashedPassword = await hash(data.password, 10)
  
      if (existingUser) {
        // 4. Update existing OAuth user with password
        const updatedUser = await prisma.user.update({
            where: { id: existingUser.id },
            data: { 
                password: hashedPassword,
            },
            select: {
                id: true,
                email: true,
                name: true,
                image: true,
                accounts: {
                    select: {
                        provider: true
                    }
                }
            }
        });
        console.log(`Added password to OAuth account: ${data.email}`);
            return { 
                success: true, 
                user: updatedUser,
                message: 'Password added to existing OAuth account'
            };
        }


      // 5. Create new user if no existing account
        const newUser = await prisma.user.create({
            data: {
                email: data.email,
                password: hashedPassword,
            },
            select: {
                id: true,
                email: true,
                name: true,
                image: true
            }
        });

        return { 
            success: true, 
            user: newUser,
            message: 'New user created with password'
        };

    } catch (error) {
      return { success: false, error: (error as Error).message }
    }
  }




  
//logs in existing user
export async function handleCredentialsLogin({email,password}:{
    email:string,
    password: string
}){
    try{
        await signIn("credentials",{email,password,redirectTo:"/"})
    }catch(error){
        if( error instanceof AuthError){
            switch (error.type){
                case 'CredentialsSignin':
                    return{
                        message: "Invalid Credentials"
                    }
                default:
                    return{
                        message: "Something went wrong",
                    }
            }
        }
        throw error
    }
}

export async function handleSignOut(){
    await signOut();
}