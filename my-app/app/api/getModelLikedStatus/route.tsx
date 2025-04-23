
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
    const params = req.nextUrl.searchParams
    const modelId = params.get('modelId');
    const clientId = params.get('clientId');
    
    if (!modelId || !clientId) {
        return NextResponse.json({ error: 'Model ID and Client ID are required' }, { status: 400 });
    }
    try {  
        const likedStatus = await prisma.like.findUnique({
            where : {
                clientId_modelId : {
                    clientId : clientId,
                    modelId : modelId,
                }
            }
        })
        if(likedStatus){
            return NextResponse.json({ likedStatus : true}, {status:200})
        }
        else{
            return NextResponse.json({ likedStatus: false}, {status:200})
        }
    }
    catch (error) { 
        return NextResponse.json({ error: 'An error occurred while fetching liked status' }, { status: 500 });
    }
}