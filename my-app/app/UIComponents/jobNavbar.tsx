'use client';
import Link from 'next/link';
import { FaSearch } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaCalendarAlt } from "react-icons/fa";
import { useState } from 'react';

export default function JobNavBar() {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  return (
    <nav className="m-4 border border-gray-300 shadow-lg rounded-md">

      <div className="w-100 flex flex-col justify-center items-start p-4 space-y-4">
       {/* div 1 */}
       <div className='flex justify-start pb-4 space-x-10 w-full border-b-2'>
             {/* Logo */}
             <Link href="/" className="flex items-center space-x-2 text-2xl font-bold text-gray-800">
              <span>GLUCK</span>
              <span className="font-tangerine text-yellow-600">Connect</span>
            </Link>
    
            {/* Search Button */}
            <div className="flex items-center space-x-4 px-4 text-sm rounded-md text-black border transition w-full max-w-xl">
              <FaSearch />
              <input
                className="font-medium w-full focus:outline-none"
                type="text"
                placeholder="Search Jobs"
              />
            </div>
       </div>

      {/* div2 : Filter Section 1 */}
       <div className="flex justify-center space-x-3 overflow-x-auto">
            {/* Individual Filter Buttons */}
            <button className="px-6 py-2 bg-gray-200 text-black text-sm font-semibold rounded-md hover:bg-gray-700 transition">
              Filmmakers
            </button>
            <button className="px-6 py-2 bg-gray-200 text-black text-sm font-semibold rounded-md hover:bg-gray-700 transition">
              Main
            </button>
            <button className="px-6 py-2 bg-gray-200 text-black text-sm font-semibold rounded-md hover:bg-gray-700 transition">
              Audition
            </button>
            <button className="px-6 py-2 bg-gray-200 text-black text-sm font-semibold rounded-md hover:bg-gray-700 transition">
              Shopping Mall
            </button>
            <button className="px-6 py-2 bg-gray-200 text-black text-sm font-semibold rounded-md hover:bg-gray-700 transition">
              Production
            </button>
            <button className="px-6 py-2 bg-gray-200 text-black text-sm font-semibold rounded-md hover:bg-gray-700 transition">
              Agency
            </button>
            <button className="px-6 py-2 bg-gray-200 text-black text-sm font-semibold rounded-md hover:bg-gray-700 transition">
              Photographer
            </button>
        </div>

      {/* Secondary Filter Buttons */}
       <div className="flex items-center space-x-3 overflow-x-auto">
        <button className="px-6 py-2  bg-gray-200 text-black text-sm font-semibold rounded-md hover:bg-gray-700 transition">
          All
        </button>
        <button className="px-6 py-2 bg-gray-200 text-black text-sm font-semibold rounded-md hover:bg-gray-300 transition">
          Foreigner
        </button>
        <button className="px-6 py-2 bg-gray-200 text-black text-sm font-semibold rounded-md hover:bg-gray-300 transition">
          Male
        </button>
        <button className="px-6 py-2 bg-gray-200 text-black text-sm font-semibold rounded-md hover:bg-gray-300 transition">
          Female
        </button>
        <button className="px-6 py-2 bg-gray-200 text-black text-sm font-semibold rounded-md hover:bg-gray-300 transition">
          Both
        </button>

        {/* Calendar Date Picker */}
      <div className="relative flex items-center">
        <DatePicker
          selected={startDate}
          onChange={(date) => setStartDate(date)}
          dateFormat="yyyy/MM/dd"
          placeholderText="Year. Month. Work."
          className="px-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-0"
        />
        <FaCalendarAlt className="absolute right-2 text-gray-500 pointer-events-none" />
      </div>

        <input
          type="text"
          placeholder="Year. Month. Work."
          className="px-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-0"
        />
        {/* Action Buttons */}
        <button className="px-6 py-2 bg-green-500 text-white text-sm font-semibold rounded-md hover:bg-green-600 transition">
          Today
        </button>
        <button className="px-6 py-2 bg-green-500 text-white text-sm font-semibold rounded-md hover:bg-green-600 transition">
          Yesterday
        </button>
        
        <button className="px-6 py-2 bg-gray-200 text-black text-sm font-semibold rounded-md hover:bg-gray-700 transition">
          Reset
        </button>

    </div>
        
      </div>
    </nav>
  );
}
