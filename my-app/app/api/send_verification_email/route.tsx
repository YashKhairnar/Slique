import { PrismaClient } from "@prisma/client";
import { sendVerificationEmail } from "@/app/actions/NodeMailer_utlity";
import crypto from 'crypto'
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient()

export async function POST(req:NextRequest){
    const { email } = await req.json();
    
    const token = crypto.randomBytes(32).toString('hex')
    const tokenExpiry = new Date(Date.now() + 3600000) //1 hour from now

    //update user with the new token for verification
    await prisma.user.update({
        where : {email},
        data : {
            verifyToken: token,
            verifyTokenExpire: tokenExpiry
        },
    })

    //send mail for verification
    await sendVerificationEmail(email,token)
    
    return  NextResponse.json({message:"Verification Email Sent"},{status:200})
}