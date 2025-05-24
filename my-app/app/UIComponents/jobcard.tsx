'use client'

import { FaRegClock } from "react-icons/fa6";
import { formatDistanceToNow } from 'date-fns';
import { useRouter } from "next/navigation";

export default function JobCard({ post,userType }) {
  const router = useRouter()
  return (
    <div className="w-full my-6">
      <div className="border rounded-lg shadow-lg bg-white overflow-hidden hover:shadow-2xl transition-shadow duration-300">
        {/* Header */}
        <div className="bg-gray-800 text-white px-6 py-4">
          <div className="flex items-center justify-between">
            
            <span className={`rounded-full text-sm px-3 py-1 ${
              post.status === 'Open' ? 'bg-green-500' : post.status === 'Closed' ? 'bg-red-500' : 'bg-yellow-500'
            } text-white`}>
              {post.status}
            </span>

            <div className="flex justify-center items-center space-x-3">
              <FaRegClock/>
              <span className="text-lg text-gray-300">Posted {formatDistanceToNow(new Date(post.createdAt))} ago</span>
            </div>

          </div>
          <h2 className="text-2xl font-bold mt-2">{post.title}</h2>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-black mb-4 flex items-center text-lg font-light">
            {post.description.length > 100 ? post.description.slice(0, 100) + '...' : post.description}
          </p>

          <div className="flex items-center justify-between">
            <p className="text-gray-800 font-bold py-2 flex items-center">
              Budget : {post.budget.toLocaleString()} Won
            </p>

            <button onClick={()=>{
              router.push(`/jobDescription/${post.id}`)
            }}  className="px-4 py-2 rounded-lg bg-gray-200 text-black font-medium transition-all hover:bg-gray-400">
                {userType=='model' ? "Register your interest" : "View details" }
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}