'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface ModelCardProps {
  photo: string;
  location: string;
  modelId: string;
}

export default function ModelCard({ photo, location, modelId }: ModelCardProps) {
  const router = useRouter();
  
  const handleViewMore = () => { 
    router.push(`/modelDetails/${modelId}`);
  };  return (    <div onClick={handleViewMore}
      className="border shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer rounded-lg overflow-hidden border-gray-200 bg-black w-full mx-auto lg:max-w-[220px] xl:max-w-[240px]"
      data-v0-t="card"
    ><div className="relative flex justify-center items-center h-72 overflow-hidden">
        <Image
          src={photo}
          alt="Model"
          height={1600}
          width={900}
          className="w-full h-full object-cover object-center"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority
        />
      </div>

      <div className="flex items-center justify-between space-x-3 p-4">
        <div className='flex space-x-2'>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-map-pin h-4 w-4"
        >
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
        <span className="text-sm text-white flex items-center">
          {location}
        </span>
        </div>

        <button 
          onClick={handleViewMore}
          className='text-white'
        >
          ...
        </button>
      </div>
    </div>
  );
}