import JobCard from "@/app/UIComponents/jobcard";
import Navbar from "@/app/UIComponents/navigation/Navbar";
import SavedModelCard from "@/app/UIComponents/savedModelCard";
import { SessionProvider } from "next-auth/react";

export default function LikedModels() {
  return (
    <div className="h-screen bg-zinc-200">
      {/* SessionProvider to handle authentication session */}
      <SessionProvider>
        <Navbar />
      </SessionProvider>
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
        
        <div className="flex flex-col items-center w-full">
          {/* Render the SavedModelCard component */}
          <SavedModelCard />
        </div>
      </div>
    </div>
  );
}