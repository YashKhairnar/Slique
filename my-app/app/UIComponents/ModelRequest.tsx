import { useState } from 'react'
import { Button } from "@/components/ui/button"
import Badge from "@/components/ui/badge"
import { Eye, MessageCircle, UserCircle2, Download, FileText } from 'lucide-react'

interface ModelRequest {
  id: number
  modelName: string
  requestDate: string
  status: 'pending' | 'approved' | 'declined'
  gender: string
  experience: string
  imageUrl: string
  location: string
  measurements: {
    height: string
    hairColor: string
    eyeColor: string
  }
}

const sampleModelRequests: ModelRequest[] = [
  {
    id: 1,
    modelName: "Minji Kim",
    requestDate: "2024-12-01",
    status: "pending",
    gender: "Female",
    experience: "3 years",
    imageUrl: "/placeholder.svg",
    location: "Seoul, South Korea",
    measurements: {
      height: "170cm",
      hairColor: "Brown",
      eyeColor: "Hazel"
    }
  },
  {
    id: 2,
    modelName: "Junho Lee",
    requestDate: "2024-12-02",
    status: "approved",
    gender: "Male",
    experience: "5 years",
    imageUrl: "/placeholder.svg",
    location: "Seoul, South Korea",
    measurements: {
      height: "183cm",
      hairColor: "Black",
      eyeColor: "Brown"
    }
  },
  {
    id: 3,
    modelName: "Seoyeon Park",
    requestDate: "2024-12-03",
    status: "declined",
    gender: "Female",
    experience: "1 year",
    imageUrl: "/placeholder.svg",
    location: "Seoul, South Korea",
    measurements: {
      height: "168cm",
      hairColor: "Brown",
      eyeColor: "Hazel"
    }
  },
]

interface ModelRequestListProps {
  onMoveToContractProcess: (modelId: number) => void
}

export default function ModelRequestList({ onMoveToContractProcess }: ModelRequestListProps) {
  const [modelRequests, setModelRequests] = useState<ModelRequest[]>(sampleModelRequests)

  const confirmedRequests = modelRequests.filter(request => request.status === 'approved')
  const pendingRequests = modelRequests.filter(request => request.status !== 'approved')

  const handleConfirm = (id: number) => {
    setModelRequests(prevRequests =>
      prevRequests.map(request =>
        request.id === id ? { ...request, status: 'approved' } : request
      )
    )
  }

  const renderModelRequestTable = (requests: ModelRequest[], isConfirmed: boolean) => (
    <table className="min-w-full divide-y divide-gray-200">
      <thead>
        <tr className='hover:bg-gray-50'>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Model</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Request Date</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gender</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Physical Information</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Career</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Profile</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Comcard</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Download</th>
          {!isConfirmed && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Final Confirmation</th>}
          {isConfirmed && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Moving the Contract Process</th>}
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Let's have a Conversation</th>
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        {requests.map((request) => (
          <tr className='hover:bg-gray-50' key={request.id}>
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="flex items-center gap-4">
                <div className="relative w-10 h-16 bg-gray-200 rounded-md overflow-hidden">
                  <div 
                    style={{ backgroundImage: `url(${request.imageUrl})` }} 
                    className="w-full h-full bg-cover bg-center">
                  </div>
                </div>
                <div>
                  <div className="font-medium">{request.modelName}</div>
                  <div className="text-sm text-gray-500">{request.location}</div>
                </div>
              </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">{request.requestDate}</td>
            <td className="px-6 py-4 whitespace-nowrap">
              <Badge
                variant={request.status === 'approved' ? 'default' :
                  request.status === 'declined' ? 'outline' : 'secondary'}
              >
                {request.status === 'pending' ? 'Pending' :
                  request.status === 'approved' ? 'Final Confirmation Completed' : 'Declined'}
              </Badge>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">{request.gender}</td>
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="text-sm">
                <div>Height: {request.measurements.height}</div>
                <div>Hair: {request.measurements.hairColor}</div>
                <div>Eyes: {request.measurements.eyeColor}</div>
              </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">{request.experience}</td>
            <td className="px-6 py-4 whitespace-nowrap">
              <Button className='hover:bg-gray-200' variant="outline" size="sm">
                <UserCircle2 className="w-4 h-4 mr-2" />
                Profile
              </Button>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <Button className='hover:bg-gray-200' variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                View Comcard
              </Button>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <Button className='hover:bg-gray-200' variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </td>
            {!isConfirmed && (
              <td className="px-6 py-4 whitespace-nowrap">
                <Button
                  variant="default"
                  size="sm"
                  className="bg-blue-500 hover:bg-blue-600 text-white"
                  onClick={() => handleConfirm(request.id)}
                >
                  Final Confirmation
                </Button>
              </td>
            )}
            {isConfirmed && (
              <td className="px-6 py-4 whitespace-nowrap">
                <Button
                  variant="default"
                  size="sm"
                  className="bg-green-500 hover:bg-green-600 text-white"
                  onClick={() => onMoveToContractProcess(request.id)}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Moving the Contract Process
                </Button>
              </td>
            )}
            <td className="px-6 py-4 whitespace-nowrap">
              <Button 
              className='hover:bg-gray-200'
              variant="outline" 
              size="sm">
                <MessageCircle className="w-4 h-4 mr-2" />
                Let's have a conversation
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold mb-4">Invite Model List</h2>

      {confirmedRequests.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold mb-2">Final Confirmation Completion List</h3>
          <div className="rounded-md border overflow-auto max-h-[calc(50vh-100px)]">
            {renderModelRequestTable(confirmedRequests, true)}
          </div>
        </div>
      )}

      {pendingRequests.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold mb-2">List Of Pending Applicants</h3>
          <div className="rounded-md border overflow-auto max-h-[calc(50vh-100px)]">
            {renderModelRequestTable(pendingRequests, false)}
          </div>
        </div>
      )}
    </div>
  )
}
