'uuse client';
import { useState, useRef, useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { getUserType } from '@/app/actions/getUserType';
import { FaCheck } from 'react-icons/fa'; // Import checkmark icon
import { Route } from 'lucide-react';

const UserProfilePopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [userType, setUserType] = useState<string | null>(null);
  const [selectedView, setSelectedView] = useState<'Model' | 'Client'>('Model');
  const popupRef = useRef(null);
  const { data: session } = useSession();
  const Router = useRouter();

  // Fetch user type when component mounts
  useEffect(() => {
    async function fetchUserType() {
      if (session?.user?.id) {
        try {
          const result = await getUserType(session.user.id);
          const type = result.type?.toLowerCase() || null;
          setUserType(type);
          if (type) {
            setSelectedView(type === 'model' ? 'Model' : 'Client');
          }
        } catch (error) {
          console.error('Error fetching user type:', error);
        }
      }
    }

    fetchUserType();
  }, [session?.user?.id]);


  //
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  //
  const switchUser = () => {
    // Only allow switching if userType is null
    if (!userType) {
      setSelectedView(prev => prev === 'Model' ? 'Client' : 'Model');
    }
  };

  const isModel = userType === 'model';
  const isClient = userType === 'client';
  const canToggle = !userType;

  return (
    <div className="relative">
      {/* User Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors duration-200"
        aria-label="User menu"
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
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          ref={popupRef}
          className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg py-1 z-50 border border-gray-200"
        >
          {/* User Profile Section */}
          <div className="px-4 py-3 border-b border-gray-200 flex flex-col items-center">
            {/* Profile Image */}
            <div className="flex items-center space-x-4">
              {session?.user?.image ? (
                <div className="relative w-[60px] h-[60px] rounded-full overflow-hidden">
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
                    {session?.user?.name?.[0] || session?.user?.email?.[0]}
                  </span>
                </div>
              )}
            </div>

            <p className="text-lg font-medium text-gray-700 p-2 items-center">
              {session?.user?.name}
            </p>

            {/* Toggle View Buttons - Only show both if userType is null */}
            <div className='bg-gray-200 flex space-x-6 p-1 rounded-full'>
              {(!userType || isModel) && (
                <button 
                  className={`px-3 py-2 ${
                    selectedView === 'Model' 
                      ? 'bg-white rounded-full text-green-500 font-bold' 
                      : ''
                  }`}
                  onClick={switchUser}
                  disabled={!canToggle}
                >
                  Model
                </button>
              )}
              {(!userType || isClient) && (
                <button 
                  className={`px-3 py-2 ${
                    selectedView === 'Client' 
                      ? 'bg-white rounded-full text-green-500 font-bold' 
                      : ''
                  }`}
                  onClick={switchUser}
                  disabled={!canToggle}
                >
                  Client
                </button>
              )}
            </div>

            {/* Registration Buttons */}
            <div className='py-2 w-full'>
              {selectedView === 'Model' && (
                <div className='flex flex-col space-y-4 py-4'>
                  <button 
                    className={`p-2 ${isModel ? 'bg-green-200 text-green-700' : 'bg-violet-200 text-violet-700'} 
                      font-bold text-md rounded-lg px-4 flex justify-evenly items-center`}
                    onClick={() => !isModel && Router.push('/register/model')}
                    disabled={isModel}
                  >
                    Model Registration
                    {isModel && <FaCheck className="text-green-700" />}
                  </button>
                  <button 
                    onClick={()=>Router.push('/modelManager')}
                    className='p-2 bg-violet-200 text-violet-700 font-bold text-md rounded-lg px-4'>
                    Model Manager
                  </button>
                </div>
              )}

              {selectedView === 'Client' && (
                <div className='flex flex-col space-y-4 py-4'>
                  <button 
                    className={`p-2 ${isClient ? 'bg-green-200 text-green-700' : 'bg-violet-200 text-violet-700'} 
                      font-bold text-md rounded-lg px-4 flex justify-evenly items-center`}
                    onClick={() => !isClient && Router.push('/register/client')}
                    disabled={isClient}
                  >
                    Client Registration
                    {isClient && <FaCheck className="text-green-700" />}
                  </button>
                  <button 
                    onClick={()=>Router.push('/clientManager')}
                    className='p-2 bg-violet-200 text-violet-700 font-bold text-md rounded-lg px-4'>
                    Client Manager
                  </button>
                </div>
              )}
            </div>
          </div>
          
          {/* Menu Items */}
          <div className="py-1">
            <a
<<<<<<< HEAD
              href="/profile"
=======
              href="/profile/client"
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              <svg
                className="w-4 h-4 mr-3 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              Your Profile
            </a>

            <a
              href="/settings"
              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              <svg
                className="w-4 h-4 mr-3 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Settings
            </a>

            <div className="border-t border-gray-200 mt-1">
              <button
                onClick={() => signOut({
                  callbackUrl: '/auth/login'
                })}
                className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
              >
                <svg
                  className="w-4 h-4 mr-3 text-red-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfilePopup;