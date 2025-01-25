import JobCard from "@/app/UIComponents/jobcard"
import Navbar from "../UIComponents/navigation/Navbar";
import JobNavBar from "../UIComponents/navigation/jobNavbar";
import { SessionProvider } from "next-auth/react";

const post: CastingPost = {
    id: 1,
    category: "Advertising/Promotion",
    title: "Looking for Male and Female Sub-Models in Their 30s for a Milk Advertisement",
    date: "2024-12-01 19:12",
    producer: "Blanc",
    projectTitle: "Milk",
    role: "Male and Female in Their 30s",
    gender: "Male, Female",
    level: "[Level:1] General Member",
    username: "Blanc Agency",
    isInterested: true, // Ensure this matches the type
  };
  

export default function JobPortal(){
    return (
        <div className="flex flex-col h-screen">
            <SessionProvider>
                    <Navbar/>
                    <JobNavBar/>
            </SessionProvider>
            
            <div className="w-full bg-zinc-200">
                <div className="container mx-auto flex flex-col justify-start w-full">
                    <h1 className="px-4 font-bold text-2xl m-4">Jobs you might like</h1>
                    <JobCard post={post}/>
                    <JobCard post={post}/>
                    <JobCard post={post}/>
                </div>
            </div>
            
        </div>
    )
}