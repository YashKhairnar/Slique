'use client';
import { MessageList } from "../UIComponents/messageList";
import { MessageDetail } from "../UIComponents/message-details";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { MessageSquare, Loader2, User, Users, Settings, AlertCircle } from "lucide-react";

export default function MessagePage() {  const { data: session, status: sessionStatus } = useSession();
  const userId = session?.user?.id;
  const [conversations, setConversations] = useState<any[]>([]);
  const [activeConvo, setActiveConvo] = useState<any>(null);
  const [userType, setUserType] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showMobileList, setShowMobileList] = useState<boolean>(true);
  
  // Get all the conversations for the user
  useEffect(() => {
    const getConvos = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        if (!userId) return;
        
        const res = await fetch(`/api/conversation?userId=${userId}`);
        
        if (!res.ok) {
          throw new Error(`Failed to fetch conversations: ${res.statusText}`);
        }
        
        const { conversations, userType } = await res.json();
        
        setConversations(conversations || []);
        setUserType(userType?.type);
        
        // Auto-select first conversation on mobile if available
        if (conversations?.length > 0 && window.innerWidth < 768 && !activeConvo) {
          setActiveConvo(conversations[0]);
        }
        
      } catch (error) {
        console.error("Could not fetch conversations:", error);
        setError("Failed to load conversations. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    if (sessionStatus === "authenticated") {
      getConvos();
    }
  }, [userId, sessionStatus]);

  // Function to handle creating a new conversation
  const handleNewConversation = async () => {
    // Implementation for creating a new conversation would go here
    // This is a placeholder for the functionality
    console.log("Create new conversation");
  };

  if (sessionStatus === "loading") {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-10 w-10 mx-auto text-violet-500 animate-spin mb-4" />
          <p className="text-gray-600">Loading your messages...</p>
        </div>
      </div>
    );
  }

  if (sessionStatus === "unauthenticated") {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
          <AlertCircle className="h-12 w-12 mx-auto text-red-500 mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Authentication Required</h2>
          <p className="text-gray-600 mb-4">Please sign in to access your messages.</p>
          <a 
            href="/api/auth/signin" 
            className="inline-block bg-violet-500 hover:bg-violet-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Sign In
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-screen flex flex-col bg-gray-50">
      {/* Main Content */}      <div className="flex flex-1 overflow-hidden">
        {/* Left side - Conversation list - Hidden on mobile when a conversation is active */}
        <div className={`w-full md:w-80 flex-shrink-0 ${activeConvo ? 'hidden md:block' : 'block'}`}>
          {isLoading ? (
            <div className="h-full flex items-center justify-center">
              <Loader2 className="h-8 w-8 text-violet-500 animate-spin" />
            </div>
          ) : error ? (
            <div className="h-full flex items-center justify-center p-4">
              <div className="text-center">
                <AlertCircle className="h-12 w-12 mx-auto text-red-500 mb-2" />
                <p className="text-red-500 mb-2">{error}</p>
                <button 
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 bg-violet-500 text-white rounded-lg hover:bg-violet-600 transition-colors"
                >
                  Retry
                </button>
              </div>
            </div>
          ) : (            <MessageList 
              conversations={conversations} 
              userType={userType} 
              setActiveConvo={setActiveConvo}
              showMobileList={showMobileList}
              setShowMobileList={setShowMobileList}
            />
          )}
        </div>
        
        {/* Right side - Message details - Shows on mobile only when a conversation is active */}
        <div className={`${activeConvo ? 'block' : 'hidden md:block'} flex-1 h-full bg-gray-100`}>
          {activeConvo ? (
            <>              {/* Mobile back button */}              <div className="md:hidden bg-violet-600 text-white p-2 flex items-center shadow-md">
                <button 
                  onClick={() => {
                    setActiveConvo(null);
                    setShowMobileList(true);
                  }}
                  className="p-2 hover:bg-violet-700 rounded-full transition-colors flex items-center justify-center"
                  aria-label="Back to conversations"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-arrow-left">
                    <line x1="19" y1="12" x2="5" y2="12"></line>
                    <polyline points="12 19 5 12 12 5"></polyline>
                  </svg>
                </button><div className="ml-2 font-medium truncate">
                  {/* Display contact name safely */}
                  {activeConvo && (
                    <span>
                      {userType === 'client' 
                        ? (activeConvo.model?.basicInfo ? 
                            `${activeConvo.model.basicInfo.firstname || ''} ${activeConvo.model.basicInfo.lastname || ''}` 
                            : 'Model')
                        : (activeConvo.client?.name || 'Client')
                      }
                    </span>
                  )}
                </div>
              </div>              <div className="flex-1 h-[calc(100%-48px)] relative">
                <div className="md:hidden absolute top-2 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-60 text-white text-xs px-3 py-1 rounded-full z-10 pointer-events-none opacity-80">
                  Tap ← to go back
                </div>
                <MessageDetail convo={activeConvo} userType={userType} />
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6">
              <div className="bg-white p-8 rounded-xl shadow-sm max-w-md">
                <div className="bg-violet-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="h-8 w-8 text-violet-500" />
                </div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">Welcome to Messages</h2>
                <p className="text-gray-500 mb-6">
                  Select a conversation from the list to start chatting.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}