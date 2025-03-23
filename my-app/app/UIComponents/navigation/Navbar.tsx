'use client';

import Link from "next/link";
import { useSession } from "next-auth/react";
import UserProfilePopup from "./profileButton";
import { useRouter } from "next/navigation";
import NotificationPopup from "./notificationButton";
import { getUserType } from "@/app/actions/getUserType";
import { useEffect, useState } from "react";
<<<<<<< HEAD
=======
import { socket } from "../../../socket";
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8

export default function Navbar() {
  const [userType, setUserType] = useState<string | null>(null);
  const { data: session } = useSession();
<<<<<<< HEAD
  const router = useRouter();
=======
  const userId = session?.user?.id
  const router = useRouter();

  const [isConnected, setIsConnected] = useState(false);
  const [transport, setTransport] = useState("N/A");

  let [msgCount, setCount] = useState(0);
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  
  // Fetch user type when component mounts
  useEffect(() => {
    async function fetchUserType() {
<<<<<<< HEAD
      if (session?.user?.id) {
        try {
          const result = await getUserType(session.user.id);
=======
      if (userId) {
        try {
          const result = await getUserType(userId);
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
          const type = result.type?.toLowerCase() || null;
          setUserType(type);
        } catch (error) {
          console.error('Error fetching user type:', error);
        }
      }
    }
    
    fetchUserType();
<<<<<<< HEAD
  }, [session?.user?.id]);

=======

    function onConnect() {
      setIsConnected(true);
      setTransport(socket.io.engine.transport.name);
      socket.io.engine.on("upgrade", (transport) => {
        setTransport(transport.name);
      });
    }
  
    function createNotificationDot() {
      setCount((prevCount) => prevCount + 1); // Proper state update
    }

    if (socket.connected) {
      onConnect();
    }
  
    socket.on("receive-message", createNotificationDot); 
  
    // Cleanup function to remove event listener when component unmounts or dependency changes
    return () => {
      socket.off("receive-message", createNotificationDot);
    };

  }, [userId, socket]); // Added `socket` as a dependency


  function clearNotifications(){
    setCount(0)
  }
 
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  // Navigate to liked page based on user type
  const moveToLikedPage = () => {
    if (userType === 'model') {
      router.push('/liked/jobs');
    } else if (userType === 'client') {
      router.push('/liked/models');
    }
  }

  return (
    <nav className="border-b sticky top-0 bg-white z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex justify-center items-center space-x-6">
          <Link href="/" className="font-bold text-2xl">GLUCK</Link>
          {userType !== 'model' && (
            <Link href="/quotation" className="text-sm">Request a Quote</Link>
          )}
          <Link href="/jobsPortal" className="text-sm">Casting Place</Link>
          <Link href="/" className="text-sm">Community</Link>
<<<<<<< HEAD
          <Link href="/message" className="text-sm">Message</Link>
=======
          <div className="flex space-x-1 items-center">
            <Link href="/message" className="text-sm" onClick={clearNotifications}>Message</Link>
            {msgCount>0 && (<div className="p-1 rounded-full text-white bg-red-500"></div>)}
          </div>
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
        </div>
        
        {/* Login button if not authenticated and not on the login page */}
        {!session?.user &&(
          <Link href="/auth/login">
            <button className="border rounded-md bg-black text-white px-4 py-2">
              Login
            </button>
          </Link>
        )}

        {/* User actions when authenticated */}
        {session?.user && (
          <div className="flex items-center space-x-10">
            {/* Liked button */}
            <button 
              className="hover:opacity-75 transition-opacity"
              onClick={moveToLikedPage}
            >
              <svg
                className="w-6 h-6 text-black"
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

            {/* Notification button */}
            <NotificationPopup />

            {/* User profile */}
            <UserProfilePopup />
          </div>
        )}
      </div>
    </nav>
  );
}