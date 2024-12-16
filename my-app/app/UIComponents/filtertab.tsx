'use client';
import Link from 'next/link';
import { MdOutlineRefresh } from "react-icons/md";
import { FaSearch } from "react-icons/fa";

export default function FilterTab() {
  return (
    <nav className="bg-gray-50 border border-gray-300 shadow-lg rounded-md flex justify-between">

      <div className="max-w-screen-xl mx-auto flex justify-between items-center p-4">
        
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 text-2xl font-bold text-gray-800">
          <span>GLUCK</span>
          <span className="font-tangerine text-yellow-600">Connect</span>
        </Link>

        {/* Filter Section */}
        <div className="flex items-center space-x-3 overflow-x-auto">
          {/* Talent Filter */}
          <div className="flex flex-col bg-gray-100 px-4 py-2 text-sm rounded-md justify-center items-center border border-gray-300 hover:shadow-md transition">
            <button className="font-medium text-gray-800">Talent Filter</button>
            <span className="text-gray-500">None</span>
          </div>

          {/* Shooting Hours */}
          <div className="flex flex-col bg-gray-100 px-4 py-2 text-sm rounded-md justify-center items-center border border-gray-300 hover:shadow-md transition">
            <button className="font-medium text-gray-800">Shooting Hours</button>
            <span className="text-gray-500">None</span>
          </div>

          {/* Shooting Condition */}
          <div className="flex flex-col bg-gray-100 px-4 py-2 text-sm rounded-md justify-center items-center border border-gray-300 hover:shadow-md transition">
            <button className="font-medium text-gray-800">Shooting Condition</button>
            <span className="text-gray-500">None</span>
          </div>

          {/* Budget */}
          <div className="flex flex-col bg-gray-100 px-4 py-2 text-sm rounded-md justify-center items-center border border-gray-300 hover:shadow-md transition">
            <button className="font-medium text-gray-800">Budget</button>
            <span className="text-gray-500">None</span>
          </div>

          {/* Shooting Date */}
          <div className="flex flex-col bg-gray-100 px-4 py-2 text-sm rounded-md justify-center items-center border border-gray-300 hover:shadow-md transition">
            <button className="font-medium text-gray-800">Shooting Date</button>
            <span className="text-gray-500">None</span>
          </div>

          {/* Search by Name */}
          <div className="flex bg-gray-100 px-4 py-2 text-sm rounded-md justify-center items-center border border-gray-300 hover:shadow-md transition">
            <button className="font-medium text-gray-800">Search by Name</button>
          </div>

          {/* Refresh Button */}
          <div className="flex items-center bg-gray-300 px-4 py-2 text-sm rounded-md justify-center border border-gray-400 hover:bg-gray-400 transition">
            <button className="text-gray-700">
              <MdOutlineRefresh size={20} />
            </button>
          </div>

          {/* Search Button */}
          <div className="flex items-center space-x-2 bg-black px-4 py-2 text-sm rounded-md text-white hover:bg-yellow-600 transition">
            <FaSearch />
            <button className="font-medium">Search</button>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex space-x-4">
          <Link href="/login">
            <button
              type="button"
              className="bg-yellow-600 text-white font-medium rounded-lg text-sm px-4 py-2 hover:bg-yellow-700 transition"
            >
              Login
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
