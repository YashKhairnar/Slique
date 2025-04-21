'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function ModelCard({ photo, location, userId }) {
  const router = useRouter();
  return (
      <div
        className="border shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
        data-v0-t="card"
      >
        <div className="relative">
          <Image
            src={photo}
            alt="Model"
            // className="aspect-[3/4] h-auto w-full object-cover"
            height="400"
            width="300"
          />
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
        <button onClick={() => {
          router.push(`/models/${userId}`);
        }}>View More</button>
      </div>
  );
}