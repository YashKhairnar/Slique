import { useState, useCallback } from 'react'
import  Badge  from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { EditJobPostingModal } from './editPost'
import { JobPostingDetailsModal } from './JobDetails'

interface JobPosting {
  id: number
  category: string
  title: string
  shootingTime: string
  shootingType: string
  usagePeriod: string
  countryOfUse: string
  usagePurpose: string
  shootingLocation: string
  otherOptions: string
  multipleBrands: boolean
  gender: string
  status: 'Pending' | 'Confirmed' | 'Declined' 
  requestDetails: {
    shootingTime: string
    shootingType: string
    usagePeriod: string
    countryOfUse: string
    usagePurpose: string
    shootingLocation: string
    otherOptions: string
    expectedShootingDate: string
    additionalInfo: string
    questions: {
      question: string
      answer: string
    }[]
  }
}


const initialPosts: JobPosting[] = [
  {
    id: 1,
    category: 'Movie',
    title: 'Casting New Actor',
    shootingTime: '10:00 AM - 6:00 PM',
    shootingType: 'Studio',
    usagePeriod: '1 year',
    countryOfUse: 'Korea',
    usagePurpose: 'Commercial',
    shootingLocation: 'Seoul',
    otherOptions: 'None',
    multipleBrands: false,
    gender: 'Male',
    status: 'Pending',
    requestDetails: {
      shootingTime: "10:00 AM - 6:00 PM",
      shootingType: "Studio",
      usagePeriod: "1 year",
      countryOfUse: "Korea",
      usagePurpose: "Commercial",
      shootingLocation: "Seoul",
      otherOptions: "None",
      expectedShootingDate: "2025-01-15",
      additionalInfo: "Brand name: Daehan Movie Studio. Website: www.daehanmovie.com. The outfit for the shoot is casual and modern style, provided by the brand. The overall concept aims to capture a youthful and vibrant city atmosphere.",
      questions: [
        {
          question: "Do you have acting experience?",
          answer: "Yes, I have been part of the university theater club for 2 years."
        },
        {
          question: "Are you prepared for long shooting hours?",
          answer: "Yes, I exercise regularly and am confident in my stamina."
        },
        {
          question: "What is your opinion on improvisational acting?",
          answer: "I enjoy improvisational acting. I like creating lines on the spot based on the situation."
        }
      ]
    },
  },
  {
    id: 2,
    category: 'Drama',
    title: 'Supporting Actor Casting',
    shootingTime: '10:00 AM - 6:00 PM',
    shootingType: 'Outdoor',
    usagePeriod: '1 year',
    countryOfUse: 'Korea',
    usagePurpose: 'TV Drama',
    shootingLocation: 'Busan',
    otherOptions: 'None',
    multipleBrands: false,
    gender: 'Female',
    status: 'Confirmed',
    requestDetails: {
      shootingTime: "10:00 AM - 6:00 PM",
      shootingType: "Outdoor",
      usagePeriod: "1 year",
      countryOfUse: "Korea",
      usagePurpose: "TV Drama",
      shootingLocation: "Busan",
      otherOptions: "None",
      expectedShootingDate: "2025-02-20",
      additionalInfo: "This drama is about a love story between two people from different worlds. We are looking for a talented actor to play the role of a friend.",
      questions: [
        {
          question: "Do you have drama shooting experience?",
          answer: "Yes, I have appeared in several dramas."
        },
        {
          question: "How well do you understand the character's role?",
          answer: "I analyze the script thoroughly to improve my understanding of the role."
        }
      ]
    },
  },
  {
    id: 3,
    category: 'advertisment',
    title: 'Teen Model Recruitment',
    shootingTime: '10:00 AM - 6:00 PM',
    shootingType: 'Studio',
    usagePeriod: '6 months',
    countryOfUse: 'Korea',
    usagePurpose: 'Commercial',
    shootingLocation: 'Seoul',
    otherOptions: 'None',
    multipleBrands: false,
    gender: 'Any',
    status: 'Declined',
    requestDetails: {
      shootingTime: "10:00 AM - 6:00 PM",
      shootingType: "Studio",
      usagePeriod: "6 months",
      countryOfUse: "Korea",
      usagePurpose: "Commercial",
      shootingLocation: "Seoul",
      otherOptions: "None",
      expectedShootingDate: "2025-03-10",
      additionalInfo: "This is a commercial for a summer drink. We are looking for a fresh and energetic model.",
      questions: [
        {
          question: "Do you have commercial shooting experience?",
          answer: "No, this will be my first commercial shoot."
        },
        {
          question: "Do you have any favorite poses or expressions?",
          answer: "I am confident in bright, lively expressions and natural poses."
        }
      ]
    },
  },
]

interface ModelRequestListProps {
  onViewApplicants: (jobId: string) => void
  onMoveToContractProcess: (jobId: number) => void;
}

