'use client'
<<<<<<< HEAD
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

interface Applicant {
  id: number;
  name: string;
  age: number;
  gender: string;
  experience: string;
  phone: string;
}



export default function DashboardView() {
  const { data: session } = useSession();
  const clientId = session?.user?.id;
  const router = useRouter()

  const [jobs, setJobs] = useState([]);
  const [currentView, setCurrentView] = useState<'Miscellaneous Post' | 'Applicant Selection' | 'Job Posting Applicants' | 'Model Request List' | 'Contract Process' | 'contractStatus'>('contractStatus');
  const [selectedApplicants, setSelectedApplicants] = useState<Applicant[]>([]);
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
    setCurrentView('Job Posting Applicants');
  };

  const handleApplicantSelection = (applicants: Applicant[]) => {
    setSelectedApplicants(applicants);
    setCurrentView('Applicant Selection');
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
    setCurrentView('Applicant Selection');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'Miscellaneous Post':
        return <MiscellaneousPost jobs={jobs} onViewApplicants={handleJobApplicantsView} />;
      case 'Applicant Selection':
        // return (
        //   <ApplicantSelection
        //     selectedApplicants={selectedApplicants}
        //     setCurrentView={setCurrentView}
        //     showOnlyConfirmed={showOnlyConfirmed}
        //   />
        // );
      case 'Job Posting Applicants':
        return selectedJobId ? (
          <JobApplicantsList jobId={selectedJobId} onNext={handleApplicantSelection} />
        ) : null;
      case 'Model Request List':
        // return <ModelRequestList onMoveToContractProcess={handleViewContractProcess} />;
      case 'Contract Process':
        // return selectedJobId || selectedContractId ? (
        //   <ContractProcess jobId={selectedJobId} contractId={selectedContractId} />
        // ) : null;
      case 'contractStatus':
        return (
          <ContractStatus
            onViewApplicants={handleJobApplicantsView}
            onViewContract={handleViewContract}
            onViewContractProcess={handleViewContractProcess}
            onViewConfirmedApplicants={handleViewConfirmedApplicants}
          />
        );
      default:
        return <div>No view selected.</div>;
    }
  };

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
            onClick={() => setCurrentView('contractStatus')}
          >
            <FileText />
            <span>Contract Status</span>
          </button>

          <button 
           className="w-full flex items-center justify-start p-2 gap-2 text-gray-600 hover:bg-purple-50 hover:text-purple-600"
            onClick={() => setCurrentView('Miscellaneous Post')}
          >
            <List className="h-5 w-5" />
            Campaign List
          </button>
          
          <button 
            className="w-full flex items-center justify-start p-2 gap-2 text-gray-600 hover:bg-purple-50 hover:text-purple-600"
            onClick={() => setCurrentView('Model Request List')}
          >
            <UserPlus className="h-5 w-5" />
            Model Request List
          </button>

          <button 
            className="w-full flex items-center justify-start p-2 gap-2 text-gray-600 hover:bg-purple-50 hover:text-purple-600"
            onClick={() => setIsChatOpen(true)}
          >
            <Headphones className="h-5 w-5" />
            Customer Support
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
=======
import { useState } from "react"
import ContractStatus from "../UIComponents/ClientManagerComponents/contractStatus"
import JobPostings from "../UIComponents/ClientManagerComponents/jobPostings"
import InvitedModel from "../UIComponents/ClientManagerComponents/invitedModels"


const views = [
  'Contract Status',
  'Job Postings',
  'Invited Models',
  'Customer Support'
]


export function RenderViewContent({view}){
  switch(view){
    case 'Contract Status':
      return <ContractStatus/>

    case 'Job Postings':
        return <JobPostings/>
        
    case 'Invited Models':
        return <InvitedModel/>

    case 'Customer Support':
        return (<div>Customer Support</div>)
  }
}


export default function ClientManager(){
  const [selectedView, setView] = useState<string>(views[0])

  //toggle view 
  function selectView(view){
    setView(view)
  }

  return (
    <div className="flex w-full h-screen">
      {/* Left Sidebar (Sticky) */}
      <div className="w-1/5 border-r-2 border-gray-200 h-screen sticky top-0 p-3 bg-white">
        <div className="text-3xl text-black font-bold">GLUCK</div>
        <div className="mt-10 flex flex-col space-y-2">
          {views.map((view, index) => (
            <button
              key={index}
              className={`p-3 text-lg text-start rounded-lg font-semibold transition-all ${
                selectedView === view ? 'bg-gray-200 text-violet-700' : 'text-violet-500 hover:bg-gray-100'
              }`}
              onClick={() => selectView(view)}
            >
              {view}
            </button>
          ))}
        </div>
      </div>
  
      {/* Right Content (Scrollable) */}
      <div className="w-4/5 flex flex-col h-screen">
        {/* Header */}
        <div className="bg-violet-500 text-3xl text-white p-4 font-bold shadow-md">
          Client Manager
        </div>
  
        {/* View Content (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-4">
          <RenderViewContent view={selectedView} />
        </div>
      </div>
    </div>
  );
  
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
}