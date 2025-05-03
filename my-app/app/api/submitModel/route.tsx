// app/api/submitModel/route.ts
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/app/auth';

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get the data from request
    const data = await request.json();
    console.log("Received model data:", JSON.stringify(data));
    
    // Sanitize and validate the data
    const sanitizedData = {
      basicInfo: sanitizeJson(data.basicInfo || {}),
      agencyInfo: sanitizeJson(data.agencyInfo || {}),
      modelInfo: sanitizeJson(data.modelInfo || {}),
      pricingInfo: sanitizeJson(data.pricingInfo || {}),
      mediaInfo: sanitizeJson(data.mediaInfo || { mainImage: '', detailedImages: [], videos: [] }),
      workInfo: sanitizeJson(data.workInfo || {}),
      eduInfo: sanitizeJson(data.eduInfo || {}),
      skillInfo: sanitizeJson(data.skillInfo || {}),
    };
    
    console.log("Sanitized data:", JSON.stringify(sanitizedData));

    // Use a transaction to create model and update user type
    const result = await prisma.$transaction(async (tx) => {
      // Check if a model already exists for this user
      const existingModel = await tx.model.findFirst({
        where: { userId: session.user.id }
      });

      if (existingModel) {
        // Update existing model
        const updatedModel = await tx.model.update({
          where: { id: existingModel.id },
          data: {
            basicInfo: sanitizedData.basicInfo,
            agencyInfo: sanitizedData.agencyInfo,
            modelInfo: sanitizedData.modelInfo,
            pricingInfo: sanitizedData.pricingInfo,
            mediaInfo: sanitizedData.mediaInfo,
            workInfo: sanitizedData.workInfo,
            eduInfo: sanitizedData.eduInfo,
            skillInfo: sanitizedData.skillInfo,
          },
        });
        return { model: updatedModel, isNew: false };
      } else {
        // Create new model
        const newModel = await tx.model.create({
          data: {
            userId: session.user.id,
            basicInfo: sanitizedData.basicInfo,
            agencyInfo: sanitizedData.agencyInfo,
            modelInfo: sanitizedData.modelInfo,
            pricingInfo: sanitizedData.pricingInfo,
            mediaInfo: sanitizedData.mediaInfo,
            workInfo: sanitizedData.workInfo,
            eduInfo: sanitizedData.eduInfo,
            skillInfo: sanitizedData.skillInfo,
          },
        });

        // Update the user type
        await tx.user.update({
          where: { id: session.user.id },
          data: { type: 'model' },
        });

        return { model: newModel, isNew: true };
      }
    });

    return NextResponse.json(result, { status: 201 });

  } catch (error) {
    console.error('Error in submitModel API:', error);
    
    // Return a more detailed error message
    return NextResponse.json(
      { 
        message: 'Error creating model', 
        details: error instanceof Error ? error.message : 'Unknown error',
        stack: process.env.NODE_ENV === 'development' ? (error instanceof Error ? error.stack : null) : undefined
      },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

// Helper function to ensure JSON data is valid for Prisma
function sanitizeJson(data: any): any {
  if (!data) return {};
  
  // For arrays, sanitize each element
  if (Array.isArray(data)) {
    return data.map(item => sanitizeJson(item));
  }
  
  // For objects, sanitize each property
  if (typeof data === 'object' && data !== null) {
    const result: Record<string, any> = {};
    
    for (const [key, value] of Object.entries(data)) {
      // Skip File objects and other non-serializable values
      if (value instanceof File || 
          typeof value === 'function' || 
          (typeof value === 'object' && value !== null && !Array.isArray(value) && !(value.constructor === Object))) {
        continue;
      }
      
      // Recursively sanitize nested objects
      result[key] = sanitizeJson(value);
    }
    
    return result;
  }
  
  // Return primitive values as is
  return data;
}