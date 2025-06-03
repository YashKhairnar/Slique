'use client'
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const ProfileCard = ({ model, modelId }) => {
  const router = useRouter()

  return (
    <div className="bg-zinc-200 rounded-lg p-6 flex w-full gap-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="w-1/5">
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

      <div className="w-3/5">
        <div className="bg-gray-800 text-white rounded-lg p-6 h-full">
          <div className="grid grid-cols-3 gap-4">
            {Object.entries(model.modelInfo).map(([key, value]) => (
              key!=="tattooDescription" && key!=='categories' ? <div key={key}>
                <p className="text-lg text-gray-400 capitalize">{key}</p>
                <p className='text-md text-white'>{value}</p>
              </div>: null
            ))}
          </div>
        </div>
      </div>

      <div className="w-1/5 space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-semibold">{model.basicInfo.firstname} {model.basicInfo.lastname}</h3>
        </div>
        <button
         onClick={()=>router.push(`/models/${modelId}`)}
         className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 h-10 w-full bg-primary hover:bg-violet-500 text-white">
          View Profile
        </button>
        <div className="flex items-center gap-2">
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
            className="h-4 w-4 text-gray-500"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span className="text-sm text-gray-500">{model.basicInfo.location.city}, {model.basicInfo.location.country}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">Hires</span>
          <span className="font-medium">{model.Hires} times</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">Review</span>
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
              className="h-4 w-4 fill-yellow-400 text-yellow-400"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <span className="font-medium">{model.Hires}</span>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">Modeling experience</span>
          <span className="font-medium">{model.basicInfo.yoe} years</span>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;