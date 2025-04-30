import { NextRequest,NextResponse } from "next/server";
import {prisma} from "@/lib/prisma"
import { auth } from "@/app/auth";

export async function GET(req:NextRequest){
    const {searchParams} = new URL(req.url)
    const userId = searchParams.get("userId")
    const session = await auth()
    const userAId = session?.user?.id

    const userType = await prisma.user.findUnique({
      where : { id : userAId},
      select : {type : true}
    })

    const conversations = await prisma.conversation.findMany({
        where: { OR: [ {userAId: userId}, {userBId : userId} ] },
        include: { userA:true, userB:true, messages:{orderBy:{createdAt:"desc"},take:1}}
    })

    return NextResponse.json({conversations: conversations, userType: userType})
}


//create a new conversation
// if it doesn't exist, otherwise return the existing one
export async function POST(req: NextRequest) {
    const { userAId, userBId } = await req.json();
    if (!userAId || !userBId) return NextResponse.json({ error: "Missing IDs" }, { status: 400 });

    const conversationExists = await prisma.conversation.findUnique({
      where: { userAId_userBId: { userAId, userBId } },
    });
    if (conversationExists) {
      return NextResponse.json(conversationExists, { status: 200 });
    }
    // Create a new conversation if it doesn't exist
    const conversation = await prisma.conversation.upsert({
      where: { userAId_userBId: { userAId, userBId } },
      create: { userAId, userBId },
      update: {},
      include: { userA: true, userB: true },
    });
    return NextResponse.json(conversation, { status: 200 });
  }
