import { useState } from 'react'
import { Button } from "@/components/ui/button"
import Badge  from "@/components/ui/badge"
import { RequestDetailsModal } from './request-details'

interface Model {
  id: number
  companyName: string
  customerReview: string
  category: string
  status: 'Pending' | 'Confirmed' | 'Declined'
  requestDetails: {
    shootingTime: string
    shootingType: string
    usagePeriod: string
    countryOfUse: string
    usagePurpose: string
    shootingLocation: string
    otherOptions: string
    multipleBrands: boolean
    expectedShootingDate: string
    questions: {
      question: string
      answer: string
    }[]
  }
}

interface ModelSelectionProps {
  onMoveToContractProcess: (contractId: string) => void;
}

const sampleModels: Model[] = [
  {
    id: 1,
    companyName: "ABC Advertising",
    customerReview: "4.2/5",
    category: "Advertising",
    status: "Pending",
    requestDetails: {
      shootingTime: "5 hours",
      shootingType: "Video",
      usagePeriod: "6 months",
      countryOfUse: "Domestic",
      usagePurpose: "Digital + Sponsored Ads",
      shootingLocation: "Seoul",
      otherOptions: "None",
      multipleBrands: true,
      expectedShootingDate: "2025. 1. 15.",
      questions: [
        {
          question: "Can you provide basic makeup and styling if needed?",
          answer: "Yes, I can."
        },
        {
          question: "Can you speak Korean for the shoot?",
          answer: "Yes, I can."
        },
        {
          question: "Do you have any skin sensitivities or allergies related to special makeup?",
          answer: "No."
        }
      ]
    }
  },
  {
    id: 2,
    companyName: "XYZ Fashion",
    customerReview: "4.8/5",
    category: "Fashion",
    status: "Confirmed",
    requestDetails: {
      shootingTime: "6 hours",
      shootingType: "Photo",
      usagePeriod: "3 months",
      countryOfUse: "International",
      usagePurpose: "Print + Digital",
      shootingLocation: "Busan",
      otherOptions: "Outdoor shooting",
      multipleBrands: false,
      expectedShootingDate: "2025. 2. 20.",
      questions: [
        {
          question: "Do you have overseas shooting experience?",
          answer: "Yes, I do."
        },
        {
          question: "Can you shoot in swimwear?",
          answer: "Yes, I can."
        },
        {
          question: "Can you follow special diet or exercise requirements for the shoot?",
          answer: "Yes, I can if required for the shoot."
        }
      ]
    }
  },
  {
    id: 3,
    companyName: "123 Beauty",
    customerReview: "4.5/5",
    category: "Beauty",
    status: "Declined",
    requestDetails: {
      shootingTime: "4 hours",
      shootingType: "Video + Photo",
      usagePeriod: "12 months",
      countryOfUse: "Domestic + Asia",
      usagePurpose: "TV Commercial + Digital",
      shootingLocation: "Jeju Island",
      otherOptions: "Underwater shooting",
      multipleBrands: true,
      expectedShootingDate: "2025. 3. 10.",
      questions: [
        {
          question: "Do you have experience in underwater shooting?",
          answer: "Yes, I do."
        },
        {
          question: "Do you have any special skin care or makeup techniques?",
          answer: "Yes, I have a professional skincare routine."
        },
        {
          question: "Are you physically prepared for long shooting hours?",
          answer: "Yes, I am training to prepare for long hours."
        }
      ]
    }
  },
]

