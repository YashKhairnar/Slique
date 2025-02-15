'use server'
import { auth } from "@/app/auth"
import { PrismaClient } from "@prisma/client"
import { NextRequest, NextResponse } from "next/server"

// Use a global variable to prevent re-creating PrismaClient on every request
const prisma = new PrismaClient()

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

        const res = await prisma.invitation.createMany({
            data: invitations,
            skipDuplicates: true
        })

        return NextResponse.json({ success: true, count: res.count }, { status: 201 })

    } catch (error) {
        console.error("Error creating invitations:", error)


        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
