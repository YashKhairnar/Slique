import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function GET(req:NextRequest){
    const contractId = req.nextUrl.searchParams.get("id");
    console.log(contractId)
    try {
        const contract  = await prisma.contract.findUnique({
        where : {
            id : contractId
        },
        include:{
            model:true,
            client:true,
            job:true
        }
    })

    return NextResponse.json({contract:contract})
    }catch(error){
        console.error("Error fetching contract:", error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}