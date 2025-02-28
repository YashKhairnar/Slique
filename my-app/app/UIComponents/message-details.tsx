"use client"
import { MoreHorizontal, Video, Phone, Send, Paperclip, Smile } from 'lucide-react'
import Image from "next/image"
import { useEffect, useState } from 'react'


export function MessageDetail({convo}) {
  const messages = convo.messages

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3 h-12">
          <div className="w-10 h-10 rounded-full bg-gray-200 relative overflow-hidden">
            <Image
              src={convo.userB.image}
              alt=""
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-semibold">{convo.userB.name}</h2>
          </div>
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

      {/* message display */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div key={message.id}>
            {message.date && (
              <div className="text-center text-sm text-gray-500 my-4">
                {message.date}
              </div>
            )}
            <div
              className={`flex ${
                message.sender === "jackie park" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[70%] ${
                  message.sender === "jackie park"
                    ? "bg-purple-600 text-white"
                    : "bg-gray-100"
                } rounded-lg p-3`}
              >
                <p className="whitespace-pre-line">{message.content}</p>
                <div
                  className={`text-xs mt-1 ${
                    message.sender === "jackie park"
                      ? "text-purple-200"
                      : "text-gray-500"
                  }`}
                >
                  {message.time}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>


     {/* text input  */}
     <div className="p-4 border-t bg-white">
      <div className="flex items-center gap-2">
        <button aria-label="Attach file" className="p-2 rounded-full hover:bg-gray-100">
          <Paperclip className="h-5 w-5 text-gray-500" />
        </button>
        <input
          placeholder="Send a message..."
          className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button aria-label="Add emoji" className="p-2 rounded-full hover:bg-gray-100">
          <Smile className="h-5 w-5 text-gray-500" />
        </button>
        <button aria-label="Send message" className="p-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white">
          <Send className="h-5 w-5" />
        </button>
      </div>
     </div>
     
    </div>
  )
}

