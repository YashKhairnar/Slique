import { NextRequest, NextResponse } from 'next/server';
import { prisma } from "@/lib/prisma";
import { auth } from '@/app/auth'; // Adjust the import path as needed
import { pusherServer } from '@/lib/pusher'; // Adjust the import path as needed

export async function POST(req: NextRequest) {
    const session = await auth();
    const userId = session?.user?.id;
    const {jobId, clientId} = await req.json() // Assuming job jobId is passed as a query parameter
    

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
        //create a notificaiton for the client
        const notification = await prisma.notification.create({
            data : {
                clientId: clientId, // Assuming job has a clientId field
                modelId: userId,
                time: new Date(),
                read: false,
                type: "job like"
            }
        })
        // Trigger a Pusher event if needed
        pusherServer.trigger(`notifications-${clientId}`, 'likedJob',{
            type : 'job like'
        })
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