// app/api/auth/verifyEmail/route.js

import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req) {
  try {
    // Extract token from URL
    const url = new URL(req.url);
    const token = url.searchParams.get('token');

    // Find user with matching token that hasn't expired
    const user = await prisma.user.findFirst({
      where: {
        verifyToken: token,
        verifyTokenExpire: {
          gte: new Date(), // Check if token hasn't expired
        },
      },
    });

    if (!user) {
      // If token is invalid or expired
      return NextResponse.json(
        { message: 'Invalid or expired token' },
        { status: 400 }
      );
    }

    // Update user record to mark email as verified
    await prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerified: new Date(Date.now()), // Current timestamp
        isVerified: true,
        verifyToken: null, // Clear the verification token
        verifyTokenExpire: null, // Clear the expiration
      },
    });

    // Redirect to success page or show success message
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}/auth/verification_success`
    );

  } catch (error) {
    console.error('Verification error:', error);
    return NextResponse.json(
      { message: 'Verification failed' },
      { status: 500 }
    );
  }
}