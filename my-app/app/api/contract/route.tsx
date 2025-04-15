import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/app/auth";  // Ensure this is correctly implemented

export async function POST(req: NextRequest) {
    const session = await auth();
    const clientId = session?.user?.id;
    try {
        const obj = await req.json();  
        const { steps, jobId, applicantId: modelId } = obj; // Destructuring for cleaner code

        // Ensure required fields are present
        if (!jobId || !modelId || !steps || !Array.isArray(steps)) {
            return NextResponse.json({ error: "Missing or invalid data" }, { status: 400 });
        }

        // Check if contract exists
        const existingContract = await prisma.contract.findFirst({
            where: {
                jobId: jobId,
                modelId: modelId,
                clientId: clientId,
            }
        });

        let res;
        if (existingContract) {
            // Update existing contract
            res = await prisma.contract.update({
                where: {
                    id: existingContract.id
                },
                data: {
                    contractSteps: steps
                }
            });
        } else {
            // Create new contract
            res = await prisma.contract.create({
                data: {
                    jobId: jobId,
                    modelId: modelId,
                    clientId: clientId,
                    contractSteps: steps,
                }
            });
        }

        return NextResponse.json({ message: "Contract created/updated successfully", contract: res });
        
    } catch (error) {
        console.error("Error creating/updating contract:", error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}

export async function GET(req: NextRequest) {
    const session = await auth();
    const clientId = session?.user?.id;

    try {
        const contracts = await prisma.contract.findMany({
            where: { OR : [{modelId: clientId}, { clientId : clientId}] },
            include: {
                model: true,
                client: true,
                job: true,
            }
        });

        return NextResponse.json({ contracts: contracts });
    } catch (error) {
        console.error("Error fetching contract:", error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}