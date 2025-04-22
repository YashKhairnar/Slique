'use server'
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  { params }:{params:Promise<{userId:string}>}
) {
   const userId = (await params).userId;
   console.log(userId)

    try {
      const modelDetails = await prisma.model.findFirst({
        where: { userId: userId },
        include: { 
          user: true ,
          reviewsReceived: true
        },
      });
      console.log(modelDetails)
      return NextResponse.json({"ModelDetails": modelDetails});
  
    } catch (error) {
      console.error("Error fetching model details:", error);
      return NextResponse.json(
        { error: 'Failed to fetch model details' },
        { status: 500 }
    );
    }
  }