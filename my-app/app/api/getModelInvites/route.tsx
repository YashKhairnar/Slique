import { NextRequest,NextResponse} from "next/server"
import { prisma } from "@/lib/prisma";

export async function GET(req:NextRequest){
    const params = req.nextUrl.searchParams
    const modelId = params.get('modelId')

    try{
        const invites = await prisma.invitation.findMany({
            where:{
                modelId : modelId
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