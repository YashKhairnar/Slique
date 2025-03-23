<<<<<<< HEAD
import { MessageList } from "../UIComponents/messageList";
import Navbar from "../UIComponents/navigation/Navbar";
import { MessageDetail } from "../UIComponents/message-details";
import { SessionProvider } from "next-auth/react";

export default function MessagePage() {
  return (
    <SessionProvider>
      <div className="h-screen flex flex-col">
        <Navbar />
        <div className="flex flex-1 overflow-hidden p-4">
          <div className="w-1/4 h-full border-r overflow-y-auto">
            <MessageList />
          </div>
          <div className="w-3/4 h-full overflow-y-auto">
            <MessageDetail />
          </div>
        </div>
      </div>
    </SessionProvider>
=======
'use client';
import { MessageList } from "../UIComponents/messageList";
import Navbar from "../UIComponents/navigation/Navbar";
import { MessageDetail } from "../UIComponents/message-details";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

export default function MessagePage() {
  const { data: session } = useSession();
  const userId = session?.user?.id;

  const [conversations, setConversations] = useState([]);
  const [activeConvo, setActiveConvo] = useState();
  const [userType, setType] = useState();

  useEffect(() => {
    const getConvos = async () => {
      try {
        const res = await fetch(`/api/conversation?userId=${userId}`);
        if (!res.ok) {
          throw new Error("Failed to fetch the conversations for the user");
        }

        const {conversations,userType} = await res.json();
        setConversations(conversations);
        setType(userType.type)
        // console.log(userType.type)
      } catch (error) {
        console.error("Could not fetch conversations:", error);
      }
    };
    if (userId) {
      getConvos();
    }
  }, [userId]);

  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <div className="w-1/4 h-full border-r overflow-y-auto">
          <MessageList conversations={conversations} userType={userType} setActiveConvo={setActiveConvo} />
        </div>
        <div className="w-3/4 h-full overflow-y-auto">
          {activeConvo ? (
            <MessageDetail convo={activeConvo} userType={userType} />
          ) : (
            <div className="text-center text-gray-500 flex items-center space-x-2">
              <img width="50" height="50" src="https://img.icons8.com/ios/50/speech-bubble-with-dots--v1.png" alt="speech-bubble-with-dots--v1" />
              <span>Select a conversation to view details</span>
            </div>
          )}
        </div>
      </div>
    </div>
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  );
}