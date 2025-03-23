"use server"
import { NextRequest,NextResponse } from "next/server";
import {prisma} from "@/lib/prisma"



export async function GET(req: NextRequest, {params}:{params:Promise<{conversationId:string}>}) {

    const coversationId = (await params).conversationId
    console.log(coversationId)
    try{
      const messagesObjArr = await prisma.conversation.findMany({
        where :{ id: coversationId },
        include:{ messages:true},
        orderBy :{
          createdAt : 'asc'
        }
      })
      if (!messagesObjArr) {
        throw new Error("Messages not found")
      }

      const messagesArr = messagesObjArr[0].messages  //as we get only 1 msg obj having all messages

      // console.log(messagesArr)
      return NextResponse.json({"array of messages":messagesArr})

    }catch(error){
      console.error('Error fetching messages:', error);
      return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
    }
  }
