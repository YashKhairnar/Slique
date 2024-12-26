'use client'
type CastingPost = {
  id: number;
  category: string;
  title: string;
  date: string;
  producer: string;
  projectTitle: string;
  role: string;
  gender: string;
  level: string;
  username: string;
  isInterested?: boolean;
};

type JobCardProps = {
  post: CastingPost;
};

export default function JobCard({ post }: JobCardProps) {
  return (
    <div className="w-100 max-w-100 m-4">
      <div className="border rounded-lg shadow-lg bg-white overflow-hidden">
        {/* Header */}
        <div className="bg-[#6C4E31] text-white px-6 py-4">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#D8C4B6] text-black text-sm px-3 py-1">{post.category}</span>
            <span className="text-sm">{post.date}</span>
          </div>
          <h2 className="text-2xl font-semibold mt-2">{post.title}</h2>
        </div>

        {/* Content */}
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Left Column */}
          <div>
            <p className="text-gray-600">
              <strong>Produced by:</strong> {post.producer}
            </p>
            <p className="text-gray-600">
              <strong>Title:</strong> {post.projectTitle}
            </p>
            <p className="text-gray-600">
              <strong>Cast:</strong> {post.role}
            </p>
          </div>

          {/* Right Column */}
          <div>
            <p className="text-gray-600">
              <strong>Gender:</strong> {post.gender}
            </p>
            <p className="text-gray-600">
              <strong>Level:</strong> {post.level}
            </p>
            <p className="text-gray-600">
              <strong>User:</strong> {post.username}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-gray-50 flex justify-end items-center">
          <button
            className="px-6 py-2 rounded-lg bg-[#543310] font-bold text-white transition-all"
            onClick={() => console.log("Interested button clicked")}
          >
            Register you interest
          </button>
        </div>
      </div>
    </div>
  );
}
