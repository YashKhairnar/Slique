import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const res = await req.json();
    const { action, id } = res;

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