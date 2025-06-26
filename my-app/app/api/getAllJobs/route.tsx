'use server'

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {

  try {
    
    const jobs = await prisma.job.findMany({
      include:{
        client : true,
      },
      orderBy: {
        createdAt : 'desc'
      }
    });

    if (!jobs) {
      return new Response(JSON.stringify({ error: 'Jobs not found' }), { status: 404 });
    }
    return NextResponse.json({jobs});

  } catch (error) {
    console.error('Error fetching jobs:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}