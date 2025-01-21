'use client';

import Link from "next/link";
import { useSession } from "next-auth/react";
import UserProfilePopup from "./profileButton";
import { useRouter } from "next/navigation";
import NotificationPopup from "./notificationButton";

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter()
  
  const moveToLikedPage = ()=>{
    router.push('/liked/jobs')
  }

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
            {/* liked button */}
            <button 
              className="hover:opacity-75 transition-opacity"
              onClick={moveToLikedPage}>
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

            {/* notificaiton button */}
            <NotificationPopup/>

            {/* user profile */}
            <UserProfilePopup/>
          </div>
        )}
      </div>
    </nav>
  );
}