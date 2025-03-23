'use client'
import { FaSearch } from "react-icons/fa";
import { useState } from 'react';
import { DatePicker } from "@heroui/date-picker";
<<<<<<< HEAD
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { getUserType } from "@/app/actions/getUserType";
import { useRouter } from "next/navigation";

export default function JobNavBar() {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [userType, setUserType] = useState<string|null>(null)
  const {data:session} = useSession()
  const router = useRouter()
  
   // Fetch user type when component mounts
    useEffect(() => {
        async function fetchUserType() {
          if (session?.user?.id) {
            try {
              const result = await getUserType(session.user.id);
              const type = result.type?.toLowerCase() || null;
              setUserType(type);
            } catch (error) {
              console.error('Error fetching user type:', error);
            }
          }
        }
        
      fetchUserType();
    }, [session?.user?.id]);
  
=======
import { useRouter } from "next/navigation";

export default function JobNavBar({userType}) {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const router = useRouter()
  
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8

  const categories = [
    "Film Makers",
    "Main",
    "Audition",
    "Shopping Mall",
    "Production",
    "Agency",
    "Photographer"
  ];

  const filters = [
    { label: "All", active: true },
    { label: "Foreigner", active: false },
    { label: "Male", active: false },
    { label: "Female", active: false },
    { label: "Both", active: false }
  ];

  return (
    <div className="w-full bg-white border-b">
      {/* Top Categories Bar */}
      <div className="container mx-auto border-b">
        <div className="flex items-center space-x-4 py-4 overflow-x-auto">
          {categories.map((category, index) => (
            <button
              key={index}
              className="px-4 py-2 text-sm font-medium text-gray-700 whitespace-nowrap
                         hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Filters and Search Section */}
      <div className="container mx-auto py-4 space-y-4">
        {/* Filters Row */}
        <div className="flex justify-between items-center">
          <div className="flex space-x-3">
            {filters.map((filter, index) => (
              <button
                key={index}
                className={`px-6 py-2 text-sm font-semibold rounded-md transition
                           ${filter.active 
                             ? 'bg-gray-700 text-white' 
                             : 'bg-gray-200 text-black hover:bg-gray-300'}`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <button className="bg-gray-800 px-4 py-2 rounded-lg text-white hover:bg-gray-700 transition">
            Reset Filters
          </button>
        </div>

        {/* Search and Date Range Row */}
        <div className="flex items-end space-x-4">
          {/* Search Bar */}
          <div className="flex items-center flex-1 p-2 rounded-md border">
            <FaSearch className="text-gray-400 mr-2" />
            <input
              className="w-full focus:outline-none text-sm"
              type="text"
              placeholder="Search Jobs"
            />
          </div>

          {/* Date Range Picker */}
          <div className="flex items-center space-x-2">
            <DatePicker 
              label="From" 
              labelPlacement="outside"
              className="w-36"
              value={startDate}
              onChange={setStartDate}
            />
            <span className="text-gray-500">~</span>
            <DatePicker 
              label="To" 
              labelPlacement="outside"
              className="w-36"
              value={endDate}
              onChange={setEndDate}
            />
          </div>

          {/* Quick Date Buttons */}
          <div className="flex space-x-2">
            <button className="bg-green-500 px-4 py-2 rounded-lg text-white hover:bg-green-600 transition">
              Today
            </button>
            <button className="bg-green-500 px-4 py-2 rounded-lg text-white hover:bg-green-600 transition">
              Yesterday
            </button>
            {userType!='model' &&(
              <button  
                onClick={()=>router.push('/quotation')}
                className="bg-violet-500 px-4 py-2 rounded-lg text-white hover:bg-violet-600 transition">
                Post a Job
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}