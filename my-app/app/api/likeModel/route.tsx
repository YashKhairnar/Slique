import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  const { clientId, modelId } = await req.json();
//   console.log("client Id", clientId, "model Id",modelId)
//   return 
  if (!clientId || !modelId) {
    return NextResponse.json({ error: 'Client ID and Model ID are required' }, { status: 400 });
  }

  try {
    // Create a new like entry
    const like = await prisma.like.create({
      data: {
        clientId,
        modelId,
      },
    });

    return NextResponse.json({ message: 'Model liked successfully', like });
  } catch (error) {
    return NextResponse.json({ error: 'An error occurred while liking the model' }, { status: 500 });
  }
}