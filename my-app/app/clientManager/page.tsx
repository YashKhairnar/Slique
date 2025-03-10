'use client'
import { useState } from "react"
import ContractStatus from "../UIComponents/ClientManagerComponents/contractStatus"
import JobPostings from "../UIComponents/ClientManagerComponents/jobPostings"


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
        return (<div>Invited Models</div>)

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

  return(
    <div className="flex w-full h-screen">
      {/* options */}
      <div className="w-1/5 border border-gray-100 border-r-2">
       <div className="text-3xl text-black p-3">GLUCK</div>
       <div className="p-2 mt-10 flex flex-col">
        {views.map((view,index)=>
          <button key={index} className={`p-2 text-xl text-start text-violet-500 rounded-lg text-bold ${selectedView===view? 'bg-gray-200':''}`}
                  onClick={()=>{selectView(view)}}>
           {view}
          </button>
        )}
       </div>
      </div>


      {/* views */}
      <div className="w-4/5 flex-col">
       <div className="bg-violet-500 text-3xl text-white p-3">Client Manager</div>
       <div>
        <RenderViewContent view={selectedView}/>
       </div>
      </div>
    </div>
  )
}