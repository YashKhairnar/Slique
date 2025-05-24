'use client'
import { FaSearch } from "react-icons/fa";
import { useState } from 'react';
import { DatePicker } from "@heroui/date-picker";
import { useRouter } from "next/navigation";
import { recruiterCategories } from "../modelregister/formOptions";
import { RefreshCw } from 'lucide-react';

const Gfilters = [
  { label: "Male", active: false },
  { label: "Female", active: false },
  { label: "Both", active: false }
];

export default function JobNavBar({userType, filterCat, genderFilter}) {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const router = useRouter()

  return (
    <div className="w-full bg-white border-b">
      {/* Top Categories Bar */}
      <div className="container mx-auto border-b">
        <div className="flex items-center space-x-4 py-4 overflow-x-auto">
          <button 
          onClick={()=>{
            filterCat('all')
          }}
            className="px-4 py-2 text-sm font-medium text-gray-700 whitespace-nowrap
          hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">
            All
          </button>
          {recruiterCategories.map((category) => (
            <button
              onClick={()=>{
                filterCat(category.value)
              }}
              key={category.value}
              className="px-4 py-2 text-sm font-medium text-gray-700 whitespace-nowrap
                         hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filters and Search Section */}
      <div className="container mx-auto py-4 space-y-4">
        {/* Filters Row */}
        <div className="flex justify-between items-center">
          <div className="flex space-x-3">
            {Gfilters.map((filter, index) => (
              <button
                key={index}
                onClick={()=>{
                  genderFilter(filter.label.toLowerCase())
                  filter.active = !filter.active
                  Gfilters.forEach((f, i) => {
                    if (i !== index) {
                      f.active = false;
                    }
                  })
                }}
                className={`px-6 py-2 text-sm font-semibold rounded-md transition
                           ${filter.active 
                             ? 'bg-gray-700 text-white' 
                             : 'bg-gray-200 text-black hover:bg-gray-300'}`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <button 
            onClick={()=>{
              filterCat('all')
            }}
            className="flex space-x-2 items-center justify-between bg-gray-800 px-4 py-2 rounded-lg text-white hover:bg-gray-700 transition">
            <RefreshCw size={14} />
            <span>Reset Filters</span>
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
            <button className="bg-gray-400 px-4 py-2 rounded-lg text-white hover:bg-gray-600 transition">
              Today
            </button>
            <button className="bg-gray-400 px-4 py-2 rounded-lg text-white hover:bg-gray-600 transition">
              Yesterday
            </button>
            {userType!='model' &&(
              <button  
                onClick={()=>router.push('/quotation')}
                className="bg-teal-400 px-4 py-2 rounded-lg text-white hover:bg-teal-600 transition">
                Post a Job
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}