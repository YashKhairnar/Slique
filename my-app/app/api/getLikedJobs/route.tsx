import { PrismaClient } from '@prisma/client';
import { auth } from '@/app/auth';
<<<<<<< HEAD
import { select } from '@nextui-org/theme';
=======
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const session = await auth();
    const modelId = session?.user?.id;
   

    if (!modelId) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
    }

    const jobIdsResult = await prisma.likeJob.findMany({
      where: { modelId: modelId },
      select: {
        jobId : true
      }
    });

     // Extract job IDs from the result
     const jobIds = jobIdsResult.map(job => job.jobId);

     // Fetch job details using the job IDs
     const jobs = await prisma.job.findMany({
       where: {
         id: {
           in: jobIds
         }
       }
     });

    return new Response(JSON.stringify(jobs), { status: 200 });

  } catch (error) {
    console.error('Error fetching jobs:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch jobs' }), { status: 500 });
  }
}