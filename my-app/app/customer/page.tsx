'use client'
import { useState } from 'react'
import { ChevronRight, FileText, List, Headphones, UserPlus } from 'lucide-react'
import { Button } from "@/components/ui/button"
import MiscellaneousPost from '../UIComponents/MiscellaneousPosts'
import ApplicantSelection from '../UIComponents/applicant-selection'
import JobApplicantsList from '../UIComponents/job-applicant'
import ContractProcess from '../UIComponents/contract-process'
import ModelRequestList from '../UIComponents/ModelRequest'
import ContractStatus from '@/app/UIComponents/contractstatus'
import { AdminChatModal}  from '../UIComponents/adminchat'

interface Applicant {
  id: number
  name: string
  age: number
  gender: string
  experience: string
  phone: string
}

export default function DashboardView() {
  const [currentView, setCurrentView] = useState<'Miscellaneous Post' | 'Applicant Selection' | 'Job Posting Applicants' | 'Model Request List' | 'Contract Process' | 'contractStatus'>('Miscellaneous Post')
  const [selectedApplicants, setSelectedApplicants] = useState<Applicant[]>([])
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null)
  const [selectedContractId, setSelectedContractId] = useState<string | null>(null)
  const [showOnlyConfirmed, setShowOnlyConfirmed] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)

  const handleJobApplicantsView = (jobId: number) => {
    setSelectedJobId(jobId as unknown as string)
    setCurrentView('Job Posting Applicants')
  }

  const handleApplicantSelection = (applicants: Applicant[]) => {
    setSelectedApplicants(applicants)
    setCurrentView('Applicant Selection')
  }

  const handleViewContract = (jobId: string) => {
    setSelectedJobId(jobId)
    setCurrentView('Contract Process')
  }

  const handleViewContractProcess = (contractId: string) => {
    setSelectedContractId(contractId)
    setCurrentView('Contract Process')
  }

  const handleViewConfirmedApplicants = (jobId: number) => {
    setSelectedJobId(jobId as unknown as string) 
    setShowOnlyConfirmed(true)
    setCurrentView('Applicant Selection')
  }

  const renderContent = () => {
    switch (currentView) {
      case 'Miscellaneous Post':
        return <MiscellaneousPost onViewApplicants={handleJobApplicantsView} />
      case 'Applicant Selection':
        return <ApplicantSelection 
          selectedApplicants={selectedApplicants} 
          setCurrentView={setCurrentView}
          showOnlyConfirmed={showOnlyConfirmed}
        />
      case 'Job Posting Applicants':
        return selectedJobId ? (
          <JobApplicantsList 
            jobId={selectedJobId} 
            onNext={handleApplicantSelection}
          />
        ) : null
       case 'Model Request List':
         return <ModelRequestList onMoveToContractProcess={handleViewContractProcess} />
       case 'Contract Process':
        return selectedJobId || selectedContractId ? (
          <ContractProcess 
             jobId={selectedJobId} 
            contractId={selectedContractId}
          />
        ) : null
       case 'contractStatus':
        return (
           <ContractStatus 
             onViewApplicants={handleJobApplicantsView} 
             onViewContract={handleViewContract}
             onViewContractProcess={handleViewContractProcess}
             onViewConfirmedApplicants={handleViewConfirmedApplicants}
           />
         )
      default:
        return <div>No view selected.</div>
    }
  }

  const renderSteps = () => {
    const steps = currentView === 'Model Request List' 
      ? ["Invite Model List", "Contract Process", "Write Review"]
      : ["Miscellaneous Post", "Job Posting Applicants", "Applicant Selection", "Contract Process", "Write Review"];

    return (
      <div className="flex">
        {steps.map((step, index) => {
          const isActive = step === currentView;
          return (
            <button
              key={index}
              className={`flex-1 relative ${
                index === steps.length - 1 ? '' : 'after:content-[">"] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:text-gray-400'
              } ${
                isActive ? 'bg-purple-100' : 'bg-slate-200 hover:bg-slate-300'
              }`}
              onClick={() => setCurrentView(step)}
            >
              <span className="px-4 py-3 block text-sm text-gray-600">
                {step === "Contract Process" ? "Contract Process" : step}
              </span>
            </button>
          );
        })}
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 border-r bg-muted/10">
        <div className="p-4">
          <h2 className="text-lg font-semibold text-purple-600">Customer</h2>
        </div>
        <nav className="space-y-1 p-2">
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-2 text-gray-600 hover:bg-purple-50 hover:text-purple-600"
            onClick={() => setCurrentView('contractStatus')}
          >
            <FileText className="h-5 w-5" />
            Contract Status
          </Button>
          <Button 
            variant="ghost" 
            className={`w-full justify-start gap-2 ${
              currentView === 'Miscellaneous Post'
                ? 'bg-purple-100 text-purple-600'
                : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'
            }`}
            onClick={() => setCurrentView('Miscellaneous Post')}
          >
            <List className="h-5 w-5" />
            Campaign List
          </Button>
          <Button 
            variant="ghost" 
            className={`w-full justify-start gap-2 ${
              currentView === 'Model Request List'
                ? 'bg-purple-100 text-purple-600'
                : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'
            }`}
            onClick={() => setCurrentView('Model Request List')}
          >
            <UserPlus className="h-5 w-5" />
            Model Request List
          </Button>
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-2 text-gray-600 hover:bg-purple-50 hover:text-purple-600"
            onClick={() => setIsChatOpen(true)}
          >
            <Headphones className="h-5 w-5" />
            Customer Support
          </Button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <header className="border-b bg-purple-600 p-4">
          <div className="flex justify-between text-white">
            <h1 className="text-xl font-semibold">GLUCK</h1>
          </div>
        </header>

        {/* Step Display */}
        <div className="w-full">
          {renderSteps()}
        </div>

        {/* Content */}
        {renderContent()}
      </div>
       <AdminChatModal 
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      /> 
    </div>
  )
}
