'use client'

import { FiDownload } from "react-icons/fi";
import { useState } from 'react';
import Image from "next/image";

export default function ImageGallery({
  firstname,
  lastname,
  detailedImages = [], // Default to empty array
  mainImage = []
}) {
  const [imageError, setImageError] = useState<{ [key: string]: boolean }>({});
  const SelectedMainImage = mainImage[0];

  // Fallback image URL
  const fallbackImageUrl = "my-app/public/imgs/placeholder-image.jpg";

  return (
    <div className="w-full p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-3xl md:text-4xl">{firstname.toUpperCase()} {lastname.toUpperCase()}</h2>
        <button className="flex items-center px-3 py-2 text-sm border rounded-md bg-gray-100 hover:bg-gray-200 transition">
          <FiDownload className="mr-1" />
          CompCard
        </button>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Main Image */}
        <div className="col-span-1 row-span-2 rounded-lg overflow-hidden">
          <Image
            src={imageError.main ? fallbackImageUrl : SelectedMainImage?.url || fallbackImageUrl}
            alt="Main Image"
            width={450}
            height={800}
            className="object-cover w-full h-auto rounded-lg"
            onError={() => setImageError((prev) => ({ ...prev, main: true }))}
          />
        </div>

        {/* Upper Right Grid (First 4 images) */}
        <div className="col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
          {detailedImages.slice(0, 4).map((image, index) => (
            <div key={index} className="relative rounded-lg overflow-hidden">
              <Image
                src={imageError[index] ? fallbackImageUrl : image.url || fallbackImageUrl}
                alt={`Gallery Image ${index + 1}`}
                width={225}
                height={400}
                className="object-cover w-full h-auto rounded-lg"
                onError={() => setImageError((prev) => ({ ...prev, [index]: true }))}
              />
            </div>
          ))}
        </div>

        {/* Lower Right Grid (Next 3 images) */}
        <div className="col-span-2 grid grid-cols-3 gap-4">
          {detailedImages.slice(4, 7).map((image, index) => (
            <div key={index + 4} className="relative aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
              <Image
                src={imageError[index + 4] ? fallbackImageUrl : image.url || fallbackImageUrl}
                alt={`Gallery Image ${index + 5}`}
                className="object-cover w-full h-auto"
                sizes="(max-width: 768px) 33vw, (max-width: 1200px) 20vw, 15vw"
                width={500}
                height={500}
                onError={() => setImageError((prev) => ({ ...prev, [index + 4]: true }))}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
