import { useState, useEffect } from 'react';
import { UserCircle2, Eye, Download, Camera, MessageCircle } from 'lucide-react';
import ConfirmationModal from './confirmation-model';
// import QuestionModal from './question-model';

const ApplicantSelection = ({ selectedApplicants }) => {
    const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
    const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);
    const [confirmedApplicants, setConfirmedApplicants] = useState([]);
    const [remainingApplicants, setRemainingApplicants] = useState(selectedApplicants);
    const [selectedApplicantForConfirmation, setSelectedApplicantForConfirmation] = useState(null);

    useEffect(() => {
        setRemainingApplicants(
            selectedApplicants.filter(
                (applicant) => !confirmedApplicants.some((confirmed) => confirmed.id === applicant.id)
            )
        );
    }, [selectedApplicants, confirmedApplicants]);

    const handleConfirmation = (applicant) => {
        setConfirmedApplicants((prev) => [...prev, applicant]);
        setIsConfirmationModalOpen(false);
        setSelectedApplicantForConfirmation(null);
    };

    const renderApplicantTable = (applicants, isConfirmed) => (
        <div className="overflow-x-auto">
            <table className="min-w-full table-auto border-separate border-spacing-y-1">
                <thead>
                    <tr className="bg-gray-200 text-center">
                        <th className="px-4 py-2">Name</th>
                        <th className="px-4 py-2">Age</th>
                        <th className="px-4 py-2">Gender</th>
                        <th className="px-4 py-2">Experience</th>
                        <th className="px-4 py-2">Phone</th>
                        <th className="px-4 py-2">Profile</th>
                        <th className="px-4 py-2">Comp Card</th>
                        <th className="px-4 py-2">Download</th>
                        <th className="px-4 py-2">Photo Question</th>
                        <th className="px-4 py-2">Final Confirm</th>
                        <th className="px-4 py-2">Chat</th>
                    </tr>
                </thead>
                <tbody>
                    {applicants.map((applicant, index) => (
                        <tr className='hover:bg-gray-50 text-center' key={index}>
                            <td className="px-4 py-2 border-y">{applicant.basicInfo.name}</td>
                            <td className="px-4 py-2 border-y">{applicant.age}</td>
                            <td className="px-4 py-2 border-y">{applicant.gender}</td>
                            <td className="px-4 py-2 border-y">{applicant.experience}</td>
                            <td className="px-4 py-2 border-y">{applicant.phone}</td>
                            <td className="px-4 py-2 border-y">
                                <button className='flex items-center'>
                                    <UserCircle2 className="mr-2 h-4 w-4" />
                                    <span>Profile</span>
                                </button>
                            </td>
                            <td className="px-4 py-2 border-y">
                                <button className='flex items-center'>
                                    <Eye className="mr-2 h-4 w-4" />
                                    <span>Comp Card</span>
                                </button>
                            </td>
                            <td className="px-4 py-2 border-y">
                                <button className='flex items-center'>
                                    <Download className="mr-2 h-4 w-4" />
                                    <span>Download</span>
                                </button>
                            </td>
                            <td className="px-4 py-2 border-y">
                                <button className='flex items-center' onClick={() => setIsQuestionModalOpen(true)}>
                                    <Camera className="mr-2 h-4 w-4" />
                                    <span>Ask Question</span>
                                </button>
                            </td>
                            <td className="border-y">
                                {isConfirmed ? (
                                    <button className="bg-green-500 text-white p-1 rounded-lg" disabled>
                                        Confirmed
                                    </button>
                                ) : (
                                    <button 
                                        className="bg-blue-500 text-white p-1 rounded-lg"
                                        onClick={() => {
                                            setSelectedApplicantForConfirmation(applicant);
                                            setIsConfirmationModalOpen(true);
                                        }}
                                    >
                                        Confirm
                                    </button>
                                )}
                            </td>
                            <td className="px-4 py-2 text-center">
                                <button className='hover:bg-gray-200 flex items-center'>
                                    <MessageCircle className="h-4 w-4" />
                                </button>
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
                    <div className="rounded-md border">{renderApplicantTable(confirmedApplicants, true)}</div>
                </div>
            )}

            {remainingApplicants.length >0 && (
                <div className="mb-8">
                    <h3 className="text-xl font-semibold mb-2">Remaining Applicants</h3>
                    <div className='rounded-md border'>{renderApplicantTable(remainingApplicants, false)}</div>
                </div>
            )}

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
                applicant={selectedApplicantForConfirmation}
            />

            {/* <QuestionModal
                isOpen={isQuestionModalOpen}
                onClose={() => setIsQuestionModalOpen(false)}
            /> */}
        </div>
    );
};

export default ApplicantSelection;
