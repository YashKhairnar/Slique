'use server'
import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/app/auth";
const prisma = new PrismaClient();

export async function GET(request:NextRequest) {
  const session = await auth()
  
  try {
    const jobs = await prisma.job.findMany();

    if (!jobs) {
      return new Response(JSON.stringify({ error: 'Jobs not found' }), { status: 404 });
    }

    
    return NextResponse.json({jobs});

  } catch (error) {
    console.error('Error fetching jobs:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}