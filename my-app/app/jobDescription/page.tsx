'use client';
import Navbar from '@/app/UIComponents/navigation/Navbar'; // Navbar component import
import { Avatar } from '@nextui-org/avatar'; // Avatar component import
import { MoreHorizontal, MapPin, Crown, Star, Heart, Share2, Clock } from 'lucide-react'; // Icon imports
import { useState, useEffect } from 'react'; // React hooks import
import { formatDistanceToNow, format } from 'date-fns'; // date-fns for date formatting
import { useSearchParams } from 'next/navigation'; // Hook for accessing search params
<<<<<<< HEAD
=======
import { getUserType } from '../actions/getUserType';
import { useSession } from 'next-auth/react';
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8

const JobDescription = () => {
  const searchParams = useSearchParams();
  const jobId = searchParams.get('id'); // Extract job id from URL query params
  const [job, setJob] = useState(null); // State to hold job details
  const [isModalOpen, setIsModalOpen] = useState(false); // State for modal visibility
  const [message, setMessage] = useState(''); // State for the message
  const [isLiked, setLiked] = useState()
<<<<<<< HEAD
=======
  const [userType, setType] = useState("")
  const {data:session} = useSession()
  const userId = session?.user?.id
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8

  // Fetch job details using API
  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const response = await fetch(`/api/job/${jobId}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const jobDetails = await response.json();
        setJob(jobDetails.job); // Set job details in state
        setLiked(jobDetails.liked)
      } catch (error) {
        console.error('Error fetching job details:', error);
      }
    };

    if (jobId) {
      fetchJobDetails();
    }
<<<<<<< HEAD
  }, [jobId]);

=======

  }, [jobId]);

  useEffect(() => {
    async function fetchUserType() {
      if (userId) {
        try {
          const result = await getUserType(userId);
          setType(result?.type?.toLowerCase() || "");
        } catch (error) {
          console.error("Error fetching user type:", error);
        }
      }
    }
    fetchUserType();
  }, [userId]);

>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8

  const likeJob = async () => {
    const method = isLiked ? 'DELETE' : 'POST';
    try {
      const response = await fetch(`/api/likeJob`, {
        method,
        body : JSON.stringify({jobId})
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      // Optionally handle the response
    } catch (error) {
      console.error(`Error ${isLiked ? 'unliking' : 'liking'} job:`, error);
    }
  };

  const handleApplyClick = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleSubmitApplication = async () => {
    try {
      const response = await fetch('/api/submitApplication', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ jobId: jobId, message }), // Include the jobId and message in the request body
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const result = await response.json();
      console.log('Application submitted successfully:', result);

      // Additional logic after successful submission (e.g., showing a success message)

    } catch (error) {
      console.error('Error submitting application:', error);
      // Handle the error (e.g., show an error message to the user)
    } finally {
      setIsModalOpen(false); // Close the modal after submission
    }
  };

  if (!job) {
    return <div>Loading...</div>; // Loading state
  }

  return (
    <>
      {/* Navbar Component */}
      <Navbar />
      <div className={`min-h-screen bg-gray-50 ${isModalOpen ? 'blur-sm' : ''}`}>
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Job Details Card */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div className="flex gap-4">
                {/* Avatar Component */}
                <Avatar className="h-24 w-24" src="/placeholder.svg?height=96&width=96" />
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold">{job.client.companyName}</h1>
                    {/* Badge Component */}
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                      <Crown className="w-4 h-4 mr-1 inline" />
                      Registered Client
                    </span>
                  </div>
                  {/* Job Location and Posting Time */}
                  <div className="flex items-center text-gray-500 mt-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    {job.client.country} - Posted {formatDistanceToNow(new Date(job.createdAt))} ago
                  </div>
                  {/* Additional Badges */}
                  <div className="flex gap-3 mt-3">
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                      <Crown className="w-4 h-4 mr-1 inline" />
                      100% Job Success Rate
                    </span>
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                      <Star className="w-4 h-4 mr-1 inline" />
                      Top Rated
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
<<<<<<< HEAD
                {/* More Options Button */}
                <button className="p-2 rounded-full hover:bg-gray-200">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
                {/* Apply Button */}
                <button 
=======

              {/* Apply Button */}
              {userType==='model' && (
                <div>
                  <button 
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
                  className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded"
                  onClick={handleApplyClick}
                >
                  Apply
                </button>
                {/* Like Button */}
                <button 
                  className={`p-2 rounded-full`} 
                  onClick={likeJob}
                >
                  <Heart  fill={`${isLiked ? 'red' : 'none'}`} className={`w-5 h-5 ${isLiked ? 'text-red-500' : 'text-black'}`}/>
                </button>
<<<<<<< HEAD
                {/* Share Button */}
                <button className="p-2 rounded-full hover:bg-gray-200">
                  <Share2 className="w-5 h-5" />
                </button>
=======
                </div>
              )}
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
              </div>
            </div>
          </div>

          {/* Grid Layout for Job Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div className="space-y-6 col-span-1">
              {/* Job Information Card */}
              <div className="bg-white shadow rounded-lg p-4">
                <div className="space-y-2 text-sm">
                  <p><strong>Project Title:</strong> {job.title}</p>
                  <p><strong>Director:</strong> {job.director}</p>
                  <p><strong>Character Role:</strong> {job.characterRole}</p>
                  <p><strong>Gender Recruitment:</strong> {job.gender}</p>
                  <p><strong>Contact Person:</strong> {job.client.contactPerson}</p>
                  <p><strong>Application Deadline:</strong> {format(new Date(job.deadline), 'MMMM d, yyyy')}</p>
                </div>
              </div>

              {/* Working Hours Section */}
              <div className="bg-white shadow rounded-lg p-4">
                <h3 className="font-semibold mb-2">Available Working Hours</h3>
                <div className="space-y-2">
                  <p>As needed - Open for booking</p>
                  <div className="flex items-center text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    Response within 24 hours
                  </div>
                </div>
              </div>

              {/* Application Deadline Section */}
              <div className="bg-white shadow rounded-lg p-4">
                <h3 className="font-semibold mb-2">Application Deadline</h3>
                <div className="space-y-1">
                  <p>{format(new Date(job.deadline), 'MMMM d, yyyy')}</p>
                </div>
              </div>
            </div>

            {/* Appearance Fee and Description Section */}
            <div className="col-span-1 md:col-span-2 space-y-8">
              <div className="bg-white shadow rounded-lg p-6">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-2xl font-bold">Appearance Fee</h2>
                  <div className="text-2xl font-bold">{job.budget.toLocaleString()} Won per session (negotiable)</div>
                </div>
                <p className="text-gray-600 mb-4">
                  {job.description}
                </p>
                <button className="text-green-600 p-0">Read More</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Component */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-lg w-full">
            <h2 className="text-xl font-bold mb-4">Write a Message to the Company</h2>
            <textarea 
              className="w-full p-2 border rounded mb-4" 
              rows="5" 
              value={message} 
              onChange={(e) => setMessage(e.target.value)} 
              placeholder="Write your message here..."
            />
            <div className="flex justify-end gap-4">
              <button 
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded"
                onClick={handleModalClose}
              >
                Cancel
              </button>
              <button 
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded"
                onClick={handleSubmitApplication}
              >
                Submit Application
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default JobDescription;