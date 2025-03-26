'use server'

import {  NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {

  try {
    const models = await prisma.model.findMany();

    if (!models) {
      return new Response(JSON.stringify({ error: 'Models not found' }), { status: 404 });
    }

    
    return NextResponse.json({models});

  } catch (error) {
    console.error('Error fetching models:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
}