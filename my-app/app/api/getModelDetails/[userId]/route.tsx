import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export async function GET(req:NextRequest,
  { params }: { params: Promise<{userId : string}> }
) {
   const {userId} = await params
  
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