import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { auth } from "@/app/auth";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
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
          connect: { id: userId }
        }
      }
    });

    return NextResponse.json({ message: "Application submitted successfully", response });
  } catch (error) {
    console.error("Error submitting application:", error);
    return NextResponse.json({ message: "Couldn't submit application" }, { status: 400 });
  }
}