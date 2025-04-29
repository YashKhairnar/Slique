'use server'
import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@/lib/prisma";
import { pusherServer } from "@/lib/pusher";

// Event to send a message
export async function POST(req:NextRequest){
    const body = await req.json()
    const { conversationId, senderId, receiverId, content } = body;
    try {
        const msg = await prisma.message.create({
          data: {
            conversationId: conversationId,
            senderId: senderId,
            receiverId: receiverId,
            content: content,
            read: false,
          },
        });

        //trigger the message event
        pusherServer.trigger(conversationId,"message",msg)
        return NextResponse.json({message: msg },{status:200}); // Send the message to the specific room

      } catch (error) {
        console.error("Error sending message:", error);
        return NextResponse.json({error: "Failed to send message"}, {status: 500});
      }
};