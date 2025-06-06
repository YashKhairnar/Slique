import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/app/auth";  // Ensure this is correctly implemented
import { pusherServer } from "@/lib/pusher";

// This route handles both creating contract
export async function POST(req: NextRequest) {
    const session = await auth();
    const clientId = session?.user?.id;

    try {
        const obj = await req.json();  
        console.log("Received data:", obj);

        const applicantId = obj.modalData.obj.userId;
        const jobId = obj.jobId;
        const steps = obj.tempContractSteps

        // Ensure required fields are present
        if (!jobId || !applicantId || !steps || !Array.isArray(steps)) {
            return NextResponse.json({ error: "Missing or invalid data" }, { status: 400 });
        }
        
            // Create new contract
        const res = await prisma.contract.create({
                data: {
                    jobId: jobId,
                    modelId: applicantId,
                    clientId: clientId,
                    contractSteps: steps,
                }
            });
        
        //create a notification for the model
        const notification = await prisma.notification.create({
            data : {
                clientId: clientId,
                modelId: applicantId,
                time: new Date(),
                read: false,
                type: "contract start model",
            }
        })
        //trigger the pusher event
        pusherServer.trigger(`notifications-${applicantId}`, 'contractStartModel', {
            type: 'contract start model'
        })
        return NextResponse.json({ message: "Contract created/updated successfully", contract: res });
        
    } catch (error) {
        console.error("Error creating/updating contract:", error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}

//to update an existing contract
export async function PUT(req:NextRequest){
    try {
        const obj = await req.json();  
        console.log("Received updated data:", obj);

        if(obj.status==='update'){
            const contractId = obj.contractId;
            const steps = obj.steps;
            // Update existing contract
            const res = await prisma.contract.update({
                where: { id: contractId },
                data: {
                    contractSteps: steps,
                }
            });

            return NextResponse.json({ message: "Contract updated successfully", contract: res });
        }
        else if(obj.status === 'complete'){
            const contractId = obj.contractId
            //mark contract as completed
            const res = await prisma.contract.update({
                where : { id : contractId},
                data : {
                    status : true
                }
            })
            //create a notification for the model
            const notification = await prisma.notification.create({
                data : { 
                    clientId: res.clientId,
                    modelId: res.modelId,
                    time: new Date(),
                    read: false,
                    type: "contract complete model",
                }
            })
            //trigger the pusher event 
            pusherServer.trigger(`notifications-${res.modelId}`, 'contractCompleteModel', {
                type: 'contract complete model'
            })
            return NextResponse.json({ message: "Contract marked as completed", contract: res });
        }
        
    } catch (error) {
        console.error("Error updating contract:", error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}

//get all contracts for a client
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