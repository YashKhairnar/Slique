import { NextRequest } from 'next/server';
import { prisma } from "@/lib/prisma";
import { auth } from '@/app/auth';

// GET handler to fetch client information
export async function GET() {
  try {
    const session = await auth();
    const userId = session?.user?.id;
    
    console.log("Current session data:", JSON.stringify(session, null, 2));
    
    if (!userId) {
      console.log("Authentication failed: No valid session");
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }

    console.log(`Fetching client info for user ID: ${userId}`);
    
    // Fetch client information from database using prisma
    const clientInfo = await prisma.client.findUnique({
      where: { userId },
      select: {
        country: true,
        companyName: true,
        businessRegistrationNumber: true,
        contactPerson: true,
        contactNumber: true,
        businessRegistrationCertificate: true,
        companyWebsite: true,
        instagram: true,
        companyDescription: true,
        email: true
      }
    });

    console.log("Raw client info from database:", JSON.stringify(clientInfo, null, 2));

    if (!clientInfo) {
      console.log(`No client info found for user ID: ${userId}`);
      return new Response(JSON.stringify({ error: "Client information not found" }), { status: 404 });
    }

    // Format the response to exactly match the CustomerInfo interface from the frontend
    const formattedClientInfo = {
      country: clientInfo.country || "",
      companyName: clientInfo.companyName || "",
      businessRegistrationNumber: clientInfo.businessRegistrationNumber || "",
      email: clientInfo.email || "",
      contactPerson: clientInfo.contactPerson || "",
      contactNumber: clientInfo.contactNumber || "",
      businessRegistrationCertificate: null, // File object can't be returned from API
      companyWebsite: clientInfo.companyWebsite || "",
      instagram: clientInfo.instagram || "",
      companyDescription: clientInfo.companyDescription || "",
      businessRegistrationCertificateUrl: clientInfo.businessRegistrationCertificate || "",
    };

    console.log("Formatted client info sent to frontend:", JSON.stringify(formattedClientInfo, null, 2));
    return new Response(JSON.stringify(formattedClientInfo), { status: 200 });
    
  } catch (error) {
    console.error("Error fetching client information:", error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch client information", details: error instanceof Error ? error.message : "Unknown error" }), 
      { status: 500 }
    );
  }
}

// PUT handler to update client information
export async function PUT(req: NextRequest) {
  try {
    const session = await auth();
    const userId = session?.user?.id;
    
    console.log("Current session data for PUT request:", JSON.stringify(session, null, 2));
    
    if (!userId) {
      console.log("Authentication failed for PUT request: No valid session");
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }

    console.log(`Updating client info for user ID: ${userId}`);
    
    // Parse the request body
    const data = await req.json();
    console.log("Client info update data received:", JSON.stringify(data, null, 2));
    
    // Validate the data based on your schema requirements
    if (data.companyName !== undefined && data.companyName.trim() === '') {
      console.log("Validation error: Company name cannot be empty");
      return new Response(JSON.stringify({ error: "Company name cannot be empty" }), { status: 400 });
    }

    try {
      // Check if client exists before updating
      const existingClient = await prisma.client.findUnique({
        where: { userId }
      });

      if (!existingClient) {
        console.log(`No existing client found for user ID: ${userId}`);
        return new Response(JSON.stringify({ error: "Client not found" }), { status: 404 });
      }
      
      // Update client information
      const updatedClient = await prisma.client.update({
        where: { userId },
        data: {
          // Only include fields that are provided in the request
          ...(data.country !== undefined && { country: data.country }),
          ...(data.companyName !== undefined && { companyName: data.companyName }),
          ...(data.businessRegistrationNumber !== undefined && { businessRegistrationNumber: data.businessRegistrationNumber }),
          ...(data.contactPerson !== undefined && { contactPerson: data.contactPerson }),
          ...(data.contactNumber !== undefined && { contactNumber: data.contactNumber }),
          ...(data.companyWebsite !== undefined && { companyWebsite: data.companyWebsite }),
          ...(data.instagram !== undefined && { instagram: data.instagram }),
          ...(data.companyDescription !== undefined && { companyDescription: data.companyDescription }),
          ...(data.email !== undefined && { email: data.email }),
          ...(data.businessRegistrationCertificateUrl !== undefined && { 
            businessRegistrationCertificate: data.businessRegistrationCertificateUrl 
          })
        }
      });

      console.log("Client info updated successfully:", JSON.stringify(updatedClient, null, 2));
      return new Response(JSON.stringify({ 
        message: "Client information updated successfully",
        data: updatedClient
      }), { status: 200 });
    } catch (dbError) {
      console.error("Database error during update:", dbError);
      return new Response(
        JSON.stringify({ error: "Database error occurred", details: dbError instanceof Error ? dbError.message : "Unknown error" }), 
        { status: 500 }
      );
    }
    
  } catch (error) {
    console.error("Error updating client information:", error);
    return new Response(
      JSON.stringify({ error: "Failed to update client information", details: error instanceof Error ? error.message : "Unknown error" }), 
      { status: 500 }
    );
  }
}