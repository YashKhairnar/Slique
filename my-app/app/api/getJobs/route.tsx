// app/api/getJobs/route.ts
import { PrismaClient } from '@prisma/client';
import { auth } from '@/app/auth';

export async function GET(request: Request) {
    const prisma = new PrismaClient()
  try {
    const session = await auth();
    const clientId = session?.user?.id;

    if (!clientId) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
    }

    const jobs = await prisma.job.findMany({
      where: { clientId },
    });

    return new Response(JSON.stringify(jobs), { status: 200 });
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch jobs' }), { status: 500 });
  }
}