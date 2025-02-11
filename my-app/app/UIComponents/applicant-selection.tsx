import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Download, Eye, UserCircle2, MessageCircle, Camera } from 'lucide-react';
import { QuestionModal } from '@/app/UIComponents/question-model';
import { ConfirmationModal } from '@/app/UIComponents/confirmation-model';

interface Applicant {
  id: number;
  name: string;
  age: number;
  gender: string;
  experience: string;
  phone: string;
}


const sampleConfirmedApplicant: Applicant = {
  id: 1001,
  name: "Hwang Seoyoon",
  age: 28,
  gender: "Female",
  experience: "3 years",
  phone: "010-1234-5678"
};

interface ApplicantSelectionProps {
  selectedApplicants: Applicant[];
  setCurrentView: (view: string) => void;
}

export default function ApplicantSelection({selectedApplicants, setCurrentView, }: ApplicantSelectionProps) {
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);
  const [confirmedApplicants, setConfirmedApplicants] = useState<Applicant[]>([sampleConfirmedApplicant]);
  const [remainingApplicants, setRemainingApplicants] = useState<Applicant[]>(selectedApplicants);
  const [selectedApplicantForConfirmation, setSelectedApplicantForConfirmation] = useState<Applicant | null>(null);

  useEffect(() => {
    setRemainingApplicants(selectedApplicants.filter(applicant => 
      !confirmedApplicants.some(confirmed => confirmed.id === applicant.id) && applicant.id !== sampleConfirmedApplicant.id
    ));
  }, [selectedApplicants, confirmedApplicants]);

  const handleConfirmation = (applicant: Applicant) => {
    setConfirmedApplicants(prev => [...prev, applicant]);
    setIsConfirmationModalOpen(false);
    setSelectedApplicantForConfirmation(null);
    setCurrentView('Contract Process');
  };

  const renderApplicantTable = (applicants: Applicant[], isConfirmed: boolean) => (
    <div className="overflow-x-auto">
      <table className="min-w-full table-auto border-seperate borde-spacing-y-1">
        <thead>
          <tr className='hover:bg-gray-50'>
            <th className="px-4 py-2 text-left border-y">Name</th>
            <th className="px-4 py-2 text-left border-y">Age</th>
            <th className="px-4 py-2 text-left border-y">Gender</th>
            <th className="px-4 py-2 text-left border-y">Experience</th>
            <th className="px-4 py-2 text-left border-y">Phone</th>
            <th className="px-4 py-2 text-left border-y">Profile</th>
            <th className="px-4 py-2 text-left border-y">Comp Card</th>
            <th className="px-4 py-2 text-left border-y">Download</th>
            <th className="px-4 py-2 text-left border-y">Photo Question</th>
            <th className="px-4 py-2 text-left border-y">Final Confirm</th>
            <th className="px-4 py-2 text-left border-y">Chat</th>
          </tr>
        </thead>
        <tbody>
          {applicants.map((applicant) => (
            <tr className='hover:bg-gray-50' key={applicant.id}>
              <td className="px-4 py-2 border-y">{applicant.name}</td>
              <td className="px-4 py-2 border-y">{applicant.age}</td>
              <td className="px-4 py-2 border-y">{applicant.gender}</td>
              <td className="px-4 py-2 border-y">{applicant.experience}</td>
              <td className="px-4 py-2 border-y">{applicant.phone}</td>
              <td className="px-4 py-2 border-y">
                <Button variant="outline" size="sm">
                  <UserCircle2 className="mr-2 h-4 w-4" />
                  Profile
                </Button>
              </td>
              <td className="px-4 py-2 border-y">
                <Button variant="outline" size="sm" className='hover:bg-gray-200'>
                  <Eye className="mr-2 h-4 w-4 "  />
                  View Comp Card
                </Button>
              </td>
              <td className="px-4 py-2 border-y">
                <Button variant="outline" size="sm" className='hover:bg-gray-200'>
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </td>
              <td className="px-4 py-2 border-y">
                <Button 
                  className='hover:bg-gray-200'
                  variant="outline" 
                  size="sm"
                  onClick={() => setIsQuestionModalOpen(true)}
                >
                  <Camera className="mr-2 h-4 w-4" />
                  Ask Photo Question
                </Button>
              </td>
              <td className="px-4 py-2 border-y">
                {isConfirmed ? (
                  <Button 
                    variant="default"
                    size="sm"
                    className="bg-green-500 hover:bg-green-600 text-white"
                    disabled
                  >
                    Final Confirmation completed
                  </Button>
                ) : (
                  <Button 
                     variant="default"
                     size="sm"
                     className="bg-blue-500 hover:bg-blue-600 text-white"
                     onClick={() => {
                     if (applicant) {  // Check if the applicant is valid before proceeding
                     setSelectedApplicantForConfirmation(applicant);
                     setIsConfirmationModalOpen(true);
                    }
                  }}
                >
                  Final Confirmation
                </Button>

                )}
              </td>
              <td className="px-4 py-2">
                <Button 
                  className='hover:bg-gray-200'
                  variant="outline"
                  size="sm"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Let's have a conversation
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Applicant Selection</h2>
      {confirmedApplicants.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-2">Confirmed Applicants</h3>
          <div className="rounded-md border">
            {renderApplicantTable(confirmedApplicants, true)}
          </div>
        </div>
      )}

      {remainingApplicants.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-2">Remaining Applicants</h3>
          <div className='rounded-md border'>
          {renderApplicantTable(remainingApplicants, false)}
          </div>
        </div>
      )}
      <QuestionModal
        isOpen={isQuestionModalOpen}
        onClose={() => setIsQuestionModalOpen(false)}        
      />
      <ConfirmationModal
       isOpen={isConfirmationModalOpen}
       onClose={() => {
       setIsConfirmationModalOpen(false);
       setSelectedApplicantForConfirmation(null);  
  }}
  onConfirm={() => {
    if (selectedApplicantForConfirmation) {
    handleConfirmation(selectedApplicantForConfirmation);
    } 
  }}
  applicant={selectedApplicantForConfirmation || remainingApplicants[0]}
/>

    </div>
  );
}
