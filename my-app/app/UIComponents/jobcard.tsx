import Link from "next/link";
import { format } from 'date-fns';
import { FaRegClock } from "react-icons/fa6";
import { formatDistanceToNow } from 'date-fns';

<<<<<<< HEAD
export default function JobCard({ post }) {
=======
export default function JobCard({ post,userType }) {
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  return (
    <div className="w-4/5 mx-auto my-6">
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
          <h2 className="text-3xl font-semibold mt-2">{post.title}</h2>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-black mb-4 flex items-center text-lg">
            {post.description}
          </p>
          <p className="text-gray-800 mb-4 flex items-center">
            Budget : {post.budget.toLocaleString()} Won
          </p>
          <p className="text-gray-800 flex items-center">
            
          </p>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-100 flex justify-end items-center">
          <Link href={{
            pathname :'/jobDescription',
            query : {id : post.id}
          }}>
            <button className="px-6 py-2 rounded-lg bg-blue-500 text-white font-bold transition-all hover:bg-blue-600">
<<<<<<< HEAD
              Register your interest
=======
              {userType=='model' ? "Register your interest" : "View details" }
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}