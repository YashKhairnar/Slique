import { NextRequest } from 'next/server';
import { prisma } from "@/lib/prisma";
import { auth } from '@/app/auth';

// GET handler to fetch model information
export async function GET() {
  try {
    const session = await auth();
    const userId = session?.user?.id;
    
    console.log("Current session data:", JSON.stringify(session, null, 2));
    
    if (!userId) {
      console.log("Authentication failed: No valid session");
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }

    console.log(`Fetching model info for user ID: ${userId}`);
    
    // Fetch model information from database using prisma according to schema
    const modelInfo = await prisma.model.findUnique({
      where: { userId },
      select: {
        basicInfo: true,
        agencyInfo: true,
        modelInfo: true,
        categories: true,
        YOE: true,
        Hires: true,
        pricingInfo: true,
        mediaInfo: true,
        workInfo: true,
        eduInfo: true,
        skillInfo: true
      }
    });

    console.log("Raw model info from database:", JSON.stringify(modelInfo, null, 2));

    if (!modelInfo) {
      console.log(`No model info found for user ID: ${userId}`);
      return new Response(JSON.stringify({ error: "Model information not found" }), { status: 404 });
    }

    return new Response(JSON.stringify(modelInfo), { status: 200 });
    
  } catch (error) {
    console.error("Error fetching model information:", error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch model information", details: error instanceof Error ? error.message : "Unknown error" }), 
      { status: 500 }
    );
  }
}

// POST handler to create model information
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    const userId = session?.user?.id;
    
    if (!userId) {
      console.log("Authentication failed for POST request: No valid session");
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }

    // Parse the request body
    const data = await req.json();
    console.log("Model info data received:", JSON.stringify(data, null, 2));
    
    try {
      // Check if model already exists
      const existingModel = await prisma.model.findUnique({
        where: { userId }
      });

      let modelInfo;
      if (existingModel) {
        // Update existing model
        modelInfo = await prisma.model.update({
          where: { userId },
          data: {
            // Update only the provided fields
            ...(data.basicInfo && { basicInfo: data.basicInfo }),
            ...(data.agencyInfo && { agencyInfo: data.agencyInfo }),
            ...(data.modelInfo && { modelInfo: data.modelInfo }),
            ...(data.categories && { categories: data.categories }),
            ...(data.YOE !== undefined && { YOE: data.YOE }),
            ...(data.Hires !== undefined && { Hires: data.Hires }),
            ...(data.pricingInfo && { pricingInfo: data.pricingInfo }),
            ...(data.mediaInfo && { mediaInfo: data.mediaInfo }),
            ...(data.workInfo && { workInfo: data.workInfo }),
            ...(data.eduInfo && { eduInfo: data.eduInfo }),
            ...(data.skillInfo && { skillInfo: data.skillInfo })
          }
        });
      } else {
        // Create new model with default values for required fields
        modelInfo = await prisma.model.create({
          data: {
            userId,
            basicInfo: data.basicInfo || {},
            agencyInfo: data.agencyInfo || {},
            modelInfo: data.modelInfo || {},
            categories: data.categories || [],
            YOE: data.YOE || 0,
            Hires: data.Hires || 0,
            pricingInfo: data.pricingInfo || {},
            mediaInfo: data.mediaInfo || {},
            workInfo: data.workInfo || {},
            eduInfo: data.eduInfo || {},
            skillInfo: data.skillInfo || {}
          }
        });
      }

      console.log("Model info saved successfully:", JSON.stringify(modelInfo, null, 2));
      return new Response(JSON.stringify({ 
        message: "Model information saved successfully",
        data: modelInfo
      }), { status: 200 });
    } catch (dbError) {
      console.error("Database error during save:", dbError);
      return new Response(
        JSON.stringify({ error: "Database error occurred", details: dbError instanceof Error ? dbError.message : "Unknown error" }), 
        { status: 500 }
      );
    }
    
  } catch (error) {
    console.error("Error saving model information:", error);
    return new Response(
      JSON.stringify({ error: "Failed to save model information", details: error instanceof Error ? error.message : "Unknown error" }), 
      { status: 500 }
    );
  }
}

// PUT handler to update model information
export async function PUT(req: NextRequest) {
  try {
    const session = await auth();
    const userId = session?.user?.id;
    
    if (!userId) {
      console.log("Authentication failed for PUT request: No valid session");
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }

    // Parse the request body
    const data = await req.json();
    console.log("Model info update data received:", JSON.stringify(data, null, 2));
    
    try {
      // Check if model exists before updating
      const existingModel = await prisma.model.findUnique({
        where: { userId }
      });

      if (!existingModel) {
        console.log(`No existing model found for user ID: ${userId}`);
        return new Response(JSON.stringify({ error: "Model not found" }), { status: 404 });
      }
      
      // Update model information
      const updatedModel = await prisma.model.update({
        where: { userId },
        data: {
          ...(data.basicInfo && { basicInfo: data.basicInfo }),
          ...(data.agencyInfo && { agencyInfo: data.agencyInfo }),
          ...(data.modelInfo && { modelInfo: data.modelInfo }),
          ...(data.categories && { categories: data.categories }),
          ...(data.YOE !== undefined && { YOE: data.YOE }),
          ...(data.Hires !== undefined && { Hires: data.Hires }),
          ...(data.pricingInfo && { pricingInfo: data.pricingInfo }),
          ...(data.mediaInfo && { mediaInfo: data.mediaInfo }),
          ...(data.workInfo && { workInfo: data.workInfo }),
          ...(data.eduInfo && { eduInfo: data.eduInfo }),
          ...(data.skillInfo && { skillInfo: data.skillInfo })
        }
      });

      console.log("Model info updated successfully:", JSON.stringify(updatedModel, null, 2));
      return new Response(JSON.stringify({ 
        message: "Model information updated successfully",
        data: updatedModel
      }), { status: 200 });
    } catch (dbError) {
      console.error("Database error during update:", dbError);
      return new Response(
        JSON.stringify({ error: "Database error occurred", details: dbError instanceof Error ? dbError.message : "Unknown error" }), 
        { status: 500 }
      );
    }
    
  } catch (error) {
    console.error("Error updating model information:", error);
    return new Response(
      JSON.stringify({ error: "Failed to update model information", details: error instanceof Error ? error.message : "Unknown error" }), 
      { status: 500 }
    );
  }
}
