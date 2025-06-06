import {prisma} from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
    const body = await req.json()
    const userId = body.userId
    const userType = body.userType
    let notis ;

    console.log(userType)
    if(userType=='model'){
        notis = await prisma.notification.findMany({
            where:{
                modelId : userId,
                read : false
            },
            orderBy : {
                time : 'desc'
            },
            take : 2,
            include : {
                client : true
            }
        })
    }
    else{
         notis = await prisma.notification.findMany({
            where:{
                clientId : userId,
                read : false
            },
            orderBy : {
                time : 'desc'
            },
            take : 3,
            include:{
                model :true
            }
        })
    }



    return NextResponse.json(notis)
}