export default function ModelRequestList({ onViewApplicants, onMoveToContractProcess }: ModelRequestListProps) {
  const [posts, setPosts] = useState<JobPosting[]>(initialPosts)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedPost, setSelectedPost] = useState<JobPosting | null>(null)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)

  const handlePostToggle = useCallback((id: number, isActive: boolean) => {
    setPosts(posts.map(post =>
      post.id === id ? { ...post, isActive: !isActive } : post
    ))
  }, [posts])

  const handleEditClick = useCallback((post: JobPosting) => {
    setSelectedPost(post)
    setIsEditModalOpen(true)
  }, [])

  const handleSaveEdit = useCallback((updatedPost: JobPosting) => {
    setPosts(posts.map(post =>
      post.id === updatedPost.id ? updatedPost : post
    ))
  }, [posts])

  const handleViewRequest = (post: JobPosting) => {
    setSelectedPost(post)
    setIsDetailsModalOpen(true)
  };

  const handleMoveToContract = (id: number) => {
    console.log("Move to contract process for post id:", id);
    onMoveToContractProcess(id);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Miscellaneous Posts</h2>
      <h3 className="text-xl font-semibold mb-3">Final Confirmation Completed List</h3>
      <div className="overflow-x-auto border rounded-md ">
        <table className="min-w-full table-auto border-seperate border-spacing-y-1">
          <thead>
            <tr className='hover:bg-gray-50'>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Category</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Shooting Time</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Shooting Type</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Usage Period</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Country of Use</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Usage Purpose</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Shooting Location</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Other Options</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Multiple Brands</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Gender</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Status</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Request Details</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Move to Contract Process</th>
            </tr>
          </thead>
          <tbody> 
            {posts.filter(post => post.status === 'Confirmed').map((post) => (
              <tr key={post.id} className='hover:bg-gray-50'>
                <td className="px-4 py-2 border-y">
                  <Badge variant="default" className='rounded-full'>{post.category}</Badge>
                </td>
                <td className="px-4 py-2 border-y">{post.shootingTime}</td>
                <td className="px-4 py-2 border-y">{post.shootingType}</td>
                <td className="px-4 py-2 border-y">{post.usagePeriod}</td>
                <td className="px-4 py-2 border-y">{post.countryOfUse}</td>
                <td className="px-4 py-2 border-y">{post.usagePurpose}</td>
                <td className="px-4 py-2 border-y">{post.shootingLocation}</td>
                <td className="px-4 py-2 border-y">{post.otherOptions}</td>
                <td className="px-4 py-2 border-y">{post.multipleBrands ? 'Yes' : 'No'}</td>
                <td className="px-4 py-2 border-y">{post.gender}</td>
                <td className="px-4 py-2 border-y">
                  <Badge variant="default">
                    {post.status}
                  </Badge>
                </td>
                <td className="px-4 py-2 border-y">
                  <Button
                    className='hover:bg-gray-100'
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewRequest(post)}
                  >
                    View Request
                  </Button>
                </td>
                <td className="px-4 py-2 border-y">
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleMoveToContract(post.id)}
                    className="bg-green-500 hover:bg-green-600 text-white font-medium px-4 py-2 rounded-md flex items-center gap-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                      <polyline points="10 9 9 9 8 9"/>
                    </svg>
                    Move to Contract Process
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Other List */}
      <h3 className="text-xl font-semibold mt-4 mb-3">Miscellaneous List</h3>
      <div className="overflow-x-auto border rounded-md mb-8">
        <table className="min-w-full table-auto border-seperate borde-spacing-y-1">
          <thead>
            <tr className='hover:bg-gray-50'>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Category</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Shooting Time</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Shooting Type</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Usage Period</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Country of Use</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Usage Purpose</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Shooting Location</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Other Options</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Multiple Brands</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Gender</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Status</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Request Details</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Move to Contract Process</th>
            </tr>
          </thead>
          <tbody>
            {posts.filter(post => post.status !== 'Confirmed').map((post) => (
              <tr key={post.id} className='hover:bg-gray-50'>
                <td className="px-4 py-2 border-y">
                  <Badge className='rounded-full'>{post.category}</Badge>
                </td>
                <td className="px-4 py-2 border-y">{post.shootingTime}</td>
                <td className="px-4 py-2 border-y">{post.shootingType}</td>
                <td className="px-4 py-2 border-y">{post.usagePeriod}</td>
                <td className="px-4 py-2 border-y">{post.countryOfUse}</td>
                <td className="px-4 py-2 border-y">{post.usagePurpose}</td>
                <td className="px-4 py-2 border-y">{post.shootingLocation}</td>
                <td className="px-4 py-2 border-y">{post.otherOptions}</td>
                <td className="px-4 py-2 border-y">{post.multipleBrands ? 'Yes' : 'No'}</td>
                <td className="px-4 py-2 border-y">{post.gender}</td>
                <td className="px-4 py-2 border-y">
                  <Badge
                    variant={
                      post.status === 'Confirmed' ? 'default' :
                      post.status === 'Declined' ? 'outline' :
                      'secondary'
                    }
                  >
                    {post.status}
                  </Badge>
                </td>
                <td className="px-4 py-2 border-y">
                  <Button
                    className='hover:bg-gray-100'
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewRequest(post)}
                  >
                    View Request
                  </Button>
                </td>
                <td className="px-4 py-2 border-y">
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleMoveToContract(post.id)}
                    disabled={post.status !== 'Confirmed'}
                    className="bg-[#86D993] hover:bg-[#76C883] text-white font-medium px-4 py-2 rounded-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                      <polyline points="10 9 9 9 8 9"/>
                    </svg>
                    Move to Contract Process
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <EditJobPostingModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveEdit}
        post={selectedPost}
      />
      <JobPostingDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        details={selectedPost?.requestDetails}
      />
    </div>
  )
}
