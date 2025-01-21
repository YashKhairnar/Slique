import JobCard from "@/app/UIComponents/jobcard";
import Navbar from "@/app/UIComponents/navigation/Navbar";
import { SessionProvider } from "next-auth/react";
import { CiBookmark } from "react-icons/ci";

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
  
export default function LikedModels(){
    return (
        <div className="h-screen bg-zinc-200">
        <SessionProvider>
            <Navbar/>
        </SessionProvider>
        <div className="container mx-auto">
                <div className="flex items-center px-4 m-4 space-x-2">
                    <CiBookmark size={36}/>
                    <h1 className=" text-3xl font-bold">Saved Jobs</h1>
                </div>
                
                <h4 className="px-4 m-4">Look up jobs that you've saved</h4>
                 <div className="flex flex-col justify-start w-100">
                    <JobCard post={post}/>
                    <JobCard post={post}/>
                </div>
        </div>
        </div>
    )
}