export default function ModelSelection({ onMoveToContractProcess }: ModelSelectionProps) {
  const [models, setModels] = useState<Model[]>(sampleModels)
  const [selectedModel, setSelectedModel] = useState<Model | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleDecision = (id: number, decision: 'approve' | 'reject') => {
    setModels(models.map(model =>
      model.id === id ? { ...model, status: decision === 'approve' ? 'Confirmed' : 'Declined' } : model
    ))
    setIsModalOpen(false)
  }

  const handleMoveToContract = (id: string) => {
    console.log(`Moving model ${id} to contract process`)
    onMoveToContractProcess(id)
  }

  const handleViewRequest = (model: Model) => {
    setSelectedModel(model)
    setIsModalOpen(true)
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">List of Requests</h2>
      
      {/* Approved Models */}
      <h3 className="text-xl font-semibold mb-2">Approved Requests</h3>
      <div className="rounded-md border overflow-x-auto mb-8">
        <table className="min-w-full table-auto border-seperate borde-spacing-y-1">
          <thead>
            <tr className='hover:bg-gray-50'>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Company Name</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Customer Review</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Expected Shooting Date</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Shooting Time</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Shooting Type</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Usage Period</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Country of Use</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Usage Purpose</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Shooting Location</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Other Options</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Multiple Brands</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Status</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Request Details</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Move to Contract Process</th>
            </tr>
          </thead>
          <tbody>
            {models.filter(model => model.status === 'Confirmed').map((model) => (
              <tr key={model.id} className='hover:bg-gray-50'>
                <td className="px-4 py-2 border-y">{model.companyName}</td>
                <td className="px-4 py-2 border-y">{model.customerReview}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.expectedShootingDate}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.shootingTime}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.shootingType}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.usagePeriod}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.countryOfUse}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.usagePurpose}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.shootingLocation}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.otherOptions}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.multipleBrands ? 'Yes' : 'No'}</td>
                <td className="px-4 py-2 border-y">
                  <Badge
                    variant={model.status === 'Confirmed' ? 'default' :
                            model.status === 'Declined' ? 'outline' :
                            'secondary'}
                    className={model.status === 'Declined' ? 'border-red-500 text-red-500' : ''}
                  >
                    {model.status}
                  </Badge>
                </td>
                <td className="px-4 py-2 border-y">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewRequest(model)}
                  >
                    Review Request
                  </Button>
                </td>
                <td className="px-4 py-2 border-y">
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleMoveToContract(model.id.toString())}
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

      {/* Other Models */}
      <h3 className="text-xl font-semibold mb-2">Requests</h3>
      <div className="rounded-md border overflow-x-auto">
        <table className="min-w-full table-auto border-seperate borde-spacing-y-1">
          <thead>
            <tr className='hover:bg-gray-50'>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Company Name</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Customer Review</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Expected Shooting Date</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Shooting Time</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Shooting Type</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Usage Period</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Country of Use</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Usage Purpose</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Shooting Location</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Other Options</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Multiple Brands</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Status</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Request Details</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-500 border-y">Move to Contract Process</th>
            </tr>
          </thead>
          <tbody>
            {models.filter(model => model.status !== 'Confirmed').map((model) => (
              <tr key={model.id} className='hover:bg-gray-50'>
                <td className="px-4 py-2 border-y">{model.companyName}</td>
                <td className="px-4 py-2 border-y">{model.customerReview}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.expectedShootingDate}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.shootingTime}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.shootingType}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.usagePeriod}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.countryOfUse}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.usagePurpose}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.shootingLocation}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.otherOptions}</td>
                <td className="px-4 py-2 border-y">{model.requestDetails.multipleBrands ? 'Yes' : 'No'}</td>
                <td className="px-4 py-2 border-y">
                  <Badge
                    variant={model.status === 'Confirmed'? 'default' :
                            model.status === 'Declined' ? 'outline' :
                            'secondary'}
                    className={model.status === 'Declined' ? 'border-red-500 text-red-500' : ''}
                  >
                    {model.status}
                  </Badge>
                </td>
                <td className="px-4 py-2 border-y">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewRequest(model)}
                  >
                    Review Request
                  </Button>
                </td>
                <td className="px-4 py-2 border-y">
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleMoveToContract(model.status)}
                    disabled={model.status !== 'Confirmed'}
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

      {selectedModel && (
        <RequestDetailsModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          details={selectedModel.requestDetails}
          onDecision={(decision) => handleDecision(selectedModel.id, decision)}
        />
      )}
    </div>
  )
}
