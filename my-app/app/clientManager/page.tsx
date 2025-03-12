'use client'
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
  
}