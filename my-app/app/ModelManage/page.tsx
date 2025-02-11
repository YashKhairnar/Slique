"use client";
import { useState } from 'react';
import { ChevronRight, FileText, List, Headphones, UserPlus } from 'lucide-react'
import { Button } from "@/components/ui/button"
import ModelRequestList from '../UIComponents/model-request-list';
import ContractProcess from '../UIComponents/contract-process';
import ModelSelection from '../UIComponents/customer-request';
import ContractStatus from '../UIComponents/Contract-statuss';
import { AdminChatModal } from '../UIComponents/adminchat';

export default function Dashboard() {
    const [currentView, setCurrentView] = useState('Contract Status')
    const [selectedJobId, setSelectedJobId] = useState<number | null>(null);
    const [isChatOpen, setIsChatOpen] = useState(false)
  
    const handleJobApplicantsView = (jobId: string) => {
      setSelectedJobId(parseInt(jobId, 10)); 
      setCurrentView('Job Posting Applicants')
    }
  
    const handleMoveToContractProcess = (contractId: string | number) => {
      console.log(`Moving to contract process for contract ${contractId}`);
      setSelectedJobId(typeof contractId === 'number' ? contractId : parseInt(contractId, 10));
      setCurrentView('Contract In Progress');
    };
  
    const handleViewApplicants = (jobId: string) => {
      console.log(`Viewing applicants for job ${jobId}`)
      // Implement the logic to view applicants
    }
  
    const handleViewContract = (jobId: string) => {
      console.log(`Viewing contract for job ${jobId}`)
      // Implement the logic to view contract
    }
  
    const handleViewContractProcess = (contractId: string) => {
      console.log(`Viewing contract process for contract ${contractId}`)
      // Implement the logic to view contract process
    }
  
    const handleViewConfirmedApplicants = (jobId: string) => {
      console.log(`Viewing confirmed applicants for job ${jobId}`)
      // Implement the logic to view confirmed applicants
    }
  
    const renderContent = () => {
      switch (currentView) {
        case 'Contract Status':
          return <ContractStatus 
            onViewApplicants={handleViewApplicants}
            onViewContract={handleViewContract}
            onViewContractProcess={handleViewContractProcess}
            onViewConfirmedApplicants={handleViewConfirmedApplicants}
            onMoveToContractProcess={handleMoveToContractProcess} // New prop added
          />
        case 'List of Jobs Applied For':
          return <ModelRequestList onViewApplicants={handleJobApplicantsView} onMoveToContractProcess={handleMoveToContractProcess} />
        case 'Contract In Progress':
          return <ContractProcess jobId={selectedJobId} />;
        case 'Model Selection':
        case 'Client Request':
          return <ModelSelection onMoveToContractProcess={handleMoveToContractProcess} />
        case 'Write a Review':
          return <div>Write Review</div>
        default:
          return <div>No view selected.</div>
      }
    }
  
    const renderSteps = () => {
      const steps = currentView === 'Model Selection' || currentView === 'Client Request'
        ? ["Client Request", "Contract In Progress", "Write a Review"]
        : ["List of Jobs Applied For", "Contract In Progress", "Write a Review"];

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
                    {step}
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
              <h2 className="text-lg font-semibold text-purple-600">Model</h2>
            </div>
            <nav className="space-y-1 p-2">
              <Button 
                variant="ghost" 
                className={`w-full justify-start gap-2 ${
                  currentView === 'Contract Status'
                    ? 'bg-purple-100 text-purple-600'
                    : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'
                }`}
                onClick={() => setCurrentView('Contract Status')}
              >
                <FileText className="h-5 w-5" />
                Contract Status
              </Button>
              <Button 
                variant="ghost" 
                className={`w-full justify-start gap-2 ${
                  currentView === 'List of Jobs Applied For' || currentView === 'Contract In Progress' || currentView === 'Write Review'
                    ? 'bg-purple-100 text-purple-600'
                    : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'
                }`}
                onClick={() => setCurrentView('List of Jobs Applied For')}
              >
                <List className="h-5 w-5" />
                Model Job Posts
              </Button>
              <Button 
                variant="ghost" 
                className={`w-full justify-start gap-2 ${
                  currentView === 'Model Selection' || currentView === 'Client Request'
                    ? 'bg-purple-100 text-purple-600'
                    : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'
                }`}
                onClick={() => setCurrentView('Client Request')}
              >
                <UserPlus className="h-5 w-5" />
                Customer Request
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
      

    <div className="flex-1">
      <header className="border-b bg-purple-600 p-4">
        <div className="flex justify-between text-white">
          <h1 className="text-xl font-semibold">GLUCK</h1>
        </div>
      </header>
      <div className="w-full">
          {renderSteps()}
        </div>

        {renderContent()}
      </div>
      <AdminChatModal 
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      /> 
    </div>
    
  );
}
