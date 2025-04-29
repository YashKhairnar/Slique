'use client';
import { Search } from 'lucide-react';
import Image from 'next/image';

export function MessageList({ conversations, userType, setActiveConvo }) {
  return (
    <div className=" h-screen border-r bg-white">
      {/* Header */}
      <div className="sticky top-0 z-10 p-4 border-b bg-gray-100">
        <h1 className="text-2xl font-semibold mb-4">Conversations</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search"
            aria-label="Search messages"
          />
        </div>
      </div>

      {/* Conversation List */}
      <div className="h-[calc(100vh-8rem)] overflow-y-auto bg-gray-50">
        {conversations.map((convo, index) => (
          <div
            key={index}
            className="p-4 cursor-pointer transition-colors hover:bg-blue-50 border-b"
            onClick={()=>{
              setActiveConvo(convo) 
            }}
          >
            <div className="flex gap-3 items-center">
              {/* Profile Picture */}
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-200 relative overflow-hidden">
                <Image src={ userType=='model' ? (convo.userA.image||'https://img.icons8.com/material-outlined/24/user--v1.png') : (convo.userB.image || 'https://img.icons8.com/material-outlined/24/user--v1.png')} alt="pfp" fill className="object-contain" />
              </div>
              <div>
                <p className="font-semibold">{userType=='model' ? convo.userA.name || convo.userA.email : convo.userB.name || convo.userB.email}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}