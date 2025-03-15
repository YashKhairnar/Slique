import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function GET(req:NextRequest){
    const params = req.nextUrl.searchParams;
    const modelId = params.get('id')
    
    try {
        const contracts  = await prisma.contract.findMany({
        where : {
            modelId : modelId
        },
        include:{
            model:true,
            client:true,
            job:true
        }
    })

    return NextResponse.json({contracts:contracts})
    }catch(error){
        console.error("Error fetching contracts:", error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}