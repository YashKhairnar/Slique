'use client';
import Link from 'next/link';
import { FaSearch } from "react-icons/fa";
import { useState } from 'react';
import Calender from './datepicker';

export default function JobNavBar() {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  return (
    <div className="w-100 flex flex-col justify-start items-center px-10 py-4 space-y-4 border-b">
        <div className='flex justify-start items-center space-x-2'>
          {/* Search Button */}
          <div className="flex items-center space-x-4 p-2 text-md rounded-md text-black border w-[600px]">
                <FaSearch />
                <input
                  className="font-medium w-full focus:outline-none"
                  type="text"
                  placeholder="Search Jobs"
                />
          </div>
          {/* calender */}
          <Calender/>
          <p className='p-1'>  ~  </p> 
          <Calender/>

          <button className='bg-gray-500 p-2 border rounded-lg text-white'>Today</button>
          <button className='bg-gray-500 p-2 border rounded-lg text-white'>Yesterday</button>
        </div>
        

      {/* div2 : Filter Section 1 */}
       <div className="flex justify-start space-x-3">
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
       <div className="flex space-x-3 ">
        <div className='flex space-x-3 justify-start'>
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
        </div>
        <button className='bg-gray-800 p-2 border rounded-lg text-white'>Reset Filters</button>
      </div>
        
  </div>
  );
}
