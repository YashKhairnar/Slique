'use client'
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { ChevronRight, FileText, List, Headphones, UserPlus } from 'lucide-react';
import MiscellaneousPost from '@/app/UIComponents/ManagerComponents/MiscellaneousPosts';
import ApplicantSelection from '@/app/UIComponents/ManagerComponents/applicant-selection';
import JobApplicantsList from '@/app/UIComponents/ManagerComponents/job-applicant';
import ContractProcess from '@/app/UIComponents/ManagerComponents/contract-process';
import ModelRequestList from '@/app/UIComponents/ManagerComponents/ModelRequest';
import ContractStatus from '@/app/UIComponents/ManagerComponents/contractstatus';
import { AdminChatModal } from '@/app/UIComponents/ManagerComponents/adminchat';
import { useRouter } from 'next/navigation';
import { CiHome } from "react-icons/ci";




export default function DashboardView() {
  const { data: session } = useSession();
  const clientId = session?.user?.id;
  const router = useRouter()

  const [jobs, setJobs] = useState([]);
  const [currentView, setCurrentView] = useState<'Job Posts' | 'Job Applicants' | 'Selection of Applicants' | 'Contract Process' | 'Write a Review' | 'Invite Model List' | 'Contract Status' >('Contract Status');
  
  const [selectedApplicants, setSelectedApplicants] = useState([]);
  const [confirmedApplicants, setConfirmedApplicants] = useState([])
  
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [selectedContractId, setSelectedContractId] = useState<string | null>(null);
  
  const [showOnlyConfirmed, setShowOnlyConfirmed] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  //to fetch jobs of that client
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch(`/api/getJobs?clientId=${clientId}`);
        if (!response.ok) throw new Error('Failed to fetch jobs');
        const data = await response.json();
        setJobs(data);
      } catch (error) {
        console.error('Error fetching jobs:', error);
      }
    };
    fetchJobs();
  }, [clientId]);
  
  const handleJobApplicantsView = (jobId:string) => {
    setSelectedJobId(jobId);
    setCurrentView('Job Applicants');
  };

  const handleApplicantSelection = (applicants) => {
    setSelectedApplicants(applicants);
    setCurrentView('Selection of Applicants');
  };

  const handleViewContract = (jobId: string) => {
    setSelectedJobId(jobId);
    setCurrentView('Contract Process');
  };

  const handleViewContractProcess = (contractId: string) => {
    setSelectedContractId(contractId);
    setCurrentView('Contract Process');
  };

  const handleViewConfirmedApplicants = (jobId: number) => {
    setSelectedJobId(jobId.toString());
    setShowOnlyConfirmed(true);
    setCurrentView('Selection of Applicants');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'Contract Status':
        return (
          <ContractStatus
            onViewApplicants={handleJobApplicantsView}
            onViewContract={handleViewContract}
            onViewContractProcess={handleViewContractProcess}
            onViewConfirmedApplicants={handleViewConfirmedApplicants}
            jobs={jobs}
          />
        );
        
      case 'Job Posts':
        return <MiscellaneousPost jobs={jobs} onViewApplicants={handleJobApplicantsView} />;
      
      case 'Job Applicants':
        return selectedJobId ? (
          <JobApplicantsList jobId={selectedJobId} onNext={handleApplicantSelection} />
        ) : null;

      case 'Selection of Applicants':
          return (
            <ApplicantSelection
              selectedApplicants={selectedApplicants}
              setCurrentView={setCurrentView}
              // showOnlyConfirmed={showOnlyConfirmed}
            />
          );

      case 'Contract Process':
            return selectedJobId || selectedContractId ? (
              <ContractProcess jobId={selectedJobId} contractId={selectedContractId} confirmedApplicants={confirmedApplicants} setConfirmedApplicants={setConfirmedApplicants}/>
            ) : null;

      case 'Invite Model List':
        // return <ModelRequestList onMoveToContractProcess={handleViewContractProcess} />;
      
      
      default:
        return <div>No view selected.</div>;
    }
  };

  const renderSteps = () => {
   
    const steps = currentView === 'Invite Model List'
    ? ["Invite Model List", "Contract Process", "Write Review"]
    : currentView === 'Job Posts'
      ? ["Miscellaneous Post", "Job Posting Applicants", "Applicant Selection", "Contract Process", "Write Review"]
      : [];

    return (
      <div className="flex">
        {steps.map((step, index) => {
          const isActive = step === currentView;
          return (
            <div
              key={index}
              className={`flex-1 relative ${
                index === steps.length - 1 ? '' : 'after:content-[">"] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:text-gray-400'
              } ${
                isActive ? 'bg-purple-100' : 'bg-slate-200 hover:bg-slate-300'
              }`}
            >
              <span className="px-4 py-3 block text-sm text-gray-600">
                {step === "Contract Process" ? "Contract Process" : step}
              </span>
            </div>
          );
        })}
      </div>
    )
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 border-r bg-muted/10">
        <div className="p-4">
          <h2 className="text-2xl font-semibold text-purple-600 py-4 hover:cursor-pointer">GLUCK</h2>
         
        </div>

        <nav className="space-y-2 p-2">
          <button 
            className="w-full flex items-center justify-start p-2 gap-2 text-gray-600 hover:bg-purple-50 hover:text-purple-600"
            onClick={() => setCurrentView('Contract Status')}
          >
            <FileText />
            <span>Contract Status</span>
          </button>

          <button 
           className="w-full flex items-center justify-start p-2 gap-2 text-gray-600 hover:bg-purple-50 hover:text-purple-600"
            onClick={() => setCurrentView('Job Posts')}
          >
            <List className="h-5 w-5" />
            <span>Campaign List</span>
          </button>
          
          <button 
            className="w-full flex items-center justify-start p-2 gap-2 text-gray-600 hover:bg-purple-50 hover:text-purple-600"
            onClick={() => setCurrentView('Invite Model List')}
          >
            <UserPlus className="h-5 w-5" />
            <span>Invited Models List</span>
          </button>

          <button 
            className="w-full flex items-center justify-start p-2 gap-2 text-gray-600 hover:bg-purple-50 hover:text-purple-600"
            onClick={() => setIsChatOpen(true)}
          >
            <Headphones className="h-5 w-5" />
            <span>Customer Support</span>
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <header className="border-b bg-purple-600 p-4">
          <div className="flex justify-between text-white">
            <h1 className="text-xl font-semibold">Client Manager</h1>
            <CiHome size={28} style={{strokeWidth:1}} onClick={()=>router.push('/')}/>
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
  );
}