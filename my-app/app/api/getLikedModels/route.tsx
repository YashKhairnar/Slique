
import { auth } from '@/app/auth';
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth();
    const clientId = session?.user?.id;
   
    if (!clientId) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
    }

    const likedModels = await prisma.like.findMany({
        where: { clientId: clientId },
        include: { model: true },
      });

    return new Response(JSON.stringify(likedModels), { status: 200 });

  } catch (error) {
    console.error('Error fetching liked models:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch liked models' }), { status: 500 });
  }
}