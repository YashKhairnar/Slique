import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: NextRequest) {
    try {
        const { text } = await req.json();
        const API_URL = "https://api-inference.huggingface.co/models/tiiuae/falcon-7b-instruct";
        const API_KEY = process.env.HUGGINGFACE_API_KEY;

        if (!API_KEY) {
            console.error("Hugging Face API key is missing.");
            return NextResponse.json({ error: "API key not found" }, { status: 500 });
        }

        const response = await axios.post(
            API_URL,
            { inputs: text },
            { headers: { Authorization: `Bearer ${API_KEY}` } }
        );

        if (!response.data || !response.data[0]?.generated_text) {
            console.error("Invalid response from Hugging Face API:", response.data);
            return NextResponse.json({ error: "Invalid AI response" }, { status: 500 });
        }

        return NextResponse.json({ generated_text: response.data[0].generated_text });
    } catch (error: any) {
        console.error("Error calling Hugging Face API:", error?.response?.data || error.message);
        return NextResponse.json({ error: "AI request failed" }, { status: 500 });
    }
}
