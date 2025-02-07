'use server'
import { PrismaClient } from "@prisma/client";
import { NextRequest } from "next/server";

const prisma = new PrismaClient();

export async function GET(request:NextRequest, { params }:{params:Promise<{id:string}>}) {
  const id = (await params).id
  // console.log(id)
  
  try {
    const job = await prisma.job.findUnique({
      where: { id: id },
      include: { client: true },
    });

    if (!job) {
      return new Response(JSON.stringify({ error: 'Job not found' }), { status: 404 });
    }

    return new Response(JSON.stringify(job), { status: 200 });
  } catch (error) {
    console.error('Error fetching job details:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}