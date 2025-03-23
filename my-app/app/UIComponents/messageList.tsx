'use client';

import { Search } from 'lucide-react';
import Image from 'next/image';

<<<<<<< HEAD
const conversations = [
  {
    id: 1,
    name: 'Vivek Shah',
    title: 'Model Request',
    lastMessage: 'Thank you for your message',
    time: 'Yesterday',
    isActive: true,
  },
  {
    id: 2,
    name: 'Waheed Amir',
    title: 'Model Request',
    lastMessage: 'Hi Jackie Park, thank you',
    time: 'Yesterday',
    isActive: false,
  },
  {
    id: 3,
    name: 'Abdulkarim G',
    title: 'Model Request',
    lastMessage: 'Ok Jackie, thank you',
    time: 'Yesterday',
    isActive: false,
  },
];

export function MessageList() {
  return (
    <div className="h-screen border-r">
      {/* Header */}
      <div className="p-4 border-b bg-white">
        <h1 className="text-2xl font-semibold mb-4">Messages</h1>
=======
export function MessageList({ conversations, userType, setActiveConvo }) {
  return (
    <div className=" h-screen border-r bg-white">
      {/* Header */}
      <div className="sticky top-0 z-10 p-4 border-b bg-gray-100">
        <h1 className="text-2xl font-semibold mb-4">Conversations</h1>
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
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
<<<<<<< HEAD
      <div className="h-[calc(100vh-13rem)] overflow-y-auto bg-gray-50">
        {conversations.map(({ id, name, title, lastMessage, time, isActive }) => (
          <div
            key={id}
            className={`p-4 cursor-pointer transition-colors ${
              isActive ? 'bg-blue-100' : 'hover:bg-gray-100'
            }`}
=======
      <div className="h-[calc(100vh-8rem)] overflow-y-auto bg-gray-50">
        {conversations.map((convo, index) => (
          <div
            key={index}
            className="p-4 cursor-pointer transition-colors hover:bg-blue-50 border-b"
            onClick={()=>{
              setActiveConvo(convo)
              
            }}
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
          >
            <div className="flex gap-3 items-center">
              {/* Profile Picture */}
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-200 relative overflow-hidden">
<<<<<<< HEAD
                <Image
                  src="/placeholder.svg"
                  alt={`Profile picture of ${name}`}
                  layout="fill"
                  className="object-cover"
                />
              </div>
              {/* Message Details */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-medium truncate">{name}</h3>
                  <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                    {time}
                  </span>
                </div>
                <p className="text-sm text-gray-600 truncate">{title}</p>
                <p className="text-sm text-gray-500 truncate">{lastMessage}</p>
=======
                <Image src={ userType=='model' ? (convo.userA.image||'/imgs/default_pfp.png') : (convo.userB.image || '/imgs/default_pfp.png')} alt="pfp" fill className="object-cover" />
              </div>
              <div>
                <p className="font-semibold">{userType=='model' ? convo.userA.name : convo.userB.name}</p>
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}