'use client';

import { Search } from 'lucide-react';
import Image from 'next/image';

export function MessageList({conversations}) {
  return (
    <div className="h-screen border-r">
      {/* Header */}
      <div className="p-4 border-b bg-white">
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
      <div className="h-[calc(100vh-13rem)] overflow-y-auto bg-gray-50">
        {conversations.map((convo,index) => (
          <div
            key={index}
            className={`p-4 cursor-pointer transition-colors`}
          >
            <div className="flex gap-3 items-center">
              {/* Profile Picture */}
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-200 relative overflow-hidden">
                <Image
                  src="/placeholder.svg"
                  alt={`Profile picture of ${convo.id}`}
                  layout="fill"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}