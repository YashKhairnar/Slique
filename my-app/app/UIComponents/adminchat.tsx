'use client'

import { useState } from 'react'
import { Paperclip, Smile, Send, X } from 'lucide-react'

interface Message {
  id: number
  text: string
  timestamp: string
  isAdmin: boolean
}

interface AdminChatModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AdminChatModal({ isOpen, onClose }: AdminChatModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! How can I assist you today?",
      timestamp: "2:30 PM",
      isAdmin: true
    }
  ])
  const [newMessage, setNewMessage] = useState('')

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages(prev => [
        ...prev,
        {
          id: prev.length + 1,
          text: newMessage,
          timestamp: new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
          }),
          isAdmin: false
        }
      ])
      setNewMessage('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-lg w-full sm:max-w-[500px] p-4">
        <div className="flex items-center justify-between border-b pb-2 mb-4">
          <h2 className="text-xl font-semibold">Admin Chat</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 rounded-full p-2" aria-label="Close chat modal">
          <X size={20} />
          </button>
        </div>

        <div className="flex flex-col h-[500px]">
          <div className="overflow-auto flex-1 p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.isAdmin ? 'justify-start' : 'justify-end'}`}
              >
                {/* Profile Logo */}
                {message.isAdmin && (
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-white flex items-center justify-center">
                    
                  </div>
                )}
                <div
                  className={`rounded-lg p-3 max-w-[80%] ${
                    message.isAdmin
                      ? 'bg-gray-100 text-black'
                      : 'bg-blue-500 text-white'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
                <span className="text-xs text-gray-500 self-end">
                  {message.timestamp}
                </span>
                {/* Profile Logo for User */}
                {!message.isAdmin && (
                  <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">
                    
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <div className="flex items-center gap-2">
              <button className="h-9 w-9 shrink-0 text-gray-500 hover:text-gray-700">
                <Paperclip size={20} />
              </button>
              <input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 p-2 border rounded-md"
              />
              <button className="h-9 w-9 shrink-0 text-gray-500 hover:text-gray-700">
                <Smile size={20} />
              </button>
              <button
                onClick={handleSendMessage}
                className="h-9 w-9 shrink-0 bg-blue-500 text-white rounded-full flex items-center justify-center"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
