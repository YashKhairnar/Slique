'use client';

import { FiDownload } from "react-icons/fi";
import { useState } from 'react';
import Image from "next/image";
import BasicInfo from "./modelregister/BasicInfo";
import { DivideCircle } from "lucide-react";

export default function ImageGallery({
  modelDetails,
  detailedImages = [],
  mainImage = []
}) {
  const [imageError, setImageError] = useState<{ [key: string]: boolean }>({});
  const SelectedMainImage = mainImage[0];

  const fallbackImg = "https://img.icons8.com/ios/50/image--v1.png";

  return (
    <div className="w-full p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex flex-col">
          <h1 className="font-bold text-3xl md:text-4xl uppercase">{modelDetails.basicInfo.firstname} {modelDetails.basicInfo.lastname}</h1>
          <div className="flex items-center space-x-2 mt-2 text-xl">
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
            <p>{modelDetails.basicInfo.location.country} {modelDetails.basicInfo.location.city}</p>
          </div> 
        </div>
        <button className="flex items-center px-3 py-2 text-sm border rounded-md bg-gray-100 hover:bg-gray-200 transition">
          <FiDownload className="mr-1" />
          CompCard
        </button>
      </div>

      {/* Image Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 bg-black p-2 rounded-lg">
        {/* Main Image (Left Column) */}
        <div className="md:col-span-1">
          <Image
            src={imageError.main ? fallbackImg : SelectedMainImage?.url || fallbackImg}
            alt="Main"
            width={450}
            height={800}
            className="rounded-lg object-cover w-full max-h-[800px]"
            onError={() => setImageError((prev) => ({ ...prev, main: true }))}
          />
        </div>

        {/* Detailed Images (Right Two Columns) */}
        <div className="md:col-span-2 grid grid-cols-3 gap-2">
          {detailedImages.slice(0, 6).map((image, index) => (
            <div key={index} className="rounded-lg overflow-hidden">
              <Image
                src={imageError[`detailed-${index}`] ? fallbackImg : image.url}
                alt={`Detail ${index + 1}`}
                width={225}
                height={300}
                className="rounded-lg object-cover w-full max-h-[300px]"
                onError={() =>
                  setImageError((prev) => ({
                    ...prev,
                    [`detailed-${index}`]: true,
                  }))
                }
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
