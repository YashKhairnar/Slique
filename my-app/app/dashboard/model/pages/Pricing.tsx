"use client"
import { useState, useEffect } from "react"
import { Trash2 } from "lucide-react"

interface Request {
  id: number
  question: string
  mcqOptions: { id: number; value: string }[]
}

interface PricingPageProps {
  onNext: () => void
  onPrevious: () => void
  onSave: (data: {
    currency: string
    hourlyRate: string
    requests: Request[]
  }) => void
  initialRequests?: Request[]
  initialCurrency?: string
  initialHourlyRate?: string
}

export default function PricingPage({
  onNext,
  onPrevious,
  onSave,
  initialRequests = [{ id: Date.now(), question: "", mcqOptions: [] }],
  initialCurrency = "KRW",
  initialHourlyRate = ""
}: PricingPageProps) {
  const [requests, setRequests] = useState<Request[]>(() => {
    const savedRequests = localStorage.getItem("pricingRequests")
    return savedRequests ? JSON.parse(savedRequests) : initialRequests
  })

  const [currency, setCurrency] = useState(initialCurrency)
  const [hourlyRate, setHourlyRate] = useState(initialHourlyRate)

  useEffect(() => {
    const savedData = localStorage.getItem("pricingData")
    if (savedData) {
      const { currency: savedCurrency, hourlyRate: savedHourlyRate, requests: savedRequests } = JSON.parse(savedData)
      setCurrency(savedCurrency)
      setHourlyRate(savedHourlyRate)
      setRequests(savedRequests)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("pricingData", JSON.stringify({ currency, hourlyRate, requests }))
  }, [currency, hourlyRate, requests])

  const handleAddRequest = () => {
    setRequests([...requests, { id: Date.now(), question: "", mcqOptions: [] }])
  }

  const handleDeleteRequest = (id: number) => {
    setRequests(requests.filter((request) => request.id !== id))
  }

  const handleQuestionChange = (id: number, value: string) => {
    setRequests(requests.map((request) => 
      request.id === id ? { ...request, question: value } : request
    ))
  }

  const handleAddMCQOption = (id: number) => {
    setRequests(requests.map((request) =>
      request.id === id ? {
        ...request,
        mcqOptions: [...request.mcqOptions, { id: Date.now(), value: "" }]
      } : request
    ))
  }

  const handleMCQOptionChange = (requestId: number, optionId: number, value: string) => {
    setRequests(requests.map((request) =>
      request.id === requestId ? {
        ...request,
        mcqOptions: request.mcqOptions.map((option) =>
          option.id === optionId ? { ...option, value } : option
        )
      } : request
    ))
  }

  const handleDeleteMCQOption = (requestId: number, optionId: number) => {
    setRequests(requests.map((request) =>
      request.id === requestId ? {
        ...request,
        mcqOptions: request.mcqOptions.filter((option) => option.id !== optionId)
      } : request
    ))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ currency, hourlyRate, requests })
  }

  return (
    
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-bold text-purple-800 mb-6">Edit Pricing Information</h2>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white"
              >
                <option value="USD">US Dollar (USD)</option>
                <option value="KRW">South Korean Won (KRW)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Hourly Rate</label>
              <input
                type="number"
                placeholder="Enter hourly rate"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(e.target.value)}
                className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
              <p className="text-sm text-gray-500 mt-2">Minimum hourly rate: 50,000 KRW</p>
            </div>
          </div>

          <div className="border-t pt-8">
            <h3 className="text-lg font-semibold text-purple-800 mb-6">Pre-work Requests</h3>
            
            <div className="space-y-6">
              {requests.map((request) => (
                <div key={request.id} className="bg-gray-50 rounded-lg p-6 relative group">
                  <button
                    type="button"
                    onClick={() => handleDeleteRequest(request.id)}
                    className="absolute top-4 right-4 text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Question</label>
                      <input
                        placeholder="Enter your question for the client"
                        value={request.question}
                        onChange={(e) => handleQuestionChange(request.id, e.target.value)}
                        className="w-full p-2.5 border rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      />
                    </div>

                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <label className="text-sm font-medium text-gray-700">Answer Options</label>
                        <button
                          type="button"
                          onClick={() => handleAddMCQOption(request.id)}
                          className="text-sm text-purple-600 hover:text-purple-700 flex items-center gap-1"
                        >
                          <span>+ Add Option</span>
                        </button>
                      </div>

                      {request.mcqOptions.map((option) => (
                        <div key={option.id} className="flex items-center gap-3">
                          <input
                            value={option.value}
                            onChange={(e) => handleMCQOptionChange(request.id, option.id, e.target.value)}
                            placeholder="Enter option text"
                            className="flex-1 p-2 border rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                          />
                          <button
                            type="button"
                            onClick={() => handleDeleteMCQOption(request.id, option.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAddRequest}
              className="w-full mt-6 py-2 px-4 border-2 border-dashed border-gray-300 rounded-lg text-purple-600 hover:border-purple-500 hover:bg-purple-50 transition-colors"
            >
              + Add New Request
            </button>
          </div>

          <div className="border-t pt-8 flex justify-between items-center">
            <button
              type="button"
              onClick={onPrevious}
              className="px-6 py-2.5 text-gray-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Back
            </button>
            
            <div className="flex gap-4">
              <button
                type="submit"
                className="px-6 py-2.5 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={onNext}
                className="px-6 py-2.5 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        </form>
      </div>
  
  )
}