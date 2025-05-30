'use client';

import { Avatar } from '@nextui-org/avatar'; // Avatar component import
import { MapPin, Crown, Star, Heart, Clock } from 'lucide-react'; // Icon imports
import { useState, useEffect } from 'react'; // React hooks import
import { formatDistanceToNow, format } from 'date-fns'; // date-fns for date formatting
import { getUserType } from '../../actions/getUserType';
import { useSession } from 'next-auth/react';
import { useParams } from 'next/navigation';
import Image from 'next/image';

export default function JobDescription(){
  const {jobId} =  useParams(); // Extract job id from URL query params
  const [job, setJob] = useState(null); // State to hold job details
  const [isModalOpen, setIsModalOpen] = useState(false); // State for modal visibility
  const [message, setMessage] = useState(''); // State for the message
  const [isLiked, setLiked] = useState()
  const [userType, setType] = useState("")
  const {data:session} = useSession()
  const userId = session?.user?.id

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
  }, [jobId]);

  // Fetch user type based on userId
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
      <div className={`min-h-screen bg-gray-50 ${isModalOpen ? 'blur-sm' : ''}`}>
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Job Details Card */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div className="flex gap-4">
                {/* Avatar Component */}
                <Avatar className="h-24 w-24 contain" src="https://img.icons8.com/windows/32/link-company-parent.png" />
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
                    <span className="bg-yellow-100 text-yellow-600 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                      <Star className="w-4 h-4 mr-1 inline fill-yellow-600" />
                      {job.client.reviewsReceived.reduce((acc,review)=>acc + review.rating,0,)/ job.client.reviewsReceived.length} based on {job.client.reviewsReceived.length} reviews 
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">

              {/* Apply Button */}
              {userType==='model' && !job.applicants.includes(userId) && (
                <div className='flex'>
                  <button 
                  className="border rounded-md px-4 py-2 bg-black hover:bg-gray-500 text-white transition-colors duration-200"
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
                </div>
              )}
              </div>
            </div>
          </div>

          {/* Grid Layout for Job Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div className="space-y-6 col-span-1">
              {/* Job Information Card */}
              <div className="bg-white shadow rounded-lg p-4">
                <div className="space-y-2 text-sm">
                  <p><strong>Budget:</strong> {job.budget}</p>
                  <p><strong>Vacancies:</strong> {job.modelsRequired}</p>
                  <p><strong>Working hours per day:</strong> {job.hours}</p>
                  <p><strong>Gender Recruitment:</strong> {job.gender}</p>
                  <p><strong>Content Type:</strong> {job.shootingType}</p>
                  <p><strong>Contact Person:</strong> {job.client.contactPerson}</p>
                  <p><strong>Applicants: </strong>{job.applicants.length}</p>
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
              <div className="bg-white shadow-md rounded-2xl p-6 h-full">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold text-gray-800">{job.title}</h2>
                  <h2
                    className={`text-xl font-semibold px-2 py-1 ${job.status === 'Open' ? 'text-green-600 bg-green-100 rounded-lg' : 'text-red-600 bg-red-100 rounded-lg'} `}
                    >{job.status}</h2>
                </div>
                        
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-700 mb-1">Description</h3>
                  <p className="text-gray-600 leading-relaxed">{job.description}</p>
                </div>
                        
                {job.additionalInfo && (
                  <div className="mt-4">
                    <h4 className="text-md font-medium text-gray-700 mb-1">Additional Info</h4>
                    <p className="text-gray-600">{job.additionalInfo}</p>
                  </div>
                )}
          
              </div>
            </div>
          </div>
        </div>

        {/* model reviews section */}
        <div className="container mx-auto px-4 py-2 max-w-6xl">
        <h2 className="text-xl font-bold mb-4">Client Reviews</h2>
          <div className="bg-white shadow rounded-lg p-6 mt-4">
            {job.client.reviewsReceived.length > 0 ? (
              job.client.reviewsReceived.map((review, index) => (
                <div key={index} className="border-b last:border-0 py-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Image
                      src="https://img.icons8.com/ios/50/gender-neutral-user--v1.png"
                      alt="M"    
                      className="w-8 h-8 rounded-full"
                      width={30}
                      height={30}
                    />
                    <span className="font-semibold">{review.model.basicInfo.firstname} {review.model.basicInfo.lastname}</span>
                    <span className="text-yellow-500">{'★'.repeat(review.rating)}</span>
                  </div>
                  <p className="text-gray-600">{review.comment}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No reviews yet.</p>
            )}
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
                className="border rounded-md px-4 py-2 bg-black hover:bg-gray-400 text-white transition-colors duration-200"
                onClick={handleSubmitApplication}
              >
                Submit Application
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </>
  );
};
