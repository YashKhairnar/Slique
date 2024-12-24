import { MdLocationOn } from "react-icons/md";
import Link from 'next/link';
import LikeButton from "./likebutton";

export default function ModelCard({ photo, location, id }) {
  return (
    <Link href={`/models/${id}`}>
      <div className="flex flex-col rounded-lg border border-gray overflow-hidden cursor-pointer">
        
        {/* Image Section */}
          <img
            src={photo}
            alt="Model"
            className="h-[380px] w-[300px]  object-cover"
          />

        {/* Location Section */}
        <div className="flex items-center justify-around mt-2 mb-4">
          <div className="flex">
          <MdLocationOn size={20} className="mr-2" />
          <span className="text-sm text-gray-700">{location}</span>
          </div>
          <LikeButton />
        </div>
      </div>
    </Link>
  );
}
