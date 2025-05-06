'use client';
import { useState } from 'react';
import Image from "next/image";
import Link from "next/link";

interface ImageGalleryProps {
  modelDetails: {
    basicInfo: {
      firstname: string;
      lastname: string;
      location: {
        country: string;
        city: string;
      };
    };
  };
  mainImage?: Array<{ url: string }>;
  detailedImages?: Array<{ url: string }>;
}

export default function ImageGallery({
  modelDetails,
  detailedImages = [],
  mainImage = []
}: ImageGalleryProps) {

  const [imageError, setImageError] = useState<{ [key: string]: boolean }>({});
  const SelectedMainImage = mainImage[0];
  
  // Use a valid local fallback image or an absolute URL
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
        <Link
          href={`/CompCard/${modelDetails.userId}`}
          className="flex items-center px-3 py-2 text-sm border rounded-md bg-gray-100 hover:bg-gray-200 transition"
        >
          Download CompCard
        </Link>

      </div>

      {/* Image Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-black p-4 rounded-lg">
        {/* Main Image (Left Column) */}
        <div className="md:col-span-2 h-full">
          <Image
            src={imageError.main ? fallbackImg : (SelectedMainImage?.url || fallbackImg)}
            alt="Main"
            width={450}
            height={800}
            className="rounded-lg object-cover w-full h-full max-h-[800px]"
            onError={() => setImageError((prev) => ({ ...prev, main: true }))}
          />
        </div>

        {/* Detailed Images (Right Two Columns) */}
        <div className="md:col-span-2 grid grid-cols-2 gap-4 h-full">
          {detailedImages.slice(0, 4).map((image, index) => (
            <div key={index} className="rounded-lg overflow-hidden">
              <Image
                src={imageError[`detailed-${index}`] ? fallbackImg : (image.url || fallbackImg)}
                alt={`Detail ${index + 1}`}
                width={225}
                height={300}
                className="rounded-lg object-cover w-full h-full"
                onError={() =>
                  setImageError((prev) => ({
                    ...prev,
                    [`detailed-${index}`]: true,
                  }))
                }
              />
            </div>
          ))}
          
          {/* If there are fewer than 4 detailed images, fill with empty divs to maintain grid */}
          {Array.from({
            length: Math.max(0, 4 - detailedImages.length),
          }).map((_, index) => (
            <div key={`empty-${index}`} className="rounded-lg bg-gray-800 h-full min-h-[200px]"></div>
          ))}
        </div>
      </div>
    </div>
  );
}