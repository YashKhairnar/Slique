// app/api/submitClient/route.ts
import { PrismaClient } from '@prisma/client';
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/app/auth';

const prisma = new PrismaClient();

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
          contactNumber: data.contactNumber,
          businessRegistrationCertificate: data.businessRegistrationCertificate,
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