'use client'
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface ModelInfo {
  basicInfo: {
    firstname: string;
    lastname: string;
    location: {
      city: string;
      country: string;
    };
    yoe: number;
  };
  modelInfo: Record<string, any>;
  mediaInfo: {
    mainImage: string;
  };
  Hires: number;
}

interface ProfileCardProps {
  model: ModelInfo;
  modelId: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ model, modelId }) => {
  const router = useRouter()

  return (
    <div className="bg-zinc-200 rounded-lg p-3 md:p-6 flex w-full gap-2 md:gap-6 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
      {/* Image section - larger on mobile */}
      <div className="w-2/5 md:w-1/5 min-w-[100px] md:min-w-[70px]">
        <div className="relative rounded-lg overflow-hidden">
          <Image
            alt={model.basicInfo.firstname}
            src={model.mediaInfo.mainImage}
            layout="responsive"
            width={100}
            height={150}
            className="object-cover"
          />
        </div>
      </div>
      
      {/* Model info grid - hidden on mobile */}
      <div className="hidden md:block md:w-3/5">
        <div className="bg-gray-800 text-white rounded-lg p-6 h-full">
          <div className="grid grid-cols-3 gap-4">
            {Object.entries(model.modelInfo).map(([key, value]) => (
              key !== "tattooDescription" && key !== 'categories' ? 
              <div key={key}>
                <p className="text-lg text-gray-400 capitalize">{key}</p>
                <p className='text-md text-white'>{String(value)}</p>
              </div> : null
            ))}
          </div>
        </div>
      </div>

      {/* Model details section - expanded on mobile */}
      <div className="w-3/5 md:w-1/5 min-w-[100px] space-y-2 md:space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-base md:text-2xl font-semibold truncate md:whitespace-normal">{model.basicInfo.firstname} {model.basicInfo.lastname}</h3>
        </div>
        
        <button
         onClick={()=>router.push(`/models/${modelId}`)}
         className="inline-flex items-center justify-center gap-1 md:gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 h-8 md:h-10 w-full bg-primary hover:bg-violet-500 text-white">
          View Profile
        </button>
        
        <div className="flex items-center gap-1 md:gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="flex-shrink-0 h-3 w-3 md:h-4 md:w-4 text-gray-500"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span className="text-xs md:text-sm text-gray-500 truncate md:whitespace-normal">{model.basicInfo.location.city}, {model.basicInfo.location.country}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-xs md:text-sm text-gray-500">Hires</span>
          <span className="text-xs md:text-sm font-medium">{model.Hires} times</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-xs md:text-sm text-gray-500">Review</span>
          <div className="flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3 w-3 md:h-4 md:w-4 fill-yellow-400 text-yellow-400"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <span className="text-xs md:text-sm font-medium">{model.Hires}</span>
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-xs md:text-sm text-gray-500">Modeling exp.</span>
          <span className="text-xs md:text-sm font-medium">{model.basicInfo.yoe} years</span>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;