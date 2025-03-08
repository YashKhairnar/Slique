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
                <div className="w-full">
                    <div className="container mx-auto flex flex-col justify-start w-full">
                        <h1 className="font-bold text-3xl m-4">Jobs you might like</h1>
                        {jobs.map((job) => (
                            <JobCard key={job.id} post={job} userType={userType} />
                        ))}
                    </div>
                </div>
            
        </div>
    );
}