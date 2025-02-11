import { useState, useCallback } from 'react';
import EditJobPostingModal from '@/app/UIComponents/EditJobPosting';
import { Button } from "@/components/ui/button";

interface JobPosting {
  id: number;
  category: string;
  title: string;
  producer: string;
  projectTitle: string;
  role: string;
  gender: string;
  level: string;
  username: string;
  date: string;
  isActive: boolean;
  applicantCount: number;
}

const initialPosts: JobPosting[] = [
  {
    id: 1,
    category: 'Movie',
    title: 'Recruitment of new actors',
    producer: 'Korean Movies',
    projectTitle: 'A New Beginning',
    role: 'Hero',
    gender: 'Male',
    level: 'Amateur',
    username: 'director_kim',
    date: '2024-12-01',
    isActive: true,
    applicantCount: 15,
  },
  {
    id: 2,
    category: 'Drama',
    title: 'Supporting Actor Casting',
    producer: 'KBS',
    projectTitle: 'Crash Landing in Love',
    role: 'A Friend',
    gender: 'Female',
    level: 'Career',
    username: 'pd_lee',
    date: '2024-12-02',
    isActive: false,
    applicantCount: 8,
  },
  {
    id: 3,
    category: 'Advertisement',
    title: 'Teenage Model for Commercial',
    producer: 'Youth Planning',
    projectTitle: 'Summer Drink Commercial',
    role: 'Student',
    gender: 'Irrelevant',
    level: 'Amateur',
    username: 'ad_manager',
    date: '2024-12-03',
    isActive: true,
    applicantCount: 25,
  },
  {
    id: 4,
    category: 'Movie',
    title: 'Direct Model Request',
    producer: 'Movie Production',
    projectTitle: 'New Project',
    role: 'Lead Actor',
    gender: 'Irrelevant',
    level: 'Experienced',
    username: 'director_lee',
    date: '2024-12-04',
    isActive: true,
    applicantCount: 20,
  }
];

interface MiscellaneousPostProps {
  onViewApplicants: (jobId: number) => void;
}

export default function MiscellaneousPost({ onViewApplicants }: MiscellaneousPostProps) {
  const [posts, setPosts] = useState<JobPosting[]>(initialPosts);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<JobPosting | null>(null);

  const handlePostToggle = useCallback((id: number, isActive: boolean) => {
    setPosts(posts.map(post =>
      post.id === id ? { ...post, isActive: !isActive } : post
    ));
  }, [posts]);

  const handleEditClick = useCallback((post: JobPosting) => {
    setSelectedPost(post);
    setIsEditModalOpen(true);
  }, []);

  const handleSave = useCallback((updatedPost: JobPosting) => {
    setPosts(posts.map(post =>
      post.id === updatedPost.id ? updatedPost : post
    ));
  }, [posts]);

  return (
    <div className="px-6  py-4">
      <h2 className="text-2xl font-bold mb-4"> Miscellaneous Posts </h2>
      <div className="overflow-x-auto rounded-md border">
        <table className="min-w-full border border-gray-200 bg-white">
          <thead className="bg-white">
            <tr className='hover:bg-gray-50'>
              {[
                "Category",
                "Title",
                "Producer",
                "Project Title",
                "Role",
                "Gender",
                "Level",
                "User",
                "Date",
                "Actions",
                "Modification",
                "Applicants"
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-4 py-2 text-left text-sm font-medium text-gray-700"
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
                <td className="px-4 py-2">
                  <span
                    className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                      post.category === "Movie"
                        ? "bg-black text-white"
                        : post.category === "Drama"
                        ? "bg-black text-white"
                        : "bg-black text-white"
                    }`}
                  >
                    {post.category}
                  </span>
                </td>
                <td className="px-4 py-2 text-sm">{post.title}</td>
                <td className="px-4 py-2 text-sm">{post.producer}</td>
                <td className="px-4 py-2 text-sm">{post.projectTitle}</td>
                <td className="px-4 py-2 text-sm">{post.role}</td>
                <td className="px-4 py-2 text-sm">{post.gender}</td>
                <td className="px-4 py-2 text-sm">{post.level}</td>
                <td className="px-4 py-2 text-sm">{post.username}</td>
                <td className="px-4 py-2 text-sm">{post.date}</td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => handlePostToggle(post.id, post.isActive)}
                    className={`px-4 py-1 rounded-md text-xs font-semibold ${
                      post.isActive ? "bg-green-500 text-white" : "bg-gray-400 text-white"
                    }`}
                  >
                    {post.isActive ? "ON" : "OFF"}
                  </button>
                </td>
                <td className="px-4 py-2">
                  <Button className='hover:bg-gray-200' variant="outline" size="sm" onClick={() => handleEditClick(post)}>
                    Modify
                  </Button>
                </td>
                <td className="px-4 py-2 text-blue-600 hover:underline">
                  <Button
                    variant="link"
                    onClick={() => onViewApplicants(post.id)}
                  >
                    {post.applicantCount}
                  </Button>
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
