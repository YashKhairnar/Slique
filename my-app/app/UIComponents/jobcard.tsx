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
      <div className="w-100 m-4 p-4">
        {/* Title and description */}
        <div className="w-full flex flex-col justify-between items-start">
          <div className="mb-2 border rounded-xl bg-gray-400 p-2">{post.category}</div>
          <div className="text-xl font-bold">{post.title}</div>
          <span className="text-sm text-gray-500">{post.date}</span>
        </div>
      </div>
    );
  }
  