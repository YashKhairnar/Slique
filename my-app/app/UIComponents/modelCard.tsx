import { MdLocationOn } from "react-icons/md";

export default function ModelCard({ photo, location }) {
  return (
    <div className="flex flex-col rounded-lg shadow-lg  overflow-hidden bg-[#EFE9DE]">
      {/* Image Section */}
      <div className="m-2 p-2 rounded-lg shadow-md bg-white">
        <img
          src={photo}
          alt="Model"
          className="h-[380px] w-[300px] rounded-lg object-cover"
        />
      </div>

      {/* Location Section */}
      <div className="flex items-center justify-center mt-2 mb-4 ">
        <MdLocationOn size={20} className="text-[#C8AE7E] mr-2" />
        <span className="text-sm text-gray-700">{location}</span>
      </div>
    </div>
  );
}
