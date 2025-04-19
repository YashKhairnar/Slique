'use client'
import SavedModelCard from "@/app/UIComponents/savedModelCard";
import { useEffect, useState } from "react";

export default function LikedModels() {

  const [ likedModels , setLikedModels] = useState([])

  // Fetch the liked jobs by the model
  useEffect(() => {
    const fetchLikedModels = async () => {
        try {
            const response = await fetch("/api/getLikedModels");
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const likedModels = await response.json();
            
            setLikedModels(likedModels);
            // console.log(likedModels)
        } catch (error) {
            console.error("Error fetching liked jobs:", error);
        }
    };

    fetchLikedModels();
}, []);

  return (
    <div className="h-screen bg-white">
      <div className="container mx-auto w-full">
        <div className="flex items-center px-4 m-4 space-x-2">
          <svg
            className="w-10 h-10 text-black"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
          <h1 className="text-3xl font-bold">Saved Talent</h1>
        </div>

        <h4 className="px-4 m-4">Look up the models that you have liked</h4>

        <div className="flex flex-col items-center w-full space-y-4">
          {/* Render the SavedModelCard component */}
          {likedModels.map((like, index) => (
            <SavedModelCard
              key={index}
              photo={like.model.mediaInfo.mainImage}
              modelInfo={like.model.modelInfo}
              basicInfo={like.model.basicInfo}
              modelId = {like.model.userId}
            />
          ))}
        </div>
      </div>
    </div>
  );
}