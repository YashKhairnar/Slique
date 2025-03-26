import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const contractID = searchParams.get('contractId');
    const stepIndex = searchParams.get('stepIndex');
    console.log(stepIndex, contractID);

    if (!contractID || !stepIndex) {
      return NextResponse.json({ error: 'Missing contractId or stepIndex' }, { status: 400 });
    }

    const formData = await req.formData();
    const content = formData.get('content');

    if (!content) {
      return NextResponse.json({ error: 'Missing content' }, { status: 400 });
    }

    const contract = await prisma.contract.findUnique({
      where: { id:contractID },
    });

    if (!contract) {
      return NextResponse.json({ error: 'Contract not found' }, { status: 404 });
    }

    const updatedContractSteps = contract.contractSteps.map((contractStep, index) => {
      if (index === Number(stepIndex) - 1) {
        return { ...contractStep, content, status: "complete" };
      }
      return contractStep;
    });

    const updatedContract = await prisma.contract.update({
      where: { id: contractID },
      data: { contractSteps: updatedContractSteps },
    });

    return NextResponse.json(updatedContract);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'An error occurred while updating the contract steps' }, { status: 500 });
  }
}