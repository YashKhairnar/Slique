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
    // Add timeout to the database query
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Database query timed out')), 10000)
    );
    
    const modelPromise = prisma.model.findFirst({
      where: { userId: modelId },
      include: {
        user: true,
        reviewsReceived: {
          include : {
            client : true,
          }
        }
      },
    });
    
    // Race the database query against a timeout
    const modelDetails = await Promise.race([
      modelPromise,
      timeoutPromise
    ]) as any;  // Cast to any as TypeScript won't know which type won the race
    
    if (!modelDetails) {
      return NextResponse.json(
        { error: 'Model not found' },
        { status: 404 }
      );
    }

    // Pre-process data to ensure it can be rendered
    function preprocessField(field) {
      if (!field) return field;
      
      // If it's a JSON string, parse it
      if (typeof field === 'string' && (field.startsWith('{') || field.startsWith('['))) {
        try {
          return JSON.parse(field);
        } catch (e) {
          return field;
        }
      }
      return field;
    }
    
    const processedModelDetails = {
      ...modelDetails,
      basicInfo: preprocessField(modelDetails.basicInfo),
      mediaInfo: preprocessField(modelDetails.mediaInfo),
      modelInfo: preprocessField(modelDetails.modelInfo),
      agencyInfo: preprocessField(modelDetails.agencyInfo),
      workInfo: preprocessField(modelDetails.workInfo),
      eduInfo: preprocessField(modelDetails.eduInfo),
      skillInfo: preprocessField(modelDetails.skillInfo),
    };

    console.log("Found model details:", processedModelDetails);
    return NextResponse.json({ "ModelDetails": processedModelDetails });
    
  } catch (error) {
    console.error("Error fetching model details:", error);
    return NextResponse.json(
      { error: 'Failed to fetch model details' },
      { status: 500 }
    );
  }
}