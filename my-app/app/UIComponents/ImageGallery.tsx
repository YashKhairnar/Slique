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
    userId?: string;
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
          className="flex items-center px-3 py-2 text-md border rounded-md bg-black text-white hover:shadow-lg"
        >
          CompCard
        </Link>

      </div>      {/* Image Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 rounded-lg mb-8 lg:gap-6">
        {/* Main Image (Left Column) */}
        <div className="md:col-span-2 aspect-[9/16] w-full mb-4 md:mb-0">
          <Image
            src={imageError.main ? fallbackImg : (SelectedMainImage?.url || fallbackImg)}
            alt="Main"
            width={450}
            height={800}
            className="rounded-lg object-cover w-full h-full"
            onError={() => setImageError((prev) => ({ ...prev, main: true }))}
          />
        </div>

        {/* Detailed Images (Right Columns) */}
        <div className="md:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4 w-full lg:flex lg:flex-wrap lg:justify-between">
          {/* First row - PC screens only */}
          <div className="hidden lg:flex lg:w-full lg:gap-4 lg:mb-4">
            {detailedImages.slice(0, 3).map((image, index) => (
              <div key={`lg-${index}`} className="rounded-lg overflow-hidden lg:flex-1 lg:aspect-[4/3]">
                <Image
                  src={imageError[`detailed-lg-${index}`] ? fallbackImg : (image.url || fallbackImg)}
                  alt={`Detail ${index + 1}`}
                  width={400}
                  height={300}
                  className="rounded-lg object-cover w-full h-full"
                  onError={() =>
                    setImageError((prev) => ({
                      ...prev,
                      [`detailed-lg-${index}`]: true,
                    }))
                  }
                />
              </div>
            ))}
          </div>
          
          {/* Second row - PC screens only */}
          <div className="hidden lg:flex lg:w-full lg:gap-4">
            {detailedImages.slice(3, 6).map((image, index) => (
              <div key={`lg-row2-${index}`} className="rounded-lg overflow-hidden lg:flex-1 lg:aspect-[4/3]">
                <Image
                  src={imageError[`detailed-lg-row2-${index}`] ? fallbackImg : (image.url || fallbackImg)}
                  alt={`Detail ${index + 4}`}
                  width={400}
                  height={300}
                  className="rounded-lg object-cover w-full h-full"
                  onError={() =>
                    setImageError((prev) => ({
                      ...prev,
                      [`detailed-lg-row2-${index}`]: true,
                    }))
                  }
                />
              </div>
            ))}
            
            {/* If there are fewer than 6 detailed images, fill with empty divs to maintain 2-row layout on PC */}
            {Array.from({
              length: Math.max(0, 3 - Math.max(0, detailedImages.length - 3)),
            }).map((_, index) => (
              <div key={`lg-empty-${index}`} className="rounded-lg overflow-hidden bg-gray-100 lg:flex-1 lg:aspect-[4/3]"></div>
            ))}
          </div>
          
          {/* Mobile and tablet grid layout (visible only below lg breakpoint) */}
          <div className="lg:hidden contents">
            {detailedImages.slice(0, 3).map((image, index) => (
              <div key={index} className="rounded-lg overflow-hidden aspect-square w-full">
                <Image
                  src={imageError[`detailed-${index}`] ? fallbackImg : (image.url || fallbackImg)}
                  alt={`Detail ${index + 1}`}
                  width={225}
                  height={225}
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
            
            {/* If there are fewer than 3 detailed images, fill with empty divs for mobile/tablet */}
            {Array.from({
              length: Math.max(0, 3 - detailedImages.length),
            }).map((_, index) => (
              <div key={`empty-${index}`} className="rounded-lg overflow-hidden bg-gray-200 aspect-square w-full"></div>
            ))}
          </div>        </div>
      </div>
    </div>
  );
}