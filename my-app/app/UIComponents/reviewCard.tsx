import Image from "next/image";
import { FaStar, FaRegStar } from "react-icons/fa";

export default function MessageCard() {
  return (
    <div className="flex items-center w-100 p-4 m-4 border rounded-lg shadow-md bg-white">
      {/* Profile Image */}
      <Image
        src="/imgs/8b2e753fb0a278c314ee4748d34172c2 1.png" // Replace with the actual image path
        alt="Profile"
        className="w-16 h-16 rounded-full object-cover mr-6"
        width={50}
      />

      {/* Content */}
      <div className="flex-1">
        {/* Username and Rating */}
        <div className="flex flex-col items-start mb-2">
          <h4 className="font-semibold text-lg text-gray-800 mr-3">Ulysis232</h4>
          <div className="flex items-center text-[#C8AE7E]">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaRegStar />
          </div>
        </div>

        {/* Message */}
        <p className="text-gray-600 text-sm">
          Hi, I hope this message finds you well! I am organizing a photoshoot
          for [specific project or brand name], and I believe your look and
          style would be a perfect fit. Are you available next week to join us...
        </p>
      </div>
    </div>
  );
}
