import { NextRequest, NextResponse } from 'next/server';
import { prisma } from "@/lib/prisma";
import { pusherServer } from '@/lib/pusher';


export async function POST(req: NextRequest) {
  const { clientId, modelId, likedStatus } = await req.json();

  if (!clientId || !modelId) {
    return NextResponse.json({ error: 'Client ID and Model ID are required' }, { status: 400 });
  }

  try {
    // Create a new like entry
    if(!likedStatus){
      const like = await prisma.like.create({
        data: {
          clientId,
          modelId,
        },
      });

      //create a notification for the model
      const modelNot = await prisma.notification.create(
        {
          data : {
            clientId : clientId,
            modelId : modelId,
            time : new Date(),
            read : false,
            type : "like",
          } 
        }
      )

      // Notify the model about the new like
      pusherServer.trigger('notifications','like',{

      })

      return NextResponse.json({ likedStatus: true }, {status:200});
    }
    else{
      const dislike = await prisma.like.delete({
        where : {
          clientId_modelId :{
           clientId : clientId,
           modelId : modelId,
          }
        },
      });
      return NextResponse.json({ likedStatus: false }, {status:200});
    }

  } catch (error) {
    return NextResponse.json({ error: 'An error occurred while liking/disliking the model' }, { status: 500 });
  }
}