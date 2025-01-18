'use client';

import Link from "next/link";
import { IoIosNotificationsOutline } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { useSession } from "next-auth/react";
import { signOut } from "next-auth/react";
import { IoLogOutOutline } from "react-icons/io5"; // Import logout icon
import Image from "next/image"; // Import Next.js Image component
import { FiUser } from "react-icons/fi";

export default function Navbar() {
  const { data: session } = useSession();
  
  return (
    <nav className="border-b sticky top-0 bg-white z-50">
      <div className='px-4 py-3 flex items-center justify-between'>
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
              <IoIosNotificationsOutline size={24}/>
            </button>

            <button className="hover:opacity-75 transition-opacity">
              <CiHeart size={24} />
            </button>

            <button className="hover:opacity-75 transition-opacity">
              <FiUser  size={24}/>
            </button>
            <button 
                onClick={() => signOut({
                  callbackUrl: '/auth/login'
                })}
                className='bg-white text-black rounded-full w-[40px] h-[40px] flex items-center justify-center hover:bg-gray-800 transition-colors'
                aria-label="Sign out"
              >
                <IoLogOutOutline size={24} />
              </button>

            <div className="flex items-center space-x-4">
              {session.user.image ? (
                <div className="relative w-[40px] h-[40px] rounded-full overflow-hidden">
                  <Image
                    src={session.user.image}
                    alt="Profile"
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
              ) : (
                <div className="w-[40px] h-[40px] rounded-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-600 text-sm">
                    {session.user.name?.[0] || session.user.email?.[0]}
                  </span>
                </div>
              )}
              
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}