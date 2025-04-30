import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
    const body = await req.json()
    const { messageIds, conversationId}  = body
    try{
        //mark the messages are read in db
        await prisma.message.updateMany({
            where:{
                conversationId : conversationId,
                message_id : {
                    in : messageIds // array of message ids
                },
            },
            data : {
                read :true
            }
        })
        //return response
        return NextResponse.json({message: "Successfull" },{status:200}); // Send the message to the specific room
    }catch(error){
        console.error("Error marking messages as read:", error);
        return NextResponse.json({error: "Failed to mark messages as read"}, {status: 500});
    }  
}