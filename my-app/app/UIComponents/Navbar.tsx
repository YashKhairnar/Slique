'use client'; // Add this since we're using client-side interactivity
import React, { useEffect, useState } from 'react';
import Link from "next/link";
import { IoIosNotificationsOutline } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { signOutFunc } from "../utility/signOutFun";

async function getServerSession() {
  try {
    const response = await fetch('/api/auth/session'); // Ensure this API route exists
    return response.json();
  } catch (error) {
    console.error('Error fetching session:', error);
    return null;
  }
}

export default function Navbar() {
  const [session, setSession] = useState(null);

  // Fetch session when the component mounts
  useEffect(() => {
    const fetchSession = async () => {
      const sessionData = await getServerSession();
      setSession(sessionData);
    };

    fetchSession();
  }, []);

  return (
    <nav className="border-b sticky top-0 bg-white z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left Navigation Links */}
        <div className="flex justify-center items-center space-x-6">
          <Link href="/" className="font-bold text-2xl">GLUCK</Link>
          <Link href="/quotation" className="text-sm">Request a Quote</Link>
          <Link href="/jobsPortal" className="text-sm">Casting Place</Link>
          <Link href="/community" className="text-sm">Community</Link>
          <Link href="/message" className="text-sm">Message</Link>
        </div>

        {/* Right Navigation (Session-Based) */}
        {!session?.user ? (
          <Link href="/login">
            <button className="border rounded-md bg-black text-white px-4 py-2">
              Login
            </button>
          </Link>
        ) : (
          <div className="flex space-x-10">
            {/* Notifications Button */}
            <button>
              <IoIosNotificationsOutline size={24} />
            </button>

            {/* Favorites Button */}
            <button>
              <CiHeart size={24} />
            </button>

            {/* User Profile Button */}
            <form action={signOutFunc}>
              <button
                onClick={signOutFunc}
                className="bg-black text-white text-xl border rounded-full w-[40px] h-[40px] flex items-center justify-center"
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
