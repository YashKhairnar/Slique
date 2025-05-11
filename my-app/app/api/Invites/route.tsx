'use server'
import { auth } from "@/app/auth"
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server"
import { pusherServer } from "@/lib/pusher";

export async function POST(req: NextRequest) {
    try {
        // Authenticate User
        const session = await auth()
        const clientId = session?.user?.id

        if (!clientId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        // Parse request body
        const { selectedJobs, modelId } = await req.json()

        if (!modelId || !Array.isArray(selectedJobs) || selectedJobs.length === 0) {
            return NextResponse.json({ error: "Invalid Data" }, { status: 400 })
        }

        // Insert Multiple Invitations
        const invitations = selectedJobs.map(jobId => ({
            modelId,
            jobId,
            clientId,
        }))

        //chech if the invitations already exist
        const existingInvitations = await prisma.invitation.findMany({
            where: {
                modelId: modelId,
                jobId: {
                    in: selectedJobs
                },
                clientId: clientId
            }
        })
        if (existingInvitations.length > 0) {
            return NextResponse.json({ error: "Invitations already exist" }, { status: 409 })
        }
        const res = await prisma.invitation.createMany({
            data: invitations,
            skipDuplicates: true
        })


        // Create notifications for each invitation
        const notifications = invitations.map(invitation => ({
            clientId: invitation.clientId,
            modelId: invitation.modelId,
            time: new Date(),
            read: false,
            type: "invitation",
        }))
        await prisma.notification.createMany({
            data: notifications,
            skipDuplicates: true
        })
        
        console.log("Notifications created:", notifications)
        // Notify the model about the new invitations

        
        //trigger the pusher event
        pusherServer.trigger(`notifications-${modelId}`, 'invitedModel', {
            type: 'invitation'
        })

        return NextResponse.json({ success: true, count: res.count }, { status: 201 })

    } catch (error) {
        console.error("Error creating invitations:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}



// to fetch invites
export async function GET(req:NextRequest){
    const params = req.nextUrl.searchParams
    const clientId = params.get('clientId')

    try{
        const invites = await prisma.invitation.findMany({
            where:{
                clientId :clientId
            },
            include:{
                client:true,
                model:true,
                job:true
            }
        })

        if(invites){
            return NextResponse.json({invites:invites},{status:200})
        }
    }catch(error){
        return NextResponse.json({message:"Could not fetch invites"}, {status:404})
    }
}