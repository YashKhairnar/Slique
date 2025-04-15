'use client'
import JobInvitations from "./jobInvitations"
import ContractStatus from "./modelContractStatus"

export default function RenderViewContent({view}){
  switch(view){
    case 'Contract Status':
      return <ContractStatus/>

        
    case 'Job Invitations':
        return <JobInvitations/>

    case 'Customer Support':
        return (<div>Customer Support</div>)
  }
}
