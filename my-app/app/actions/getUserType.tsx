'use server'

import { prisma } from "@/lib/prisma";



type UserTypeResult = {
  type: string | null;
  error?: string;
}


export async function getUserType(userId: string): Promise<UserTypeResult> {
  if (!userId) {
    return { type: null, error: 'User ID is required' };
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { type: true }
    });

    if (!user) {
      return { type: null, error: 'User not found' };
    }

    return { type: user.type };

  } catch (error) {
    console.error('Error fetching user type:', error);
    return { type: null, error: 'Failed to fetch user type' };
  }
}