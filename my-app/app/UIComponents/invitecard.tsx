'use client';
import Image from 'next/image';
import { useState } from 'react';
import { IoClose } from 'react-icons/io5';

export default function InviteModal() {
  const [message, setMessage] = useState(
    "Write an Invitation message..."
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
      {/* Modal Content */}
      <div className="bg-white max-w-md w-full rounded-lg shadow-lg p-6 relative">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Invite to Job
          </h2>
          <button
            className="text-gray-500 hover:text-gray-800 transition"
            aria-label="Close"
          >
            <IoClose size={24} />
          </button>
        </div>

        {/* User Info */}
        <div className="flex items-center space-x-4 mb-6">
          <Image
            src="https://via.placeholder.com/60" // Replace with actual image URL
            alt="Ulysis232"
            className="w-14 h-14 rounded-full object-cover border-2 border-black"
            width={40}
          />
          <div>
            <p className="text-yellow-600 font-bold">Eva</p>
            <p className="text-gray-600 text-sm">
              model quality 1 | model quality 2 | model quality 3
            </p>
          </div>
        </div>

        {/* Message */}
        <div className="mb-6">
          <label htmlFor="message" className="block text-gray-700 mb-2 font-medium">
            Message
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-800 focus:ring focus:ring-yellow-500 focus:outline-none resize-none"
          />
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center">
          <p className="text-gray-500 text-sm">
            You have <span className="text-yellow-600 font-semibold">16</span> invites left
          </p>
          <button className="bg-black text-white py-2 px-4 rounded-md hover:bg-yellow-600 transition">
            send invite
          </button>
        </div>
      </div>
    </div>
  );
}
