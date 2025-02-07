import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { auth } from '@/app/auth'; // Adjust the import path as needed

const prisma = new PrismaClient();

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
    const session = await auth();
    const userId = session?.user?.id;
    const { id } = params; // Assuming job ID is passed as a query parameter

    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const response = await prisma.model.update({
            where: { userId: userId },
            data: {
                jobsLiked: {
                    connect: { id: parseInt(id) }
                }
            }
        });
        return NextResponse.json(response);
    } catch (error) {
        console.error("Error liking job:", error);
        return NextResponse.json({ error: "Error liking job" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
    const session = await auth();
    const userId = session?.user?.id;
    const { id } = params; // Assuming job ID is passed as a query parameter

    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const response = await prisma.model.update({
            where: { userId: userId },
            data: {
                jobsLiked: {
                    disconnect: { id: parseInt(id) }
                }
            }
        });
        return NextResponse.json(response);
    } catch (error) {
        console.error("Error unliking job:", error);
        return NextResponse.json({ error: "Error unliking job" }, { status: 500 });
    }
}