import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/app/auth";

const prisma = new PrismaClient();

// Fetch customer info (GET)
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // Fetch customer info based on the logged-in user
    const customer = await prisma.client.findUnique({
      where: { userId: session.user.id },
    });

    if (!customer) {
      return NextResponse.json({ message: "Customer info not found" }, { status: 404 });
    }

    return NextResponse.json(customer);
  } catch (error) {
    console.error("Error fetching customer info:", error);
    return NextResponse.json({ message: "Server error", error: error.message }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}

// Update customer info (POST)
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const updates = {
      country: formData.get("country")?.toString(),
      companyName: formData.get("companyName")?.toString(),
      businessRegistrationNumber: formData.get("businessRegistrationNumber")?.toString(),
      email: formData.get("email")?.toString(),
      contactPerson: formData.get("contactPerson")?.toString(),
      contactNumber: formData.get("contactNumber")?.toString(),
      companyWebsite: formData.get("companyWebsite")?.toString(),
      instagram: formData.get("instagram")?.toString(),
      companyDescription: formData.get("companyDescription")?.toString(),
    };

    // Handle file upload if provided
    const businessRegistrationCertificate = formData.get("businessRegistrationCertificate") as File | null;
    if (businessRegistrationCertificate) {
      updates.businessRegistrationCertificate = await handleFileUpload(businessRegistrationCertificate);
    }

    // Update customer info
    const updatedCustomer = await prisma.client.update({
      where: { userId: session.user.id },
      data: updates,
    });

    return NextResponse.json(updatedCustomer, { status: 200 });
  } catch (error) {
    console.error("Error updating customer info:", error);
    return NextResponse.json({ message: "Error updating info", error: error.message }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}

// Mock function to handle file upload
async function handleFileUpload(file: File): Promise<string> {
  // Implement actual file upload logic (e.g., AWS S3, Firebase, etc.)
  return "https://example.com/path/to/uploaded/file";
}
