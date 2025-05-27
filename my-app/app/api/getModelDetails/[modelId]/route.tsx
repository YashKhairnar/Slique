'use server'
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ modelId: string }> }
) {
  const modelId = (await params).modelId;
  console.log("Fetching model with ID:", modelId);

  try {
    const modelDetails = await prisma.model.findFirst({
      where: { userId: modelId }, // Changed userId to id assuming your model has an 'id' field
      include: {
        user: true,
        reviewsReceived: {
          include : {
            client : true,
          }
        }
      },
    });
    
    if (!modelDetails) {
      return NextResponse.json(
        { error: 'Model not found' },
        { status: 404 }
      );
    }

    console.log("Found model details:", modelDetails);
    return NextResponse.json({ "ModelDetails": modelDetails });
    
  } catch (error) {
    console.error("Error fetching model details:", error);
    return NextResponse.json(
      { error: 'Failed to fetch model details' },
      { status: 500 }
    );
  }
}