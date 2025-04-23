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
          <h1 className="text-3xl font-bold">Saved Talent</h1>
        </div>

        <h4 className="px-4 m-4">Look up the models that you have liked</h4>

        <div className="flex flex-col items-center w-full space-y-4 p-4 m-4">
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