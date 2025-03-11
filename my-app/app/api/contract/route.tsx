import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/app/auth";  // Ensure this is correctly implemented

export async function POST(req: NextRequest) {
    const session = await auth()
    const clientId = session?.user?.id

    try {
        const obj = await req.json();  
        const { steps, jobId, applicantId: modelId } = obj; // Destructuring for cleaner code

        // Ensure required fields are present
        if (!jobId || !modelId || !steps || !Array.isArray(steps)) {
            return NextResponse.json({ error: "Missing or invalid data" }, { status: 400 });
        }

        // Create contract entry in Prisma
        const res = await prisma.contract.create({
            data: {
                jobId:jobId,
                modelId : modelId,
                clientId : clientId,
                contractSteps: steps,  // Ensuring proper Prisma relation handling
                
            },
        });

        return NextResponse.json({ message: "Contract created successfully", contract: res });
    } catch (error) {
        console.error("Error creating contract:", error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}


export async function GET(req:NextRequest){
    const session = await auth()
    const clientId = session?.user?.id

    try {
        const contracts  = await prisma.contract.findMany({
        where : {
            clientId : clientId
        },
        include:{
            model:true,
            client:true,
            job:true
        }
    })

    return NextResponse.json({contracts:contracts})
    }catch(error){
        console.error("Error fetching contract:", error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}