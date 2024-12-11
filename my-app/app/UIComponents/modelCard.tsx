import { MdLocationOn } from "react-icons/md";

export default function ModelCard() {
  return (
    <div className="flex flex-col h-[400px] w-[320px]">
        <div className=" m-2 p-2 border rounded-lg bg-[#EFE9DE] shadow-inner">
          {/* Image */}
          <img
            src="/imgs/image 20.png"
            alt="Model"
            className="h-[380px] w-[300px] p-2 rounded-md"
          />
        </div>

        {/* Location Icon */}
        <div className="flex items-center justify-center text-[#C8AE7E]">
            <MdLocationOn size={24} className="m-2" />
            <span className="text-sm text-gray-700">New York, USA</span>
        </div>
    </div>
  );
}
