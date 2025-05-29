"use client";
import { useEffect, useState } from "react";
import LikeButton from "./likebutton";
import { IoChatbubbleOutline } from "react-icons/io5";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { getUserType } from "../actions/getUserType";

const platformIcons = {
  'Instagram' : <img width="24" height="24" src="https://img.icons8.com/color/48/instagram-new--v1.png" alt="instagram-new--v1"/>,
  'Facebook': <img width="24" height="24" src="https://img.icons8.com/color/48/facebook-new.png" alt="facebook-new"/>,
  'Twitter' : <img width="24" height="24" src="https://img.icons8.com/color/48/twitter--v1.png" alt="twitter--v1"/>,
  'LinkedIn' : <img width="24" height="24" src="https://img.icons8.com/color/48/linkedin-circled--v1.png" alt="linkedin-circled--v1"/>,
  'Snapchat' : <img width="24" height="24" src="https://img.icons8.com/color/48/snapchat--v1.png" alt="snapchat--v1"/>,
  'TikTok' : <img width="24" height="24" src="https://img.icons8.com/color/48/tiktok--v1.png" alt="tiktok--v1"/>,
  'Pinterest' : <img width="24" height="24" src="https://img.icons8.com/color/48/pinterest--v1.png" alt="pinterest--v1"/>,
  'YouTube' : <img width="24" height="24" src="https://img.icons8.com/color/48/youtube-play.png" alt="youtube-play"/>
}

export default function ReqBox({ modelDetails, modelId }) {
  const { data: session } = useSession();
  const clientId = session?.user?.id;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedJobs, setSelectedJobs] = useState([]);
  const [userType, setUserType] = useState("");
  const router = useRouter();
  const averageRating = modelDetails.reviewsReceived.reduce((acc, review) => acc + review.rating, 0) / modelDetails.reviewsReceived.length;

  // Fetch user type when the component mounts
  // and whenever the clientId changes
  // This is to determine if the user is a client or a model
  // and to conditionally render the component
  // based on the user type
  useEffect(() => {
    async function fetchUserType() {
      if (clientId) {
        try {
          const result = await getUserType(clientId);
          setUserType(result?.type?.toLowerCase() || "");
        } catch (error) {
          console.error("Error fetching user type:", error);
        }
      }
    }
    fetchUserType();
  }, [clientId]);


  // Fetch jobs when the modal opens
  useEffect(() => {
    if (isModalOpen) {
      const fetchJobs = async () => {
        setLoading(true);
        try {
          const response = await fetch(`/api/getClientJobs?clientId=${clientId}`);
          if (!response.ok) throw new Error("Failed to fetch jobs");
          const data = await response.json();
          setJobs(data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };
      fetchJobs();
    }
  }, [isModalOpen]);

  // Handle job selection
  const handleSelectJob = (jobId) => {
    setSelectedJobs((prevSelected) =>
      prevSelected.includes(jobId)
        ? prevSelected.filter((id) => id !== jobId)
        : [...prevSelected, jobId]
    );
  };

  // Send invite to the model with selected jobs
  const sendInvite = async () => {
    try {
      await fetch("/api/Invites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ selectedJobs, modelId }),
      });
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error sending invite:", error);
    }
  };

  // Start a conversation with the model
  const startConversation = async () => {
    try {
      const res = await fetch("/api/conversation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userAId: clientId, userBId: modelId }),
      });

      if (!res.ok) {
        throw new Error("Failed to start conversation");
      }
      const con = await res.json();
      if (con) {
        router.push(`/message`);
      }
    } catch (error) {
      console.error("Error starting conversation:", error);
    }
  };


  
  return (
    <div className="flex flex-col w-full h-[300px] p-6 m-6 justify-center rounded-lg border border-gray-300 shadow-lg bg-white">
      {userType === "client" && (
        <div className="flex flex-col justify-start border rounded-md p-4 bg-gray-50 h-fit">
          <span className="text-2xl text-black font-bold mb-4">
            Like or DM the model for proposing your contract
          </span>
          <div className="flex w-full justify-around space-x-2 mb-4">
            <LikeButton  modelId={modelId} />
            <button
              className="border rounded-md px-4 py-2"
              onClick={startConversation}
            >
              <IoChatbubbleOutline />
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="border rounded-md px-4 py-2 bg-primary hover:bg-violet-500 text-white w-5/6 transition-colors duration-200"
            >
              Invite Model
            </button>
          </div>
        </div>
      )}

      {userType === "model" && (
        <>
        <span className="text-2xl text-black font-bold">
          Social Handles
        </span>
        <div className="flex flex-col justify-start border rounded-md p-4 bg-gray-50 h-fit">
          
          {
            modelDetails.basicInfo?.socialAccounts?.map((acc)=>{
              return(
              <div key={acc.id} className="flex justify-start items-center">
                <div className="flex items-center">
                  {platformIcons[acc.platform] || <span>{acc.platform} </span>}
                </div>
                <a href={acc.account} className="text-blue-500 hover:underline ml-2">
                  {acc.account}
                </a>
              </div>
              )
            })
          }
        </div>
        </>
      )}

      <div className="flex justify-between mt-4">
        <div className="text-center">
          <div className="text-lg font-bold">{modelDetails.Hires}</div>
          <div className="text-sm text-gray-600">Hires</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold flex items-center justify-center">
            <span className="text-yellow-400 mr-1">★</span>{modelDetails.reviewsReceived.rating}
            <span className="text-sm text-gray-500 ml-1">{averageRating}||0</span>
          </div>
          <div className="text-sm text-gray-600">Rating</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold">{modelDetails.basicInfo.yoe} years</div>
          <div className="text-sm text-gray-600">Modelling Experience</div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-lg w-full">
            <h2 className="text-xl font-bold mb-4">Your Active Job Posts</h2>
            {loading ? (
              <p>Loading job details...</p>
            ) : jobs.filter((job) => job.status === "Open").length > 0 ? (
              jobs
                .filter((job) => job.status === "Open")
                .map((job) => (
                  <div
                    key={job.id}
                    className="flex items-center mb-4 p-3 border border-gray-300 rounded-lg bg-gray-100"
                  >
                    <input
                      type="checkbox"
                      checked={selectedJobs.includes(job.id)}
                      onChange={() => handleSelectJob(job.id)}
                      className="mr-3"
                    />
                    <p>
                      <strong>Title:</strong> {job.title}
                    </p>
                  </div>
                ))
            ) : (
              <div>
                <p>No open jobs found.</p>
                <button
                  onClick={() => router.push("/quotation")}
                  className="px-5 py-2 bg-primary text-white rounded-lg mt-2"
                >
                  Create a New Job Post
                </button>
              </div>
            )}

            {selectedJobs.length > 0 && (
              <div className="mt-4 p-3 border border-green-400 bg-green-100 rounded-lg">
                <p>
                  <strong>Selected Jobs:</strong> {selectedJobs.length}
                </p>
              </div>
            )}

            <div className="flex justify-end gap-4 mt-6">
              <button
                className="px-5 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-all"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>

              <button
                className="border rounded-md px-4 py-2 bg-primary hover:bg-violet-500 text-white transition-colors duration-200"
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
