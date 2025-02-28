'use client'
import { useEffect, useState } from "react";
import LikeButton from "./likebutton";
import { IoChatbubbleOutline } from "react-icons/io5";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function ReqBox({ enhancedModelDetails, modelId }) {
  const {data:session} = useSession()
  const clientId = session?.user?.id
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(false); 
  const [selectedJobs, setSelectedJobs] = useState([]);
  const router = useRouter()

  const handleSelectJob = (jobId) => {
    setSelectedJobs((prevSelected) =>
      prevSelected.includes(jobId)
        ? prevSelected.filter((id) => id !== jobId) // Unselect if already selected
        : [...prevSelected, jobId] // Add to selection
    );
  };
 
  const handleModalOpen = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const sendInvite = async() => {
    //send invite to model
    const response = await fetch('/api/sendInvite',{
      method : "POST",
      headers : {
        'Content-Type' : 'application/json'
      },
      body : JSON.stringify({selectedJobs,modelId})
    })
    setIsModalOpen(false); // Close the modal after submission
  };

  const startConversation = async()=>{
    //create a new convo or go to existing one
    const response = await fetch('/api/conversation',{
      method: "POST",
      headers : {
        'Content-Type':'application/json'
      },
      body : JSON.stringify({userAId:clientId, userBId:modelId})
    })
  }

  useEffect(()=>{
    const getjobs = async()=>{
      if(isModalOpen){
        setLoading(true)
        const response = await fetch(`/api/getJobs?clientId=${clientId}`)
        if (!response.ok) throw new Error('Failed to fetch jobs');
        const data = await response.json();
        setJobs(data)
        setLoading(false)
      }
    }
    getjobs()
  },[isModalOpen])

  return (
    <div className="flex flex-col w-2/6 h-[300px] p-4 m-4 justify-center rounded-lg border border-gray-300 shadow-lg bg-white">
      <div className="flex flex-col justify-start border rounded-md p-4 bg-gray-50">
        <span className="text-2xl text-black font-bold mb-4">
          Like or DM the model for proposing your contract
        </span>
        <div className="flex w-full justify-around space-x-2 mb-4">
          <LikeButton modelId={modelId} />
          <button className="border rounded-md px-4 py-2" 
                  onClick={startConversation}
                  >
            <IoChatbubbleOutline />
          </button>
          <button
            onClick={handleModalOpen}
            className="border rounded-md px-4 py-2 bg-[#82E0D4] hover:bg-[#6BC4B8] text-white w-5/6 transition-colors duration-200"
          >
            Invite Model
          </button>
        </div>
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

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-lg w-full">
            <h2 className="text-xl font-bold mb-4">Your active Job Posts</h2>
            <div>
              {loading ? (
                <p>Loading job details...</p>
              ) : jobs.filter(job => job.status === 'Open').length > 0 ? (
                jobs
                  .filter(job => job.status === 'Open')
                  .map((job) => (
                    <div
                      key={job.id}
                      className="flex items-center mb-4 p-3 border border-gray-300 rounded-lg bg-gray-100"
                    >
                      {/* Checkbox for selection */}
                      <input
                        type="checkbox"
                        checked={selectedJobs.includes(job.id)}
                        onChange={() => handleSelectJob(job.id)}
                        className="mr-3"
                      />

                      {/* Job Details */}
                      <div>
                        <p><strong>Title:</strong> {job.title}</p>
                      </div>
                    </div>
                  ))
              ) : (
                <div>
                   <p>No open jobs found.</p>
                   <button>Create a new Job Post</button>
                </div>
               
                
              )}

              {/* Selected Jobs Summary */}
              {selectedJobs.length > 0 && (
                <div className="mt-4 p-3 border border-green-400 bg-green-100 rounded-lg">
                  <p><strong>Selected Jobs:</strong> {selectedJobs.length}</p>
                </div>
              )}
            </div>


            <div className="flex justify-end gap-4 mt-6">
              {/* Cancel Button */}
              <button
                className="px-5 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-all"
                onClick={handleModalClose}
              >
                Cancel
              </button>

              {/* Create Job Post Button */}
              <button 
                className="px-5 py-2 bg-blue-600 text-white font-medium rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-all"
                onClick={() => router.push('/quotation')}
              >
                Create Job Post
              </button>

              {/* Send Invitation Button */}
              <button
                className="px-5 py-2 bg-green-600 text-white font-medium rounded-lg flex items-center gap-2 hover:bg-green-700 transition-all"
                onClick={sendInvite}
              >
                Send Invitation
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
