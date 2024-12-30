'use client'
import React, { useState } from 'react';
import { X, Paperclip, Smile, Send } from 'lucide-react';

const QuestionBox = () => {
  const [message, setMessage] = useState('');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50"/>
      {/* Modal */}
      <div className="relative w-full max-w-lg bg-white rounded-lg shadow-xl mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Management</h2>
          <button 
            className="p-1 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5"/>
          </button>
        </div>

        {/* Chat Content */}
        <div className="h-96 overflow-y-auto p-4">
          <div className="flex gap-3 mb-4">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0"/>
            <div>
              <div className="bg-gray-100 rounded-2xl p-3">
                <p>Hello! What can I help you with?</p>
              </div>
              <span className="text-sm text-gray-500 mt-1">2:30 pm</span>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Please enter the message..."
              className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Paperclip className="w-5 h-5 text-gray-500" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Smile className="w-5 h-5 text-gray-500" />
            </button>
            <button className="p-2 bg-blue-500 hover:bg-blue-600 rounded-full">
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionBox;