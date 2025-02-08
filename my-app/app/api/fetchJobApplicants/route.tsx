import { NextRequest } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

export async function GET(req:NextRequest){
   try{
    const url = new URL(req.url)
    const jobId = url.searchParams.get('jobId')

    const applicants = await prisma.job.findUnique({
        where : { id : jobId},
        select : {applicants:true},
    })

    // console.log(applicants)
    return new Response(JSON.stringify(applicants), { status: 200 });

   }catch(error){
    return new Response(JSON.stringify({ error: 'Failed to fetch job applicants' }), { status: 500 })
   }

}