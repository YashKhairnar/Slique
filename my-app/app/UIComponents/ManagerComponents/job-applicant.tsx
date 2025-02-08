// components/JobApplicantsList.tsx
import { useState, useEffect } from 'react';
import { Download, Eye, UserCircle2 } from 'lucide-react';


interface JobApplicantsListProps {
  jobId: string;
  onNext: (selectedApplicants) => void;
}

export default function JobApplicantsList({ jobId, onNext }: JobApplicantsListProps) {
  const [applicants, setApplicants] = useState([]);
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

  useEffect(()=>{
    const fetchApplicants = async()=>{
      const response = await fetch(`/api/fetchJobApplicants?jobId=${jobId}`)
      if(!response.ok){
        throw new Error("Failed to fetch applicants")
      }
      const dataObj = await response.json()
      // console.log("data",data.applicants)
      setApplicants(dataObj.applicants)
    }

    fetchApplicants();
  },[jobId])

  // console.log(applicants)
  return (
    <div className="p-6 relative">
      <h2 className="text-2xl font-bold mb-4">Applicant List</h2>
      <h5>Job ID : {jobId}</h5>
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
            {applicants.map((applicant,index) => (
              <tr
                key={index}
                // onClick={() => toggleSelection(applicant.id)}
              >
                <td className="px-4 py-2 ">{applicant.basicInfo.firstname}</td>
                <td className="px-4 py-2 ">{applicant.basicInfo.age}</td>
                <td className="px-4 py-2 ">{applicant.basicInfo.gender}</td>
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
