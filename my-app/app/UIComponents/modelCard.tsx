'use client';
import Link from 'next/link';
import { useState } from 'react';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default function ModelCard({ photo, location, modelId }) {
  const [isLiked, setIsLiked] = useState(false);

  const handleLikeButtonClick = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  return (
    <Link href={`/models/${modelId}`}>
      <div
        className="rounded-lg bg-white border shadow-sm  hover:shadow-lg transition-shadow duration-300 cursor-pointer"
        data-v0-t="card"
      >
        <div className="relative">
          <img
            src={photo}
            alt="Model"
            className="aspect-[3/4] h-auto w-full object-cover"
            height="400"
            width="300"
          />
          <div className="absolute top-2 right-2 flex gap-2">
            {/* Prevent the heart button click from triggering navigation */}
            <button
              className="p-1 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
              onClick={handleLikeButtonClick}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="red"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`lucide lucide-heart w-4 h-4 ${isLiked ? 'text-red-500' : 'text-gray-400'}`}
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
              </svg>
            </button>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 p-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-map-pin h-4 w-4"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span className="text-sm text-gray-600 flex items-center">
            {location}
          </span>
        </div>
      </div>
    </Link>
  );
}