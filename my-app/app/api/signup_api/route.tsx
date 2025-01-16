import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import { z } from "zod";
import { hash } from "bcrypt";

const prisma = new PrismaClient();

// Schema validation for user input
const userSchema = z
  .object({
    email: z.string().email(),
    password: z.string().min(6),
  })
  .strict();

export async function POST(req: Request) {
  console.log("API route hit");

  try {
    // 1. Parse the request body
    const body = await req.json();
    console.log("Received body:", body);

    // 2. Validate the input against the schema
    const { email, password } = userSchema.parse(body);
    console.log("Validation passed");

    // 3. Check if the user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });
    console.log("Existing user check completed");

    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      );
    }

    // 4. Hash the password and create a new user
    const hashedPassword = await hash(password, 10);
    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });

    // Exclude the password from the response
    const { password: _, ...userWithoutPassword } = newUser;

    return NextResponse.json(
      {
        message: "User created successfully",
        user: userWithoutPassword,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error occurred:", error);

    // Error response
    return NextResponse.json(
      { message: "Internal server error" },
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
