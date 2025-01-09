'use client'
import LikeButton from "./likebutton";

export default function ReqBox(){
    const scrollToForm = ()=>{
      document.getElementById('form')?.scrollIntoView({behavior:'smooth'})
    }
    return(
        <div className="flex flex-col w-2/6 p-4 m-4 justify-center">
            <div className="flex flex-col justify-start border rounded-md p-4">
                <span className="p-2 text-2xl text-black font-bold">Like or DM the model for proposing your contract</span>
                <div className="flex w-full justify-around p-4 space-x-1">
                    <LikeButton/>
                    <button onClick={scrollToForm} className="border rounded-md px-10 bg-[#82E0D4] w-5/6">Message</button>
                </div>
                <span className="p-4">Expert respond within 5 mins on average</span>
            </div>
        
        <div className="flex gap-2 flex-wrap py-4">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            🚀 Rocket Response
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            ✓ Identity Verified
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            ✓ Business Registration
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            💰 Soomgo Pay
          </span>
        </div>

        <div className="flex justify-between py-4">
            <div className="text-center">
              <div className="text-lg font-bold">46</div>
              <div className="text-sm text-gray-600">Hires</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold flex items-center">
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
    )
}