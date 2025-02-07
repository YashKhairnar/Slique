import {
    Dialog,
    DialogContent,
  } from "@/components/ui/dialog"
  import { Button } from "@/components/ui/button"
  import { X } from 'lucide-react'
  import { Textarea } from "@/components/ui/textarea"
  import { useState } from 'react'
  
  interface RequestDetails {
    shootingTime: string
    shootingType: string
    usagePeriod: string
    countryOfUse: string
    usagePurpose: string
    shootingLocation: string
    otherOptions: string
    expectedShootingDate: string
    deadlineForRecruitment: string
    additionalInfo?: string
    questions: {
      question: string
      answer: string
    }[]
  }
  
  interface RequestDetailsModalProps {
    isOpen: boolean
    onClose: () => void
    details: RequestDetails
    onDecision: (decision: 'approve' | 'reject') => void
  }
  
  export function RequestDetailsModal({
    isOpen,
    onClose,
    details,
    onDecision,
  }: RequestDetailsModalProps) {
    const [answers, setAnswers] = useState<{ [key: string]: string }>(
      details.questions.reduce((acc, q, idx) => ({
        ...acc,
        [idx]: q.answer
      }), {})
    )
    const [decision, setDecision] = useState<'approve' | 'reject' | null>(null);
  
    const handleAnswerChange = (index: number, value: string) => {
      setAnswers(prev => ({
        ...prev,
        [index]: value
      }))
    }
  
    const handleApprove = () => {
      console.log('Approved', answers);
      onDecision('approve');
      setDecision(null);
      onClose();
    }
  
    const handleReject = () => {
      console.log('Rejected');
      onDecision('reject');
      setDecision(null);
      onClose();
    }
  
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <button 
         onClick={onClose} 
         className="absolute top-10 right-96 text-gray-500 hover:text-gray-700 rounded-full p-2 "
         aria-label="Close"
         >
         <X size={20} />
         </button>
          <div className="container mx-auto px-4 py-8 h-full">
            <div className="max-w-3xl mx-auto">
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold mb-1">Model Request Detail</h1>
                  <p className="text-gray-500">Review the details of the customer request and answer questions</p>
                </div>
  
                <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
                  <div className="space-y-6">
                    <div className="bg-gray-100 p-4 rounded-lg">
                      <h2 className="text-xl font-semibold mb-4">Request Shooting Details</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white p-3 rounded shadow">
                          <p className="text-sm text-gray-600">Shooting Time</p>
                          <p className="font-medium mt-1">{details.shootingTime}</p>
                        </div>
                        <div className="bg-white p-3 rounded shadow">
                          <p className="text-sm text-gray-600">Shooting Type</p>
                          <p className="font-medium mt-1">{details.shootingType}</p>
                        </div>
                        <div className="bg-white p-3 rounded shadow">
                          <p className="text-sm text-gray-600">Usage Period</p>
                          <p className="font-medium mt-1">{details.usagePeriod}</p>
                        </div>
                        <div className="bg-white p-3 rounded shadow">
                          <p className="text-sm text-gray-600">Country of Use</p>
                          <p className="font-medium mt-1">{details.countryOfUse}</p>
                        </div>
                        <div className="bg-white p-3 rounded shadow">
                          <p className="text-sm text-gray-600">Usage Purpose</p>
                          <p className="font-medium mt-1">{details.usagePurpose}</p>
                        </div>
                        <div className="bg-white p-3 rounded shadow">
                          <p className="text-sm text-gray-600">Shooting Location</p>
                          <p className="font-medium mt-1">{details.shootingLocation}</p>
                        </div>
                        <div className="bg-white p-3 rounded shadow">
                          <p className="text-sm text-gray-600">Other Options</p>
                          <p className="font-medium mt-1">{details.otherOptions}</p>
                        </div>
                        <div className="bg-white p-3 rounded shadow">
                          <p className="text-sm text-gray-600">Expected Shooting Date</p>
                          <p className="font-medium mt-1">{details.expectedShootingDate}</p>
                        </div>
                        <div className="bg-white p-3 rounded shadow">
                          <p className="text-sm text-gray-600">Deadline for Recruitment</p>
                          <p className="font-medium mt-1">{details.deadlineForRecruitment}</p>
                        </div>
                      </div>
                    </div>
  
                    <div className="space-y-2">
                      <h3 className="font-medium">Additional Information</h3>
                      <div className="min-h-[80px] w-full rounded-md border bg-background px-3 py-2 text-sm">
                        <p>Brand name : Google Playstore shooting . Website : www.google.com The wardrobe for the shoot will consist of casual and semi-formal styles, featuring outfits provided by the brand. The overall concept aims to capture a vibrant and sophisticated urban vibe.</p>
                      </div>
                    </div>
                     <h3 className="font-medium">Pre-questions Q&A</h3>
                    <div className="rounded-lg border bg-card p-6">
                      <div className="space-y-4">
                        {details.questions.map((item, index) => (
                          <div key={index} className="border-b pb-4 last:border-b-0 last:pb-0">
                            <div>
                              <h4 className="font-medium mb-2">Q: {item.question}</h4>
                              <Textarea
                                placeholder="Enter your answer"
                                value={answers[index]}
                                onChange={(e) => handleAnswerChange(index, e.target.value)}
                                className="min-h-[60px]"                           
                                 />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                      <h3 className="font-medium">Please make a decision on the shooting request below!</h3>
                    <div className="rounded-lg border bg-card p-6">
                      <div className="flex gap-4 mb-4">
                        <Button 
                          onClick={() => setDecision('approve')}
                          className={`flex-1 py-6 text-lg ${
                            decision === 'approve' 
                              ? 'bg-[#2DD4BF] hover:bg-[#14B8A6] text-white' 
                              : 'bg-gray-200 text-gray-700'
                          }`}
                        >
                          Approve
                        </Button>
                        <Button 
                          onClick={() => setDecision('reject')}
                          className={`flex-1 py-6 text-lg ${
                            decision === 'reject' 
                              ? 'bg-red-500 hover:bg-red-600 text-white' 
                              : 'bg-gray-200 text-gray-700'
                          }`}
                        >
                          Reject
                        </Button>
                      </div>
                    
                    </div>
                      <Button 
                        onClick={() => {
                          if (decision === 'approve') handleApprove();
                          else if (decision === 'reject') handleReject();
                        }}
                        disabled={!decision}
                        className="w-full py-4 text-lg bg-blue-500 hover:bg-blue-600 text-white disabled:bg-gray-300 disabled:text-gray-500"
                      >
                        Submit
                      </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }
  
  