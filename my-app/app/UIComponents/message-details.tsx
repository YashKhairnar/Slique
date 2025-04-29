"use client";
import {
  MoreHorizontal,
  Video,
  Phone,
  Send,
  Paperclip,
  Smile,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { pusherClient } from "@/lib/pusher"; // Make sure this is configured properly

export function MessageDetail({ convo, userType }) {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const { data: session } = useSession();
  const senderId = session?.user?.id;
  const receiverId = userType === "client" ? convo.userB.id : convo.userA.id;
  const conversationId = String(convo.id); // ensure it's a string for Pusher

  // Fetch message history
  const fetchMsgHistory = async () => {
    try {
      const res = await fetch(`/api/fetchConvoMessages/${conversationId}`);
      if (!res.ok) throw new Error("Failed to fetch messages");

      const body = await res.json();
      const msgs = body["array of messages"]; // Ensure API returns key correctly
      setMessages(msgs);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  // Connect to Pusher
  useEffect(() => {
    const channel = pusherClient.subscribe(conversationId);
    fetchMsgHistory();

    // Listen for new messages
    channel.bind("message", (msg)=>{
      setMessages( prev => [...prev,msg]);
      setMessage("")
    });
  
    return () => {
      channel.unbind("message");
      pusherClient.unsubscribe(conversationId);
    };
  }, [conversationId]);

  // Send message
  const sendMessage = async () => {
    if (!message.trim()) return;

    const textMessage = {
      senderId,
      receiverId,
      content: message,
      conversationId,
    };

    try {
      const res = await fetch("/api/sendMessage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(textMessage),
      });

      if (!res.ok) throw new Error("Failed to send message");

      const body = await res.json();
      // if(body.message==="Successfull"){
      //   setMessage("")
      // }
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3 h-12">
          <div className="w-10 h-10 rounded-full bg-gray-200 relative overflow-hidden">
            <Image
              src={
                userType === "model"
                  ? convo.userA.image ||
                    "https://img.icons8.com/material-outlined/24/user--v1.png"
                  : convo.userB.image ||
                    "https://img.icons8.com/material-outlined/24/user--v1.png"
              }
              alt="pfp"
              fill
              className="object-cover"
            />
          </div>
          <h2 className="font-semibold">
            {userType === "model" ? convo.userA.name : convo.userB.name}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button>
            <Video className="h-5 w-5" />
          </button>
          <button>
            <Phone className="h-5 w-5" />
          </button>
          <button>
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.senderId === senderId ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`flex flex-col max-w-[70%] p-3 rounded-lg ${
                msg.senderId === senderId
                  ? "bg-violet-500 text-white"
                  : "bg-gray-200"
              }`}
            >
              <p className="whitespace-pre-line text-lg">{msg.content}</p>
              <div className="flex justify-end gap-2 text-black text-sm">
                {msg.senderId === senderId && (
                  <p>{msg.read === false ? "delivered" : "read"}</p>
                )}
                <p>
                  {new Date(msg.createdAt).toLocaleString("en-US", {
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 border-t bg-white">
        <div className="flex items-center gap-2">
          <button
            aria-label="Attach file"
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <Paperclip className="h-5 w-5 text-gray-500" />
          </button>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Send a message..."
            className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            aria-label="Add emoji"
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <Smile className="h-5 w-5 text-gray-500" />
          </button>
          <button
            onClick={sendMessage}
            aria-label="Send message"
            className="p-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
