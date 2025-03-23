// app/api/submitJob/route.ts
import { PrismaClient } from '@prisma/client';
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/app/auth'; // Ensure this is your custom auth function
import { nullable } from 'zod';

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
    console.log(data)
    // Validate data
    const {
      title,
      description,
      shootingType,
      contentType,
      hours,
      modelsRequired,
      scope,
      expected_shooting_data_range,
      deadline,
      gender,
      budget,
      exposure,
      additionalInfo,
    } = data;

    if (
      !title || !description || !shootingType || !contentType || !hours ||
      !modelsRequired || !scope || !expected_shooting_data_range || !deadline ||
      !gender || !budget || !exposure  || !additionalInfo
    ) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Use a transaction to create job
    const job = await prisma.job.create({
      data: {
        clientId: session.user.id,
        title,
        description,
        shootingType,
        contentType,
        hours,
        modelsRequired,
        scope,
        expected_shooting_data_range: new Date(expected_shooting_data_range),
        deadline: new Date(deadline),
        gender,
        budget,
        exposure,
        additionalInfo,
        status:'Open',
        recruits:0,
<<<<<<< HEAD
        applicants:0,
=======
        // applicants:,
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
      }
    });

    return NextResponse.json({ job }, { status: 201 });

  } catch (error) {
    console.error('Error:', error.message || error);
    return NextResponse.json(
      { message: 'Error creating job' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}