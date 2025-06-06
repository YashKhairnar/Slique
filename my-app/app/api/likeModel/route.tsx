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
      // Check if a notification already exists for this client and model
      // If it does, update the time and read status
      // If it doesn't, create a new notification
      const findNotification = await prisma.notification.findFirst({
        where : {
          clientId : clientId,
          modelId : modelId,
          type : "like",
        }
      })
      if(findNotification){
        await prisma.notification.update({
          where : {
            id : findNotification.id,
          },
          data : {
            time : new Date(),
            read : false,
          }
        })
        // Notify the model about the new like
        pusherServer.trigger(`notifications-${modelId}`,'likedModel',{
          type : 'like'
        })
      }
      else{
        // Create a new notification
        await prisma.notification.create({
          data : {
            clientId : clientId,
            modelId : modelId,
            time : new Date(),
            read : false,
            type : "like",
          }
        })
      }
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