"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MoreHorizontal, Video, Phone, Send, Paperclip, Smile } from 'lucide-react'
import Image from "next/image"

const messages = [
  {
    id: 1,
    sender: "Vivek Shah",
    content: "Hi @jackie park",
    time: "9:23 PM",
    date: "Tuesday, Dec 17",
  },
  {
    id: 2,
    sender: "Vivek Shah",
    content: "Are you there?",
    time: "9:23 PM",
  },
  {
    id: 3,
    sender: "Vivek Shah",
    content: "Hi @jackie park",
    time: "4:56 PM",
  },
  {
    id: 4,
    sender: "Vivek Shah",
    content: "Did you get a chance to look at my earlier message?",
    time: "4:56 PM",
    date: "Friday, Dec 20",
  },
  {
    id: 5,
    sender: "jackie park",
    content: "Hello, sorry for the late reply. I was in process with the other people. I hope We will have another opportunies. have a good day.",
    time: "11:13 AM",
  },
  {
    id: 6,
    sender: "Vivek Shah",
    content: "Thank you for your message and for letting me know. I completely understand, and I appreciate you considering us for the opportunity.\n\nI hope the current process goes well, and I would be delighted to collaborate with you on any future opportunities. Please feel free to reach out if there's anything we can assist you with down the line.\n\nWishing you a great day ahead!\n\nBest regards,\nVivek",
    time: "2:20 PM",
  },
]

export function MessageDetail() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-200 relative overflow-hidden">
            <Image
              src="/placeholder.svg"
              alt="Vivek Shah"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-semibold">Vivek Shah -Model</h2>
            <p className="text-sm text-gray-600">
              Google playstore shooting. 
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Video className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Phone className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </div>
      </div>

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

      <div className="p-4 border-t">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Paperclip className="h-5 w-5" />
          </Button>
          <Input
            placeholder="Send a message..."
            className="flex-1"
          />
          <Button variant="ghost" size="icon">
            <Smile className="h-5 w-5" />
          </Button>
          <Button size="icon">
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}

