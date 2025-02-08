import {
    Dialog,
    DialogContent,
    
  } from "@/components/ui/dialog"
  import { Textarea } from "@/components/ui/textarea"
  import { X } from "lucide-react"
  
  interface RequestDetails {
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
  
  interface JobPostingDetailsModalProps {
    isOpen: boolean
    onClose: () => void
    details: RequestDetails | undefined
  }
  
  export function JobPostingDetailsModal({
    isOpen,
    onClose,
    details,
  }: JobPostingDetailsModalProps) {
    if (!details) return null
  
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
        <div className="container mx-auto px-4 py-6 h-full">
            <div className="max-w-3xl mx-auto">
              <div className="space-y-4">
                <div>
                  <h1 className="text-2xl font-bold mb-1">Job Post Details</h1>
                </div>
          <div className="space-y-6">
            <div className="bg-gray-100 p-4 rounded-lg">
              <h2 className="text-xl font-semibold mb-4">Shooting Details</h2>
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
              </div>
            </div>
  
            {details.additionalInfo && (
              <div className="space-y-2">
                <h3 className="font-medium">Additional Information</h3>
                <div className="min-h-[80px] w-full rounded-md border bg-background px-3 py-2 text-sm">
                  <p>{details.additionalInfo}</p>
                </div>
              </div>
            )}
  
            <h3 className="font-medium">Pre-questions Q&A</h3>
            <div className="rounded-lg border bg-card p-6">
              <div className="space-y-4">
                {details.questions.map((item, index) => (
                  <div key={index} className="border-b pb-4 last:border-b-0 last:pb-0">
                    <div>
                      <h4 className="font-medium mb-2">Q: {item.question}</h4>
                      <Textarea
                        placeholder="Enter the answer here"
                        value={item.answer}
                        className="min-h-[60px]" onChange={function (e: React.ChangeEvent<HTMLTextAreaElement>): void {
                          throw new Error("Function not implemented.")
                        } }                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </div>
          </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }
  