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
    <div className="flex flex-col w-full min-h-fit p-3 sm:p-4 md:p-6 mx-2 sm:m-4 md:m-6 rounded-lg border border-gray-300 shadow-lg bg-white overflow-hidden">
      <div className="flex flex-col w-full">
        {userType === "client" && (
          <div className="flex flex-col justify-start border rounded-md p-3 sm:p-4 bg-gray-50 w-full">
            <span className="text-sm sm:text-lg md:text-xl text-black font-bold mb-1 sm:mb-2">
              Like or DM the model for proposing your contract
            </span>            <div className="flex flex-wrap md:flex-nowrap w-full justify-around space-x-0 md:space-x-2 gap-2 md:gap-0 mb-1 sm:mb-2">
              <div className="flex-shrink-0">
                <LikeButton modelId={modelId} />
              </div>
              <button
                className="border rounded-md px-2 sm:px-3 py-1 flex-shrink-0"
                onClick={startConversation}
              >
                <IoChatbubbleOutline />
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="border rounded-md px-2 sm:px-3 py-1 bg-black hover:bg-gray-500 text-white text-xs sm:text-sm w-full md:w-auto transition-colors duration-200 truncate"
              >
                Invite Model
              </button>
            </div>
          </div>
        )}        {userType === "model" && (
          <div className="w-full">
            <span className="text-sm sm:text-lg md:text-xl text-black font-bold mb-1 sm:mb-2 block">
              Social Handles
            </span>
            <div className="flex flex-col justify-start border rounded-md p-2 sm:p-3 bg-gray-50 w-full">
              {modelDetails.basicInfo?.socialAccounts?.map((acc: any) => (
                <div key={acc.id} className="flex justify-start items-center mb-1 sm:mb-2">
                  <div className="flex items-center min-w-[24px]">
                    {platformIcons[acc.platform as keyof typeof platformIcons] || 
                    <span className="text-xs sm:text-sm">{acc.platform}</span>}
                  </div>
                  <a href={acc.account} className="text-blue-500 hover:underline ml-2 text-xs sm:text-sm break-all">
                    {acc.account}
                  </a>
                </div>
              ))}
            </div>
          </div>        )}        <div className="flex flex-wrap sm:flex-nowrap justify-between gap-2 sm:gap-0 mt-3 w-full sm:px-4 md:px-2 lg:px-0">
          <div className="text-center flex-1 min-w-[70px]">
            <div className="text-sm sm:text-base font-bold">{modelDetails.Hires}</div>
            <div className="text-xs text-gray-600">Hires</div>
          </div>
          <div className="text-center flex-1 min-w-[70px]">
            <div className="text-sm sm:text-base font-bold flex items-center justify-center">
              <span className="text-yellow-400 mr-1">★</span>
              <span>{averageRating.toFixed(1)}</span>
            </div>
            <div className="text-xs text-gray-600">Rating</div>
          </div>
          <div className="text-center flex-1 min-w-[70px]">
            <div className="text-sm sm:text-base font-bold">{modelDetails.basicInfo.yoe} years</div>
            <div className="text-xs text-gray-600">Modelling Experience</div>
          </div>
        </div></div>
      {/* Modal - outside the main content flow with fixed positioning */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg p-3 sm:p-4 md:p-5 max-w-sm sm:max-w-md w-full max-h-[85vh] overflow-auto">
            <h2 className="text-base sm:text-lg font-bold mb-2">Your Active Job Posts</h2>
            {loading ? (
              <p className="text-sm">Loading job details...</p>
            ) : jobs.filter((job: any) => job.status === "Open").length > 0 ? (
              jobs
                .filter((job: any) => job.status === "Open")
                .map((job: any) => (
                  <div
                    key={job.id}
                    className="flex items-center mb-2 p-2 border border-gray-300 rounded-lg bg-gray-100"
                  >
                    <input
                      type="checkbox"
                      checked={selectedJobs.includes(job.id)}
                      onChange={() => handleSelectJob(job.id)}
                      className="mr-2"
                    />
                    <p className="text-xs sm:text-sm break-words">
                      <strong>Title:</strong> {job.title}
                    </p>
                  </div>
                ))
            ) : (
              <div>
                <p className="text-xs sm:text-sm">No open jobs found.</p>
                <button
                  onClick={() => router.push("/quotation")}
                  className="px-2 sm:px-3 py-1 bg-green-200 text-green-400 rounded-lg mt-2 text-xs sm:text-sm"
                >
                  Create a New Job Post
                </button>
              </div>
            )}            {selectedJobs.length > 0 && (
              <div className="mt-2 p-2 border border-green-400 bg-green-100 rounded-lg">
                <p className="text-xs sm:text-sm">
                  <strong>Selected Jobs:</strong> {selectedJobs.length}
                </p>
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-2 mt-3">
              <button
                className="px-2 py-1 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-all text-xs sm:text-sm w-full sm:w-auto"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>

              <button
                className="border rounded-md px-2 py-1 bg-black hover:bg-gray-500 text-white transition-colors duration-200 text-xs sm:text-sm w-full sm:w-auto"
                onClick={sendInvite}
                disabled={selectedJobs.length === 0}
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
