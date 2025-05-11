import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { pusherServer } from "@/lib/pusher";

export async function POST(req: NextRequest) {
    const res = await req.json();
    const{ action, id, modelId, clientId } = res;

    // Basic validation
    if (!action || !id) {
        return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    try {
        const response = await prisma.invitation.update({
            where: {
                id: id,
            },
            data: {
                status: action,
            },
        });


        if (response) {
            return NextResponse.json({ message: "Invitation updated successfully" });
        }

        // Create notifications for each invitation
        const notifications = {
            clientId: clientId,
            modelId: modelId,
            time: new Date(),
            read: false,
            type: action,
        };

        await prisma.notification.create({
            data: notifications,
            skipDuplicates: true,
        });

        // Trigger Pusher event for client
        pusherServer.trigger(`notifications-${clientId}`,`invite${action}`,{
            type : 'invitation',
        })

    } catch (error) {
        console.error("Error updating invitation status:", error);
        return NextResponse.json({ message: "Could not update invitation status" }, { status: 500 });
    }
}


export async function GET(req:NextRequest){
    const params = req.nextUrl.searchParams
    const clientId = params.get('id')

    try{
        const invites = await prisma.invitation.findMany({
            where:{
                clientId : clientId,
                status : "Accepted"
            },
            include:{
                model:true,
                job:true
            }
        })

        if (invites) {
            return NextResponse.json({ invites: invites });
        }
    
    }catch (error) {
        console.error("Error fetching results:", error);
        return NextResponse.json({ message: "Could not get accepted invitations" }, { status: 500 });
    }
} 