'use client';
import Link from "next/link";
import { useSession } from "next-auth/react";
import UserProfilePopup from "./profileButton";
import { useRouter } from "next/navigation";
import NotificationPopup from "./notificationButton";
import { getUserType } from "@/app/actions/getUserType";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FaArrowRight } from "react-icons/fa6";


export default function Navbar() {
  const [userType, setUserType] = useState<string | null>(null);
  const { data: session } = useSession();
  const userId = session?.user?.id
  const router = useRouter();
  const pathName = usePathname();
  let [msgCount, setCount] = useState(0);
  
  // Fetch user type when component mounts
  useEffect(() => {
    async function fetchUserType() {
      if (userId) {
        try {
          const result = await getUserType(userId);
          const type = result.type?.toLowerCase() || null;
          setUserType(type);
        } catch (error) {
          console.error('Error fetching user type:', error);
        }
      }
    }
    fetchUserType();
  }, [userId]); 

 
  // Navigate to liked page based on user type
  const moveToLikedPage = () => {
    if (userType === 'model') {
      router.push('/liked/jobs');
    } else if (userType === 'client') {
      router.push('/liked/models');
    }
  }

  return (
    <nav className="sticky top-0 bg-black z-50 text-white">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex justify-center items-center space-x-6">

          <Link href="/" className="font-bold text-2xl">SLIQUE</Link>

          <Link href="/modelPage" className="text-sm">Models</Link>

           <Link href="/jobsPortal" className="text-sm">Casting Jobs</Link>

          {/* {userType !== 'model' && (
            <Link href="/quotation" className="text-sm">Post a Job</Link>
          )} */}

          <div className="flex space-x-1 items-center">
            <Link href="/message" className="text-sm">Message</Link>
            {msgCount>0 && (<div className="p-1 rounded-full text-white bg-red-500"></div>)}
          </div>
          <Link href="/mySchedule" className="text-sm"> My Schedule</Link>
        </div>
        
        {/* Login button if not authenticated and not on the login page */}
        {!session?.user && pathName!=='/auth/login' &&(
          <Link href="/auth/login">
            <button className=" bg-black text-white px-4 py-2">
              Login
              <FaArrowRight className="inline ml-2" />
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
                className="w-6 h-6 text-white"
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
            <NotificationPopup userId={userId} userType={userType}/>

            {/* User profile */}
            <UserProfilePopup />
          </div>
        )}
      </div>
    </nav>
  );
}