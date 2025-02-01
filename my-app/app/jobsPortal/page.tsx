import JobCard from "@/app/UIComponents/jobcard";
import Navbar from "../UIComponents/navigation/Navbar";
import JobNavBar from "../UIComponents/navigation/jobNavbar";
import { SessionProvider } from "next-auth/react";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function getJobs() {
    try {
        return await prisma.job.findMany();
    } catch (error) {
        console.error("Error fetching Jobs:", error);
        return [];
    }
}

export default async function JobPortal() {
    const jobs = await getJobs();

    return (
        <div className="flex flex-col h-screen bg-zinc-200">
            <SessionProvider>
                <Navbar />
                <JobNavBar />
                <div className="w-full">
                    <div className="container mx-auto flex flex-col justify-start w-full">
                        <h1 className="font-bold text-3xl m-4">Jobs you might like</h1>
                        {jobs.map((job) => (
                            <JobCard key={job.id} post={job} />
                        ))}
                    </div>
                </div>
            </SessionProvider>
        </div>
    );
}