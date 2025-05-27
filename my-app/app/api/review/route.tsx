import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req:NextRequest){
    const obj = await req.json();
    try {
        if (obj.type === "modelReview"){
          const res = await prisma.modelReview.create({
            data : {
                modelId : obj.modelId,
                clientId : obj.clientId,
                contractId : obj.contractId,
                comment : obj.comment,
                rating : obj.rating
            }
            })
           if (!res) {     
            return NextResponse.json({ error: "Failed to submit model review" }, { status: 500 });
           }
            return NextResponse.json({ message: "model review submitted"}, { status: 200 });
        }
        else{
            const res = await prisma.clientReview.create({
                data : {
                    modelId : obj.modelId,
                    clientId : obj.clientId,
                    contractId : obj.contractId,
                    comment : obj.comment,
                    rating : obj.rating
                }
            })
            if (!res) {
                return NextResponse.json({ error: "Failed to submit client review" }, { status: 500 });
            }
            return NextResponse.json({ message: "client review submitted" }, { status: 200 });
        }
    }
    catch (error) {
        console.error("Error submitting review:", error);
        return NextResponse.json({ error: "Failed to submit review" }, { status: 500 });
    }
}


//get all reviews for a model or client
export async function GET(req: NextRequest){
    
}