import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import { compare } from "bcrypt";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // Check if the email exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (!existingUser) {
      return NextResponse.json(
        { message: "Email does not exist" },
        { status: 401 }
      );
    }

    // Verify the password
    const isValid = await compare(password, existingUser.password);
    if (!isValid) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Respond with success if authentication is successful
    return NextResponse.json(
      { message: "Authentication successful", user: existingUser },
      { status: 200 }
    );

  } catch (error) {
    console.error("Error occurred during authentication:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
