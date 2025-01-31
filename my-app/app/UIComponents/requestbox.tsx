'use client'
import LikeButton from "./likebutton";

export default function ReqBox({enhancedModelDetails,modelId}) {
  const scrollToForm = () => {
    document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col w-2/6 h-[300px] p-4 m-4 justify-center rounded-lg border border-gray-300 shadow-lg bg-white">
      <div className="flex flex-col justify-start border rounded-md p-4 bg-gray-50">
        <span className="text-2xl text-black font-bold mb-4">Like or DM the model for proposing your contract</span>
        <div className="flex w-full justify-around space-x-2 mb-4">
          <LikeButton modelId={modelId}/>
          <button onClick={scrollToForm} className="border rounded-md px-4 py-2 bg-[#82E0D4] hover:bg-[#6BC4B8] text-white w-5/6 transition-colors duration-200">
            Message
          </button>
        </div>
        <span className="text-gray-600">Expert responds within 5 mins on average</span>
      </div>
      <div className="flex justify-between mt-4">
        <div className="text-center">
          <div className="text-lg font-bold">46</div>
          <div className="text-sm text-gray-600">Hires</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold flex items-center justify-center">
            <span className="text-yellow-400 mr-1">★</span>
            5.0 <span className="text-sm text-gray-500 ml-1">(46)</span>
          </div>
          <div className="text-sm text-gray-600">Reviews</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold">5 years</div>
          <div className="text-sm text-gray-600">Model Experience</div>
        </div>
      </div>
    </div>
  );
}