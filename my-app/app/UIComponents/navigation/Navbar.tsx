'use client';

import Link from "next/link";
import { IoIosNotificationsOutline } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { useSession } from "next-auth/react";
import UserProfilePopup from "./profileButton";

export default function Navbar() {
  const { data: session } = useSession();
  
  return (
    <nav className="border-b sticky top-0 bg-white z-50">
      <div className='container mx-auto px-4 py-3 flex items-center justify-between'>
        <div className='flex justify-center items-center space-x-6'>
          <Link href="/" className='font-bold text-2xl'>GLUCK</Link>
          <Link href="/quotation" className='text-sm'>Request a Quote</Link>
          <Link href="/jobsPortal" className='text-sm'>Casting Place</Link>
          <Link href="/" className='text-sm'>Community</Link>
          <Link href="/message" className='text-sm'>Message</Link>
        </div>
          
        {!session?.user ? (
          <Link href='/auth/login'>
            <button className='border rounded-md bg-black text-white px-4 py-2'>
              Login
            </button>
          </Link>
        ) : (
          <div className="flex items-center space-x-10">
            <button className="hover:opacity-75 transition-opacity">
            <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>

            <button className="hover:opacity-75 transition-opacity">
            <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </button>

            <UserProfilePopup/>
          </div>
        )}
      </div>
    </nav>
  );
}