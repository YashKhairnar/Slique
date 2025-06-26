"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Trash2, Edit, Plus, X } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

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
  initialRequests = [
    {
      id: 1,
      question: "What is your preferred shooting style?",
      mcqOptions: [
        { id: 1, value: "Studio" },
        { id: 2, value: "Outdoor" },
        { id: 3, value: "Mixed" },
      ],
    },
    {
      id: 2,
      question: "How many outfit changes do you require?",
      mcqOptions: [
        { id: 1, value: "1-2" },
        { id: 2, value: "3-4" },
        { id: 3, value: "5+" },
      ],
    },
  ],
  initialCurrency = "KRW",
  initialHourlyRate = "100000",
}: PricingPageProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [requests, setRequests] = useState<Request[]>(initialRequests)
  const [currency, setCurrency] = useState(initialCurrency)
  const [hourlyRate, setHourlyRate] = useState(initialHourlyRate)
  const [editingRequest, setEditingRequest] = useState<Request | null>(null)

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
    setRequests(requests.map((request) => (request.id === id ? { ...request, question: value } : request)))
  }

  const handleAddMCQOption = (id: number) => {
    setRequests(
      requests.map((request) =>
        request.id === id
          ? {
              ...request,
              mcqOptions: [...request.mcqOptions, { id: Date.now(), value: "" }],
            }
          : request,
      ),
    )
  }

  const handleMCQOptionChange = (requestId: number, optionId: number, value: string) => {
    setRequests(
      requests.map((request) =>
        request.id === requestId
          ? {
              ...request,
              mcqOptions: request.mcqOptions.map((option) => (option.id === optionId ? { ...option, value } : option)),
            }
          : request,
      ),
    )
  }

  const handleDeleteMCQOption = (requestId: number, optionId: number) => {
    setRequests(
      requests.map((request) =>
        request.id === requestId
          ? {
              ...request,
              mcqOptions: request.mcqOptions.filter((option) => option.id !== optionId),
            }
          : request,
      ),
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ currency, hourlyRate, requests })
    setIsEditing(false)
  }

  const handleEditRequest = (request: Request) => {
    setEditingRequest({ ...request })
  }

  const handleSaveEditedRequest = () => {
    if (editingRequest) {
      setRequests(requests.map((request) => (request.id === editingRequest.id ? editingRequest : request)))
      setEditingRequest(null)
    }
  }

  if (!isEditing) {
    return (
      <Card  >
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl font-semibold text-purple-900">Pricing Information</h2>
            <Button variant="ghost" onClick={() => setIsEditing(true)}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Details
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-6">
            <div className="space-y-2">
              <Label className="text-gray-500">Currency</Label>
              <p className="font-medium">{currency}</p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Hourly Rate</Label>
              <p className="font-medium">
                {hourlyRate} {currency}
              </p>
            </div>

            <div className="col-span-2 space-y-2">
              <Label className="text-gray-500">Pre-work Requests</Label>
              {requests.map((request, index) => (
                <Card key={request.id} className="mt-2">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <p className="font-medium">
                        {index + 1}. {request.question}
                      </p>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => handleEditRequest(request)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Edit Pre-work Request</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4 mt-4">
                            <Input
                              value={editingRequest?.question || ""}
                              onChange={(e) =>
                                setEditingRequest((prev) => (prev ? { ...prev, question: e.target.value } : null))
                              }
                              placeholder="Enter your question for the client"
                            />
                            {editingRequest?.mcqOptions.map((option, index) => (
                              <div key={option.id} className="flex items-center gap-2">
                                <Input
                                  value={option.value}
                                  onChange={(e) =>
                                    setEditingRequest((prev) =>
                                      prev
                                        ? {
                                            ...prev,
                                            mcqOptions: prev.mcqOptions.map((o, i) =>
                                              i === index ? { ...o, value: e.target.value } : o,
                                            ),
                                          }
                                        : null,
                                    )
                                  }
                                  placeholder="Enter option text"
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  onClick={() =>
                                    setEditingRequest((prev) =>
                                      prev
                                        ? {
                                            ...prev,
                                            mcqOptions: prev.mcqOptions.filter((_, i) => i !== index),
                                          }
                                        : null,
                                    )
                                  }
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            ))}
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                setEditingRequest((prev) =>
                                  prev
                                    ? {
                                        ...prev,
                                        mcqOptions: [...prev.mcqOptions, { id: Date.now(), value: "" }],
                                      }
                                    : null,
                                )
                              }
                            >
                              <Plus className="h-4 w-4 mr-2" />
                              Add Option
                            </Button>
                            <Button onClick={handleSaveEditedRequest} className="w-full">
                              Save Changes
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                    <ul className="list-disc list-inside mt-2">
                      {request.mcqOptions.map((option) => (
                        <li key={option.id}>{option.value}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold text-purple-900">Edit Pricing Information</h2>
            <Button variant="ghost" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger id="currency">
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">US Dollar (USD)</SelectItem>
                  <SelectItem value="KRW">South Korean Won (KRW)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="hourlyRate">Hourly Rate</Label>
              <Input
                id="hourlyRate"
                type="number"
                placeholder="Enter hourly rate"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(e.target.value)}
              />
              <p className="text-sm text-gray-500">Minimum hourly rate: 50,000 KRW</p>
            </div>
          </div>

          <div className="border-t pt-8">
            <h3 className="text-lg font-semibold text-purple-800 mb-6">Pre-work Requests</h3>

            <div className="space-y-6">
              {requests.map((request) => (
                <Card key={request.id} className="relative group">
                  <CardContent className="p-6">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteRequest(request.id)}
                      className="absolute top-2 right-2 text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor={`question-${request.id}`}>Question</Label>
                        <Input
                          id={`question-${request.id}`}
                          placeholder="Enter your question for the client"
                          value={request.question}
                          onChange={(e) => handleQuestionChange(request.id, e.target.value)}
                        />
                      </div>

                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <Label>Answer Options</Label>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => handleAddMCQOption(request.id)}
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Add Option
                          </Button>
                        </div>

                        {request.mcqOptions.map((option) => (
                          <div key={option.id} className="flex items-center gap-3">
                            <Input
                              value={option.value}
                              onChange={(e) => handleMCQOptionChange(request.id, option.id, e.target.value)}
                              placeholder="Enter option text"
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteMCQOption(request.id, option.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button type="button" variant="outline" onClick={handleAddRequest} className="w-full mt-6">
              <Plus className="h-4 w-4 mr-2" />
              Add New Request
            </Button>
          </div>

          <div className="border-t pt-8 flex justify-between items-center">
            <Button type="button" variant="outline" onClick={onPrevious}>
              Back
            </Button>

            <div className="flex gap-4">
              <Button type="submit">Save Changes</Button>
              <Button type="button" onClick={onNext}>
                Next
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

