// https://nextjs.org/docs/pages/building-your-application/routing/api-routes

import { PrismaClient } from "@prisma/client";
import type { NextApiRequest, NextApiResponse } from "next";

const prisma = new PrismaClient()

export default async function handler(req: NextApiRequest, res: NextApiResponse<ResponseData>){
    res.status(200).json({message:"Hello from the signup API"})
}