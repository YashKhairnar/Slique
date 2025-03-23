'use client'
import { FiDownload } from "react-icons/fi";
import { useState } from 'react';

export default function ImageGallery({
  name,
  detailedImages, // Provide default empty array
  mainImage
}) {
  const [imageError, setImageError] = useState<{ [key: string]: boolean }>({});
  const SelectedMainImage = mainImage[0]

  // Fallback image URL
<<<<<<< HEAD
  const fallbackImageUrl = "/imgs/placeholder-image.jpg";
=======
  const fallbackImageUrl = "my-app/public/imgs/placeholder-image.jpg"
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  console.log(detailedImages)

  return (
    <div className="w-full p-4">
      <div className='flex justify-between items-center mb-4'>
        <h2 className='font-bold text-4xl p-2'>{name || 'Model'}</h2>
        <div className="flex items-center space-x-1 px-2 py-1 text-sm border rounded-md text-black hover:bg-gray-100 cursor-pointer">
          <FiDownload />
          <button>Com-card</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Large image on the left */}
        <div className="col-span-1 row-span-2 relative  h-[500px] bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={SelectedMainImage ? SelectedMainImage.url : fallbackImageUrl}
            alt={`${SelectedMainImage.url}`}
            className="object-cover"
          />
        </div>

        {/* Upper right grid */}
        <div className="col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
          {detailedImages.slice(0, 4).map((image, index) => (
            <div key={`upper-${index}`} className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={image? image.url : fallbackImageUrl}
                alt={`Gallery image ${index + 1}`}
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Lower right grid */}
        <div className="col-span-2 grid grid-cols-3 gap-4">
          {detailedImages.slice(4, 7).map((image, index) => (
            <div key={`lower-${index}`} className="relative aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={image? image.url : fallbackImageUrl}
                alt={`Gallery image ${index + 5}`}
                className="object-cover"
                sizes="(max-width: 768px) 33vw, (max-width: 1200px) 20vw, 15vw"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

