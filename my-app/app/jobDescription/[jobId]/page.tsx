'use client';

import { Avatar } from '@nextui-org/avatar';
import { MapPin, Crown, Star, Heart, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';
import { formatDistanceToNow, format } from 'date-fns';
import { getUserType } from '../../actions/getUserType';
import { useSession } from 'next-auth/react';
import { useParams } from 'next/navigation';
import Image from 'next/image';

export default function JobDescription() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [isLiked, setLiked] = useState(false);
  const [userType, setType] = useState('');
  const { data: session } = useSession();
  const [applied, setApp] = useState();
  const userId = session?.user?.id;

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const response = await fetch(`/api/job/${jobId}`);
        if (!response.ok) throw new Error('Network response was not ok');
        const jobDetails = await response.json();
        setJob(jobDetails.job);
        setLiked(jobDetails.liked);
        setApp(jobDetails.job.applicants.some(model=>model.id === userId))

      } catch (error) {
        console.error('Error fetching job details:', error);
      }
    };
    if (jobId) fetchJobDetails();
  }, [jobId]);

  useEffect(() => {
    const fetchUserType = async () => {
      if (userId) {
        try {
          const result = await getUserType(userId);
          setType(result?.type?.toLowerCase() || '');
        } catch (error) {
          console.error('Error fetching user type:', error);
        }
      }
    };
    fetchUserType();
  }, [userId]);

  // Function to handle liking or unliking a job
  const likeJob = async () => {
    const method = isLiked ? 'DELETE' : 'POST';
    try {
      const response = await fetch(`/api/likeJob`, {
        method,
        body: JSON.stringify({ jobId: jobId, clientId : job.clientId }),
      });
      if (!response.ok) throw new Error('Network response was not ok');
      setLiked(!isLiked); // toggle state locally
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
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId:jobId, clientId: job.clientId, message: message }),
      });
      if (!response.ok) throw new Error('Network response was not ok');
      const result = await response.json();
      console.log('Application submitted successfully:', result);
    } catch (error) {
      console.error('Error submitting application:', error);
    } finally {
      setIsModalOpen(false);
    }
  };

  if (!job) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className={`min-h-screen bg-gray-50 ${isModalOpen ? 'blur-sm' : ''}`}>
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div className="flex gap-4">
                <Avatar className="h-24 w-24 contain" src="https://img.icons8.com/windows/32/link-company-parent.png" />
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold">{job.client.companyName}</h1>
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                      <Crown className="w-4 h-4 mr-1 inline" />
                      Registered Client
                    </span>
                  </div>
                  <div className="flex items-center text-gray-500 mt-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    {job.client.country} - Posted {formatDistanceToNow(new Date(job.createdAt))} ago
                  </div>
                  <div className="flex gap-3 mt-3">
                    <span className="bg-yellow-100 text-yellow-600 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                      <Star className="w-4 h-4 mr-1 inline fill-yellow-600" />
                      {(
                        job.client.reviewsReceived.reduce((acc, review) => acc + review.rating, 0) /
                        job.client.reviewsReceived.length
                      ).toFixed(1)}{' '}
                      based on {job.client.reviewsReceived.length} reviews
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {userType === 'model' && (
                  <div className="flex">
                    { !applied ? (
                      <button
                      className="border rounded-md px-4 py-2 bg-black hover:bg-gray-500 text-white transition-colors duration-200"
                      onClick={handleApplyClick}
                    >
                      Apply
                    </button>)
                    :(
                      <div className='border rounded-md px-4 py-2 bg-blue-200 text-blue-500 font-semibold'>
                        Application Sent
                      </div>
                    )}
                    <button className="p-2 rounded-full" onClick={likeJob}>
                      <Heart
                        fill={isLiked ? 'red' : 'none'}
                        className={`w-5 h-5 ${isLiked ? 'text-red-500' : 'text-black'}`}
                      />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div className="space-y-6 col-span-1">
                <div className="bg-gray-100 shadow rounded-lg p-4">
                  <div className="space-y-2 text-sm">
                    <p><strong>Budget:</strong> {job.budget}</p>
                    <p><strong>Vacancies:</strong> {job.modelsRequired}</p>
                    <p><strong>Working hours per day:</strong> {job.hours}</p>
                    <p><strong>Gender Recruitment:</strong> {job.gender}</p>
                    <p><strong>Content Type:</strong> {job.shootingType}</p>
                    <p><strong>Contact Person:</strong> {job.client.contactPerson}</p>
                    <p><strong>Applicants:</strong> {job.applicants.length}</p>
                  </div>
                </div>
                <div className="bg-gray-100 shadow rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Available Working Hours</h3>
                  <div className="space-y-2">
                    <p>As needed - Open for booking</p>
                    <div className="flex items-center text-gray-500">
                      <Clock className="w-4 h-4 mr-1" />
                      Response within 24 hours
                    </div>
                  </div>
                </div>
                <div className="bg-gray-100 shadow rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Application Details</h3>
                  <div className="space-y-1">
                    <p>Deadline : {format(new Date(job.deadline), 'MMMM d, yyyy')}</p>
                    <p>Job starts from : {format(new Date(job.startDate),  'MMMM d, yyyy')}</p>
                    <p>Job ends from : {format(new Date(job.endDate),  'MMMM d, yyyy')}</p>
                  </div>
                </div>
              </div>
              <div className="col-span-1 md:col-span-2 space-y-8">
                <div className="bg-gray-100 shadow-md rounded-2xl p-6 h-full">
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">{job.title}</h2>
                    <h2
                      className={`text-xl font-semibold px-2 py-1 ${
                        job.status === 'Open' ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100'
                      } rounded-lg`}
                    >
                      {job.status}
                    </h2>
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
        </div>

        <div className="container mx-auto px-4 py-2 max-w-6xl">
          <h2 className="text-xl font-bold mb-4">Model Reviews</h2>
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
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          {/* Modal content (fill as needed) */}
          <div className="bg-white rounded-lg shadow p-6 w-[400px]">
            <h2 className="text-lg font-semibold mb-2">Submit Application</h2>
            <textarea
              className="border rounded w-full p-2 mb-2"
              placeholder="Write a message..."
              value={message}
              rows={4}
              onChange={(e) => setMessage(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                onClick={handleModalClose}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-black text-white rounded hover:bg-gray-700"
                onClick={handleSubmitApplication}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
