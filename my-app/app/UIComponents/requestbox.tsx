<<<<<<< HEAD
'use client'
import LikeButton from "./likebutton";

export default function ReqBox({enhancedModelDetails,modelId}) {
  const scrollToForm = () => {
    document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' });
=======
"use client";
import { useEffect, useState } from "react";
import LikeButton from "./likebutton";
import { IoChatbubbleOutline } from "react-icons/io5";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { getUserType } from "../actions/getUserType";

export default function ReqBox({ enhancedModelDetails, modelId }) {
  const { data: session } = useSession();
  const clientId = session?.user?.id;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedJobs, setSelectedJobs] = useState([]);
  const [userType, setUserType] = useState("");

  const router = useRouter();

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

  const handleSelectJob = (jobId) => {
    setSelectedJobs((prevSelected) =>
      prevSelected.includes(jobId)
        ? prevSelected.filter((id) => id !== jobId)
        : [...prevSelected, jobId]
    );
  };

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

  const startConversation = async () => {
    try {
      await fetch("/api/conversation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userAId: clientId, userBId: modelId }),
      });
    } catch (error) {
      console.error("Error starting conversation:", error);
    }
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  };

  return (
    <div className="flex flex-col w-2/6 h-[300px] p-4 m-4 justify-center rounded-lg border border-gray-300 shadow-lg bg-white">
<<<<<<< HEAD
      <div className="flex flex-col justify-start border rounded-md p-4 bg-gray-50">
        <span className="text-2xl text-black font-bold mb-4">Like or DM the model for proposing your contract</span>
        <div className="flex w-full justify-around space-x-2 mb-4">
          <LikeButton modelId={modelId}/>
          <button onClick={scrollToForm} className="border rounded-md px-4 py-2 bg-[#82E0D4] hover:bg-[#6BC4B8] text-white w-5/6 transition-colors duration-200">
            Message
          </button>
        </div>
       
      </div>
=======
      {userType === "client" && (
        <div className="flex flex-col justify-start border rounded-md p-4 bg-gray-50 h-fit">
          <span className="text-2xl text-black font-bold mb-4">
            Like or DM the model for proposing your contract
          </span>
          <div className="flex w-full justify-around space-x-2 mb-4">
            <LikeButton modelId={modelId} />
            <button
              className="border rounded-md px-4 py-2"
              onClick={startConversation}
            >
              <IoChatbubbleOutline />
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="border rounded-md px-4 py-2 bg-[#82E0D4] hover:bg-[#6BC4B8] text-white w-5/6 transition-colors duration-200"
            >
              Invite Model
            </button>
          </div>
        </div>
      )}

>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
      <div className="flex justify-between mt-4">
        <div className="text-center">
          <div className="text-lg font-bold">46</div>
          <div className="text-sm text-gray-600">Hires</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold flex items-center justify-center">
<<<<<<< HEAD
            <span className="text-yellow-400 mr-1">★</span>
            5.0 <span className="text-sm text-gray-500 ml-1">(46)</span>
=======
            <span className="text-yellow-400 mr-1">★</span> 5.0
            <span className="text-sm text-gray-500 ml-1">(46)</span>
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
          </div>
          <div className="text-sm text-gray-600">Reviews</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold">5 years</div>
          <div className="text-sm text-gray-600">Model Experience</div>
        </div>
      </div>
<<<<<<< HEAD
    </div>
  );
}
=======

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
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg mt-2"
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
                className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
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
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
