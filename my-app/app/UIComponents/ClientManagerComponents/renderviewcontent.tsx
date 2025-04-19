import ContractStatus from "./contractStatus";
import InvitedModel from "./invitedModels";
import JobPostings from "./jobPostings";

const RenderViewContent = ({view}) => {
  switch(view) {
    case 'Contract Status':
      return <ContractStatus />;
    case 'Job Postings':
      return <JobPostings />;
    case 'Invited Models':
      return <InvitedModel />;
    case 'Customer Support':
      return (<div>Customer Support</div>);
    default:
      return null;
  }
};

export default RenderViewContent;