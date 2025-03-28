import {GoogleGenAI} from "@google/genai"
import { NextRequest, NextResponse } from "next/server";

const ai = new GoogleGenAI({apiKey: process.env.NEXT_PUBLIC_HUGGINGFACE_API_KEY})

export async function POST(req:NextRequest){
    const body = await req.json()
    const prompt = await body.prompt
    const context = await body.context

    const response = await ai.models.generateContent({
        model : 'gemini-2.0-flash',
        contents : `${prompt} : ${context}`
    })
    console.log(response.text)

    return NextResponse.json({'generatedText': response.text})
}
