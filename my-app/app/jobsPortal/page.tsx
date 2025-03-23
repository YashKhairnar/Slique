<<<<<<< HEAD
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
=======
'use client'
import JobCard from "@/app/UIComponents/jobcard";
import Navbar from "../UIComponents/navigation/Navbar";
import JobNavBar from "../UIComponents/navigation/jobNavbar";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { getUserType } from "../actions/getUserType";


export default function JobPortal() {
    const [userType, setType] = useState('')
    const {data:session} = useSession()
    const userId = session?.user?.id
    const [jobs,setJobs] = useState([])

    // Fetch user type when component mounts
    useEffect(() => {

            async function getJobs(){
                if(userId){
                    try{
                        const res = await fetch('/api/getAllJobs');
                        const body = await res.json();
                        // console.log(body.jobs)
                        setJobs(body.jobs)
                    }
                    catch(error){
                        console.error('Error fetching user type:', error);
                    }
                }
            }

            async function fetchUserType() {
              if (session?.user?.id) {
                try {
                  const result = await getUserType(session.user.id);
                  const type = result.type?.toLowerCase()||"";
                  setType(type);
                } catch (error) {
                  console.error('Error fetching user type:', error);
                }
              }
            }
            
          fetchUserType();
          getJobs();

    }, [session?.user?.id]);

    return (
        <div className="flex flex-col h-screen">
            
                <Navbar />
                <JobNavBar userType={userType}/>
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
                <div className="w-full">
                    <div className="container mx-auto flex flex-col justify-start w-full">
                        <h1 className="font-bold text-3xl m-4">Jobs you might like</h1>
                        {jobs.map((job) => (
<<<<<<< HEAD
                            <JobCard key={job.id} post={job} />
                        ))}
                    </div>
                </div>
            </SessionProvider>
=======
                            <JobCard key={job.id} post={job} userType={userType} />
                        ))}
                    </div>
                </div>
            
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
        </div>
    );
}