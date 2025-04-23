'use client';
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

export default function LikeButton({ modelId }) {
  const [likedStatus, setLiked] = useState(false);
  const { data: session } = useSession();
  const clientId = session?.user?.id;
  
  //get the liked status of the model
  const getLikedStatus = async()=>{
    const res = await fetch(`/api/getModelLikedStatus?clientId=${clientId}&modelId=${modelId}`);
    if (!res.ok) {
      throw new Error("Failed to fetch liked status");
    }
    const data = await res.json();
    const currentLikedStatus = data.likedStatus;
    setLiked(currentLikedStatus);
  }
  //to get the liked status of the model
  useEffect(()=>{
    getLikedStatus();
  },[modelId, clientId]);
  
  //to handle when the like button is clicked
  const handleLikeButtonClick = async (e) => {
    e.stopPropagation();
    setLiked((prevLikedStatus) => !prevLikedStatus);

    const response = await fetch('/api/likeModel', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ clientId, modelId, likedStatus }),
    });

    const data = await response.json();
    const resLikedStatus = data.likedStatus;
    if (response.ok) {
      console.log('Model liked successfully:', data);
      setLiked(resLikedStatus)
    } else {
      console.error('Error liking model:', data);
    }
  };

  return (
    <button
      onClick={handleLikeButtonClick}
      className="flex items-center gap-2 px-4 py-2 text-white border rounded-md"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={`w-5 h-5 ${likedStatus ? "fill-current text-red-500 stroke-none" : "text-white"}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="black"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    </button>
  );
}