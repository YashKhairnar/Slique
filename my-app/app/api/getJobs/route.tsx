import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const clientId = url.searchParams.get('clientId');

    if (!clientId) {
      return new Response(JSON.stringify({ error: 'Client ID is required' }), { status: 400 });
    }

    const jobs = await prisma.job.findMany({
      where: { clientId: clientId },
      include : {applicants:true}
    });

    return new Response(JSON.stringify(jobs), { status: 200 });
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch jobs' }), { status: 500 });
  }
}