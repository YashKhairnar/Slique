'use client'
import JobCard from "@/app/UIComponents/jobcard";
import Navbar from "@/app/UIComponents/navigation/Navbar";
import { useEffect, useState } from "react";
import { CiBookmark } from "react-icons/ci";

export default function LikedModels() {
    const [jobs, setJobs] = useState([]);

    // Fetch the liked jobs by the model
    useEffect(() => {
        const fetchLikedJobs = async () => {
            try {
<<<<<<< HEAD
                const response = await fetch("/api/getJobs");
=======
                const response = await fetch("/api/getLikedJobs");
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const jobs = await response.json();
                
                setJobs(jobs);
            } catch (error) {
                console.error("Error fetching liked jobs:", error);
            }
        };

        fetchLikedJobs();
    }, []);

    return (
<<<<<<< HEAD
        <div className="h-screen bg-zinc-200">
=======
        <div className="h-screen">
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
            <Navbar />
            <div className="container mx-auto">
                <div className="flex items-center px-4 m-4 space-x-2">
                    <CiBookmark size={36} />
                    <h1 className="text-3xl font-bold">Saved Jobs</h1>
                </div>
                
                <h4 className="px-4 m-4">Look up jobs that you've saved</h4>
<<<<<<< HEAD
=======
                
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
                <div className="flex flex-col justify-start w-100">
                    {jobs.map((job, id) => (
                             <JobCard key={id} post={job}/>
                    ))}
                </div>
            </div>
        </div>
    );
}