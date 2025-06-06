import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/app/auth";
import { pusherServer } from "@/lib/pusher";


export async function POST(req: NextRequest) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return NextResponse.json({ message: "User not authenticated" }, { status: 401 });
  }

  const body = await req.json(); // Parse the JSON body

  try {
    const response = await prisma.job.update({
      where: { id: body.jobId },
      data: {
        applicants: {
          connect: { userId: userId },
        },
    }});
    // Create a notification for the client
    const notification = await prisma.notification.create({
      data: {
        clientId: body.clientId, // Assuming job has a clientId field
        modelId: userId,
        time: new Date(),
        read: false,
        type: "appliedToJob",
      },
    });
    // Trigger a Pusher event if needed
    pusherServer.trigger(`notifications-${body.clientId}`, 'appliedToJob', {
      type: 'appliedToJob',
    });
    return NextResponse.json({ message: "Application submitted successfully", response });
  } catch (error) {
    console.error("Error submitting application:", error);
    return NextResponse.json({ message: "Couldn't submit application" }, { status: 400 });
  }
}