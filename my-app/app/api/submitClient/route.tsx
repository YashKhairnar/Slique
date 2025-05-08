import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/app/auth';


//get request 
export async function GET() {
  try {
    const customerInfo = await prisma.client.findMany();
    return NextResponse.json(customerInfo);
  } catch (error) {
    return NextResponse.json({ message: 'Failed to fetch customer info' }, { status: 500 });
  }
}

//post request to create a client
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
    const formData = await request.formData();

    // Extract fields from formData
    const data = {
      country: formData.get('country')?.toString() || '',
      companyName: formData.get('companyName')?.toString() || '',
      businessRegistrationNumber: formData.get('businessRegistrationNumber')?.toString() || '',
      email: formData.get('email')?.toString() || '',
      contactPerson: formData.get('contactPerson')?.toString() || '',
      countryCode: formData.get('countryCode')?.toString() || '',
      contactNumber: formData.get('contactNumber')?.toString() || '',
      businessRegistrationCertificate: formData.get('businessRegistrationCertificate'),
      companyWebsite: formData.get('companyWebsite')?.toString() || '',
      instagram: formData.get('instagram')?.toString() || '',
      categories: formData.getAll('categories[]') as string[],
      companyDescription: formData.get('companyDescription')?.toString() || '',
    };

    // Perform basic validation
    if (!data.companyName || !data.businessRegistrationNumber || !data.email || !data.contactPerson || !data.contactNumber || !data.businessRegistrationCertificate || !data.countryCode || !data.categories) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Handle file upload (assuming you have a function to handle file uploads)
    const certificateUrl = await handleFileUpload(data.businessRegistrationCertificate);

    // Use a transaction to create client and update user type
    const result = await prisma.$transaction(async (tx) => {
      // Create the client
      const client = await tx.client.create({
        data: {
          userId: session.user.id,
          country: data.country,
          companyName: data.companyName,
          businessRegistrationNumber: data.businessRegistrationNumber,
          email: data.email,
          contactPerson: data.contactPerson,
          countryCode: data.countryCode,
          contactNumber: data.contactNumber,
          categories: data.categories,
          businessRegistrationCertificate: certificateUrl ,
          companyWebsite: data.companyWebsite,
          instagram: data.instagram,
          companyDescription: data.companyDescription
        },
      });

      // Update the user type
      const updatedUser = await tx.user.update({
        where: { id: session.user.id },
        data: { type: 'client' },
      });

      return { client, updatedUser };
    });

    return NextResponse.json(result, { status: 201 });

  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { message: 'Error creating client', error: error.message },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

// Mock function to handle file upload
async function handleFileUpload(file: File): Promise<string> {
  // Implement your file upload logic here
  // For now, we just return a placeholder URL
  return 'https://example.com/path/to/uploaded/file';
}