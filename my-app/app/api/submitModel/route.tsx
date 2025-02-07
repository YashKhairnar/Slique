// app/api/submitModel/route.ts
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
    console.log("data", data)
     // Use a transaction to create model and update user type
     const result = await prisma.$transaction(async (tx) => {
      // Create the model
      const model = await tx.model.create({
        data: {
          userId: session.user.id,
          basicInfo: data.basicInfo,
          agencyInfo: data.agencyInfo,
          modelInfo: data.modelInfo,
          pricingInfo: data.pricingInfo,
          mediaInfo: data.mediaInfo,
          workInfo: data.workInfo,
          eduInfo: data.eduInfo,
          skillInfo: data.skillInfo,
        },
      });

      // Update the user type
      const updatedUser = await tx.user.update({
        where: { id: session.user.id },
        data: { type: 'model' },
      });

      return { model, updatedUser };
    });

    return NextResponse.json(result, { status: 201 });

  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { message: 'Error creating model' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}