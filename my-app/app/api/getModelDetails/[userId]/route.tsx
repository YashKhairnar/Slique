import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export async function GET(req:NextRequest) {
   const userId = req.nextUrl.searchParams.get('userId')
  
    try {
      const modelDetails = await prisma.model.findFirst({
        where: { userId: userId },
        include: { 
          user: true ,
          reviewsReceived: true
        },
      });
      //console.log(modelDetails)
      return modelDetails;
  
    } catch (error) {
      console.error("Error fetching model details:", error);
      return null;
    }
  }