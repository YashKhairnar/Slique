'use client';

import { useState } from "react";
import Link from "next/link";

export default function ProfileDropdown() {
  const [isClient, setIsClient] = useState(true); // Toggle between Client and Model

  return (
    <div className="absolute right-0 mt-2 w-[300px] bg-white rounded-lg shadow-md border">
      <div className="p-3 text-center">
        {/* User Profile Circle */}
        <div className="flex justify-center mb-1">
          <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-gray-500">J</span>
          </div>
        </div>
        {/* User Name */}
        <h3 className="font-medium text-gray-700 mb-2">User</h3>
        {/* Toggle Button */}
        <div className="flex justify-center mt-2">
          <div className="relative flex items-center bg-gray-100 rounded-full w-[200px] h-[40px]">
            <button
              onClick={() => setIsClient(false)}
              className={`absolute left-0 flex items-center justify-center w-1/2 h-full text-base font-medium ${
                !isClient ? "text-green-600" : "text-gray-500"
              }`}
            >
              Model
            </button>
            <button
              onClick={() => setIsClient(true)}
              className={`absolute right-0 flex items-center justify-center w-1/2 h-full text-base font-medium ${
                isClient ? "text-green-600" : "text-gray-500"
              }`}
            >
              Client
            </button>
            {/* Active Indicator */}
            <div
              className={`absolute top-[2px] h-[36px] w-[96px] rounded-full bg-white/25 border border-gray-300 shadow-md transition-transform ${
                isClient ? "translate-x-[102px]" : "translate-x-[2px]"
              }`}
            ></div>
          </div>
        </div>
      </div>
      <div className="border-t mt-3">
        {/* Client View */}
        {isClient ? (
          <>
            {/* Customer Registration Section */}
            <div className="px-4 py-1">
              <h4 className="font-medium text-gray-700">Profile</h4>
              <Link href="/customer-registration">
                <button className="block w-full px-4 py-2 mt-1 text-sm text-[#32af61] bg-[#dcfce7] rounded-md text-green-800 hover:bg-green-200">
                  Customer Registration ✓
                </button>
              </Link>
            </div>
            <hr className="border-gray-300 my-2" />
            {/* Customer Manager Section */}
            <div className="px-4 py-1">
              <h4 className="font-medium text-gray-700">Request & Job Post Manage</h4>
              <Link href="/customer-manager">
                <button className="block w-full px-4 py-2 mt-1 text-sm text-white bg-purple-100 rounded-md text-purple-700 hover:bg-purple-200">
                  Customer Manager
                </button>
              </Link>
            </div>
          </>
        ) : (
          <>
            {/* Model Registration Section */}
            <div className="px-4 py-1">
              <h4 className="font-medium text-gray-700">Profile</h4>
              <Link href="/model-registration">
                <button className="block w-full px-4 py-2 mt-1 text-sm text-white bg-blue-100 rounded-md text-blue-700 hover:bg-blue-200">
                  Model Registration ✓
                </button>
              </Link>
            </div>
            <hr className="border-gray-300 my-2" />
            {/* Model Manager Section */}
            <div className="px-4 py-1">
              <h4 className="font-medium text-gray-700">Request & Job Post Manage</h4>
              <Link href="/model-manager">
                <button className="block w-full px-4 py-2 mt-1 text-sm text-white bg-pink-100 rounded-md text-pink-700 hover:bg-pink-200">
                  Model Manager
                </button>
              </Link>
            </div>
          </>
        )}
        <hr className="border-gray-300 my-2" />
        {/* Settings & Logout */}
        <div className="px-4 py-1">
          <Link href="/settings">
            <button className="block w-full px-4 py-2 text-left text-sm hover:bg-gray-100">
              Settings
            </button>
          </Link>
          <button
            className="block w-full pb-4 px-4 py-2 text-left text-sm text-red-500 hover:bg-gray-100"
            onClick={() => console.log("Logged Out")}
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}
