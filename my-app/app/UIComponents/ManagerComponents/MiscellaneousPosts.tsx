import { useState, useCallback } from 'react';
import EditJobPostingModal from '@/app/UIComponents/ManagerComponents/EditJobPosting';
import { RiEdit2Line } from "react-icons/ri";
import {format} from 'date-fns'


export default function MiscellaneousPost({jobs,onViewApplicants}) {
  
  const [posts, setPosts] = useState(jobs);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  
  const handlePostToggle = useCallback((id: number, isActive: boolean) => {
    setPosts(posts.map(post =>
      post.id === id ? { ...post, isActive: !isActive } : post
    ));
  }, [posts]);

  const handleEditClick = useCallback((post) => {
    setSelectedPost(post);
    setIsEditModalOpen(true);
  }, []);

  const handleSave = useCallback((updatedPost) => {
    setPosts(posts.map(post =>
      post.id === updatedPost.id ? updatedPost : post
    ));
  }, [posts]);

  return (
    <div className="px-6  py-4">
      <h2 className="text-2xl font-bold mb-4"> Job posts created by you </h2>
      <div className="overflow-x-auto rounded-md border">
        <table className="min-w-full border border-gray-200 bg-white">
          <thead className="bg-white">
            <tr className='bg-gray-200'>
              {[
                "Category",
                "Title",
                "Gender",
                "Experience Level",
                "Posted On",
                "Actions",
                "Edit Post",
                "Applicants"
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-4 py-2 text-left text-lg font-medium text-black"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {posts.map((post) => (
              <tr 
              key={post.id} 
              className="border-b bg-white border-t-1 border-gray-300 hover:bg-gray-50 ">
                {/* category cell */}
                <td className="px-4 py-2">
                  <span className='inline-block px-3 py-1 text-sm bg-black text-white font-semibold rounded-full'>
                    {post.contentType}
                  </span>
                </td>
                <td className="px-4 py-2 text-md">{post.title}</td>
                <td className="px-4 py-2 text-md">{post.gender}</td>
                <td className="px-4 py-2 text-md">{post.experience}</td>
                <td className="px-4 py-2 text-md">{format(new Date(post.createdAt), 'dd/MM/yyyy')}</td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => handlePostToggle(post.id, post.isActive)}
                    className={`px-4 py-1 rounded-md text-md font-semibold ${
                      post.isActive ? "bg-green-500 text-white" : "bg-gray-400 text-white"
                    }`}
                  >
                    {post.isActive ? "ON" : "OFF"}
                  </button>
                </td>

                <td className="px-4 py-2">
                  <button 
                    className='flex space-x-2 justify-center items-center hover:bg-gray-200'
                    onClick={() => handleEditClick(post)}
                  >
                    <span className='text-md'>Edit</span> 
                    <RiEdit2Line />
                  </button>
                </td>

                <td className="px-4 py-2 text-blue-600 hover:underline">
                  <button
                    onClick={() => onViewApplicants(post.id)}
                  >
                    {post.applicants.length}
                  </button>
                </td>

              </tr>

            ))}
          </tbody>
        </table>
      </div>

      <EditJobPostingModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSave}
        post={selectedPost}
      />
    </div>
  );
}
