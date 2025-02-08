import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { auth } from '@/app/auth'; // Adjust the import path as needed

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
    const session = await auth();
    const userId = session?.user?.id;
    const {jobId} = await req.json() // Assuming job jobId is passed as a query parameter

    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const response = await prisma.likeJob.create({
            data: {
                jobId: jobId,
                modelId : userId
            }
        });
        return NextResponse.json(response);
    } catch (error) {
        console.error("Error liking job:", error);
        return NextResponse.json({ error: "Error liking job" }, { status: 500 });
    }
}

export async function DELETE(req:NextRequest) {
    const session = await auth();
    const userId = session?.user?.id;
    const {jobId} = await req.json()// Assuming job jobId is passed as a query parameter

    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const response = await prisma.likeJob.deleteMany({
            where: {
                jobId: jobId,
                modelId : userId
            }
        });
        return NextResponse.json(response);
    } catch (error) {
        console.error("Error unliking job:", error);
        return NextResponse.json({ error: "Error unliking job" }, { status: 500 });
    }
}