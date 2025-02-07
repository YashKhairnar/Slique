// components/JobApplicantsList.tsx
import { useState, useEffect } from 'react';
import { Download, Eye, UserCircle2 } from 'lucide-react';

interface Applicant {
  id: number;
  name: string;
  age: number;
  gender: string;
  experience: string;
  phone: string;
}

const generateApplicants = (count: number): Applicant[] => {
  const firstNames = ['Kim', 'Lee', 'Park', 'Choi', 'Jung', 'Kang', 'Cho', 'Yoon', 'Jang', 'Lim'];
  const lastNames = [
    'Minjun',
    'Seojun',
    'Doyun',
    'Yejun',
    'Siwoo',
    'Juwon',
    'Hajun',
    'Jiho',
    'Jihoo',
    'Junseo',
  ];
  const genders = ['Male', 'Female'];
  const experiences = ['Newbie', '1 Year', '2 Years', '3 Years', '5+ Years'];

  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name:
      firstNames[Math.floor(Math.random() * firstNames.length)] +
      ' ' +
      lastNames[Math.floor(Math.random() * lastNames.length)],
    age: Math.floor(Math.random() * 20) + 20,
    gender: genders[Math.floor(Math.random() * genders.length)],
    experience: experiences[Math.floor(Math.random() * experiences.length)],
    phone: `010-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`,
  }));
};

interface JobApplicantsListProps {
  jobId: string;
  onNext: (selectedApplicants: Applicant[]) => void;
}

export default function JobApplicantsList({ jobId, onNext }: JobApplicantsListProps) {
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [selectedApplicants, setSelectedApplicants] = useState<number[]>([]);

  const toggleSelection = (id: number) => {
    setSelectedApplicants((prev) =>
      prev.includes(id) ? prev.filter((applicantId) => applicantId !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    const selectedApplicantsList = applicants.filter((applicant) =>
      selectedApplicants.includes(applicant.id)
    );
    onNext(selectedApplicantsList);
  };

  useEffect(() => {
    // Simulate fetching applicants based on jobId
    const applicantCounts: { [key: string]: number } = {
      '1': 15,
      '2': 8,
      '3': 25,
      '4': 20,
    };
    const count = applicantCounts[jobId] || 0;
    setApplicants(generateApplicants(count));
  }, [jobId]);

  return (
    <div className="p-6 relative">
      <h2 className="text-2xl font-bold mb-4">Job Posting {jobId} - Applicants List</h2>
      <div className=" bg-white border-b py-0 flex justify-end">
        <button
          className="px-4 py-2 bg-black text-white rounded hover:bg-gray-600"
          onClick={handleNext}
        >
          Next
        </button>
      </div>
      <div className="rounded-md border overflow-auto ">
        <table className="min-w-full ">
          <thead>
            <tr className="bg-white border-b border-gray-300 hover:bg-gray-50">
              <th className="px-4 py-2 ">Name</th>
              <th className="px-4 py-2 ">Age</th>
              <th className="px-4 py-2 ">Gender</th>
              <th className="px-4 py-2 ">Experience</th>
              <th className="px-4 py-2 ">Contact</th>
              <th className="px-4 py-2 ">Profile</th>
              <th className="px-4 py-2 ">Comp Card</th>
              <th className="px-4 py-2 ">Download</th>
              <th className="px-4 py-2 ">1st Selection</th>
            </tr>
          </thead>
          <tbody>
            {applicants.map((applicant) => (
              <tr
                key={applicant.id}
                className={`cursor-pointer ${
                  selectedApplicants.includes(applicant.id) ? 'bg-blue-50' : 'border-b border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => toggleSelection(applicant.id)}
              >
                <td className="px-4 py-2 ">{applicant.name}</td>
                <td className="px-4 py-2 ">{applicant.age}</td>
                <td className="px-4 py-2 ">{applicant.gender}</td>
                <td className="px-4 py-2 ">{applicant.experience}</td>
                <td className="px-4 py-2 ">{applicant.phone}</td>
                <td className="px-4 py-2 ">
                  <button className="px-2 py-1 border rounded hover:bg-gray-200">
                    <UserCircle2 className="inline h-4 w-4 mr-2" />
                    View Profile
                  </button>
                </td>
                <td className="px-4 py-2 ">
                  <button className="px-2 py-1 border rounded hover:bg-gray-200">
                    <Eye className="inline h-4 w-4 mr-2" />
                    View Card
                  </button>
                </td>
                <td className="px-4 py-2 ">
                  <button className="px-2 py-1 border rounded hover:bg-gray-200">
                    <Download className="inline h-4 w-4 mr-2" />
                    Download
                  </button>
                </td>
                <td className="px-4 py-2 ">
                  <button
                    className={`px-2 py-1 rounded ${
                      selectedApplicants.includes(applicant.id)
                        ? 'bg-blue-500 text-white hover:bg-blue-600'
                        : 'border hover:bg-gray-200'
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSelection(applicant.id);
                    }}
                  >
                  1st Selection
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
