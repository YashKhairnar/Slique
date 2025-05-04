import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req:NextRequest){
    const {userId,userType} = await req.json()
    if(!userId || !userType){
        return NextResponse.json({error : "Invalid Data"},{status : 400})
    }
    try{
        if(userType === "model"){
            await prisma.notification.updateMany({
                where : {
                    modelId : userId 
                },
                data : {
                    read :true
                }
            })
        }else if(userType === "client"){
            await prisma.notification.updateMany({
                where : {
                    clientId : userId 
                },
                data : {
                    read :true
                }
            })
         }
        }catch(err){
            console.log(err)
            return NextResponse.json({error : "Internal Server Error"},{status : 500})
        }
}