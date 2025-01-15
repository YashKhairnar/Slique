// https://nextjs.org/docs/pages/building-your-application/routing/api-routes

import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// const prisma = new PrismaClient()

export async function POST(
    req: Request
){
    const userData = await req.json()
    console.log(userData)
    return NextResponse.json({message:"signup successfull"})
}
