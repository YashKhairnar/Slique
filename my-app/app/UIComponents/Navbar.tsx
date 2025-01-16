'use client';  // Add this since we're using client-side interactivity


export default function Navbar() {
  return (
    <nav className="border-b sticky top-0 bg-white z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex justify-center items-center space-x-6">
          <a href="/" className="font-bold text-2xl">GLUCK</a>
          <Link href="/quotation" className="text-sm">Request a Quote</Link>
          <a href="/jobsPortal" className="text-sm">Casting Place</a>
          <a href="/" className="text-sm">Community</a>
          <a href="/" className="text-sm">Message</a>
        </div>
import Link from "next/link";
import { useEffect, useState } from 'react';  // Add useState and useEffect
import { IoIosNotificationsOutline } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { signOutFunc } from "../utility/signOutFun";


// Create a separate function to fetch the session
async function getServerSession() {
  try {
    const response = await fetch('/api/auth/session');
    return response.json();
  } catch (error) {
    console.error('Error fetching session:', error);
    return null;
  }
}

export default function Navbar() {
  const [session, setSession] = useState(null);

  // Fetch session when component mounts
  useEffect(() => {
    const fetchSession = async () => {
      const sessionData = await getServerSession();
      setSession(sessionData);
    };

    fetchSession();
  }, []);

  return (
    <nav className="border-b sticky top-0 bg-white z-50 ">
      <div className='px-4 py-3 flex items-center justify-between'>
        <div className='flex justify-center items-center space-x-6'>
          <Link href="/" className='font-bold text-2xl'>GLUCK</Link>
          <Link href="/quotation" className='text-sm'>Request a Quote</Link>
          <Link href="/jobsPortal" className='text-sm'>Casting Place</Link>
          <Link href="/" className='text-sm'>Community</Link>
          <Link href="/message" className='text-sm'>Message</Link>
        </div>
          
        {!session?.user ? (
          <Link href='/login'>
            <button className='border rounded-md bg-black text-white px-4 py-2'>
              Login
            </button>
          </Link>
        ) : (
          <div className="flex space-x-10">
            <button>
              <IoIosNotificationsOutline size={24}/>
            </button>


            <button>
              <CiHeart size={24} />
            </button>

            <form action={signOutFunc}>
            <button 
              onClick={signOutFunc}
              className='bg-black text-white text-xl border rounded-full w-[40px] h-[40px] flex items-center justify-center'
            >
              {session.user.name?.[0] || ''}
            </button>
            </form>
          </div>
        )}
      </div>
    </nav>
  );
}
