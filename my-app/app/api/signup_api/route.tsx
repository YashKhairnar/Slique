// https://nextjs.org/docs/pages/building-your-application/routing/api-routes

// model User {
//     id            String          @id @default(cuid())
//     name          String?
//     email         String          @unique
//     emailVerified DateTime?
//     password      String
//     createdAt DateTime @default(now())
//     updatedAt DateTime @updatedAt
//   }


import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import {z} from 'zod';
// import {hash} from 'bcrypt';

const prisma = new PrismaClient()

//validate against this schema
const userSchema = z.object({
//    name:z.string().optional(),
   email:z.string().email(),
   password:z.string().min(6),

}).strict()


export async function POST(
    req: Request
){
    console.log('API route hit'); // Confirm the API is being called
    try{
        //1. get the request body ( formdata here)
        console.log('Parsing request body');
        const body = await req.json()
        console.log('Received body:', body); // Check what data is received
        
        //2 validate the input
        const {email, password} = userSchema.parse(body)
        console.log('Validation passed'); // Confirm validation passes
       
       // 3. Check if user already exists
       try {
        console.log('Checking if user already exists');
        const existingUser = await prisma.user.findUnique({
            where: { email: email }
        });
        console.log('Existing user check done');

        if (existingUser) {
            return NextResponse.json(
                { message: "User already exists" },
                { status: 400 }
            )
        }
    } catch (error) {
        console.error('Error during user existence check:', error);
        throw new Error('Error during user existence check');
    }

        //4. create new user
        //const hashedPassword = await hash(password,10)
        const newUser = await prisma.user.create({
            data:{
                email : email,
                password : password
            }
        })
        return NextResponse.json(
            {
                message:"User created successfully",
                user: newUser
            },
            {status:201}
        );

    }catch(error){
        console.error('Backend error details:', error)
        return new NextResponse(
            JSON.stringify({ message: "Internal server error" }),
            { 
                status: 500,
                headers: { 'Content-Type': 'application/json' }
            }
        )
    }
}
