'use server'
import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";
import { auth } from "@/app/auth";

export async function GET(request:NextRequest, { params }:{params:Promise<{jobId:string}>}) {
  const id = (await params).jobId
  const session = await auth()
  console.log(id)
  
  try {
    const job = await prisma.job.findUnique({
      where: { id: id },
      include: { 
        client: {
          include : {
            reviewsReceived : {
              include : {
                model : { 
                 include : {
                   user: true,
                },
              }
             },
           }
          }},
        applicants : true,
        likedBy  : true,
      },
    });

    if (!job) {
      return new Response(JSON.stringify({ error: 'Job not found' }), { status: 404 });
    }

    const likedByModel = job.likedBy.some(like => like.modelId === session?.user?.id);
    
    return new Response(JSON.stringify({ job: job, liked: likedByModel }), { status: 200 });

  } catch (error) {
    console.error('Error fetching job details:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}