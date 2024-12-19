'use client'
import Navbar from "@/app/UIComponents/Navbar"
import InviteModal from "@/app/UIComponents/invitecard"
import JobCard from "@/app/UIComponents/jobcard"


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
  

export default function Signup() {
    return (
      <div className="flex flex-col h-screen">
        <Navbar />
        <JobCard post={post} />
      </div>
    );
  }
  