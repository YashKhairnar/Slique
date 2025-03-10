'use client'
import { Table, TableHeader, TableBody, TableColumn, TableRow, TableCell } from "@heroui/table";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

const milestones = {
    1: 'List of Job Postings',
    2: 'Select Job Applicants',
    3: 'Confirm Applicants',
    4: 'Contract Process',
    5: 'Write Review'
};

// Show different processes based on the step
export function ShowProcess({ id, jobs, setStep, jobId, setJobId, applicants, setApplicants, selectedApplicants, selectApplicants, confirmedApplicants,confirmApplicants }) {
    

    //this useeffect is only for the job applicants milestone
    useEffect(() => {
        if (id === 2 && jobId) {
            const fetchApplications = async () => {
                try {
                    const res = await fetch(`/api/fetchJobApplicants?jobId=${jobId}`);
                    const applicantsData = await res.json();
                    // console.log(applicantsData.applicants)
                    setApplicants(applicantsData.applicants);
                } catch (error) {
                    console.error("Error fetching applications:", error);
                }
            };
            fetchApplications();
        }
    }, [id, jobId]);

    useEffect(()=>{
        console.log("selected",selectedApplicants)
        console.log("applicants",applicants)
    },[applicants,selectedApplicants])

    //toggle selection
    function toggleSelection(applicant) {
        selectApplicants((prev) =>
            prev.some(a => a.userId === applicant.userId) // Check if already selected
                ? prev.filter(a => a.userId !== applicant.userId) // Remove if present
                : [...prev, applicant] // Add if not present
        );
    }
    


    switch (id) {
        case 1: // Show job listings
            return (
                <div className="mt-5">
                    <div className="flex justify-between p-4">
                        <h1 className="text-lg font-semibold">List of Job Postings</h1>
                    </div>

                    <Table aria-label="Job Postings Table">
                        <TableHeader>
                            <TableColumn>CATEGORY</TableColumn>
                            <TableColumn>TITLE</TableColumn>
                            <TableColumn>GENDER</TableColumn>
                            <TableColumn>POSTED ON</TableColumn>
                            <TableColumn>STATUS</TableColumn>
                            <TableColumn>NUMBER OF APPLICANTS</TableColumn>
                        </TableHeader>

                        <TableBody>
                            {jobs.map((job) => (
                                <TableRow key={job.id}>
                                    <TableCell>
                                        <span className="bg-black text-white font-bold rounded-lg px-3 py-1">{job.contentType}</span>
                                    </TableCell>
                                    <TableCell>{job.title}</TableCell>
                                    <TableCell>{job.gender}</TableCell>
                                    <TableCell>{new Date(job.createdAt).toLocaleDateString()}</TableCell>
                                    <TableCell>{job.status}</TableCell>
                                    <TableCell>
                                        <button
                                            onClick={() => {
                                                setStep(2);
                                                setJobId(job.id);
                                            }}
                                            className="font-bold text-blue-500"
                                        >
                                            {job.applicants.length}
                                        </button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            );

        case 2: // Show applicants
            return (
                <div className="mt-5">
                    <div className="flex  flex-col justify-between p-4">
                        <h1 className="text-lg font-semibold">Job Applicants</h1>
                        <h2 className="text-italic">Job ID : {jobId}</h2>
                    </div>

                    <Table aria-label="Job applicants table">
                        <TableHeader>
                            <TableColumn>NAME</TableColumn>
                            <TableColumn>GENDER</TableColumn>
                            <TableColumn>EXPERIENCE</TableColumn>
                            <TableColumn>COMCARD</TableColumn>
                            <TableColumn>SELECTION</TableColumn>
                        </TableHeader>

                        {applicants.length > 0 ? (
                            <TableBody>
                                {applicants.map((applicant, index) => (
                                    <TableRow key={index}>
                                        <TableCell>{applicant.basicInfo.firstname} {applicant.basicInfo.lastname}</TableCell>
                                        <TableCell>Male</TableCell>
                                        <TableCell>5 years</TableCell>
                                        <TableCell>{applicant.userId}</TableCell>
                                        <TableCell>
                                        <button
                                            onClick={() => toggleSelection(applicant)}
                                            className={`px-3 py-1 rounded-md ${
                                                selectedApplicants.some(a=>a.userId===applicant.userId) 
                                                ? "bg-red-500 text-white" 
                                                : "bg-green-500 text-white"
                                            }`}
                                        >
                                            {selectedApplicants.some(a=>a.userId===applicant.userId) ? "Deselect" : "Select"}
                                        </button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        ) : (
                            <TableBody emptyContent={"No rows to display."}>{[]}</TableBody>
                        )}
                    </Table>

                    <div className="flex justify-between">
                        <button className="bg-black mt-4 px-4 py-2 rounded-md text-white text-bold"
                            onClick={() => setStep((prev) => prev - 1)}>Previous</button>
                        <button className="bg-black mt-4 px-4 py-2 rounded-md text-white text-bold"
                            onClick={() => setStep((prev) => prev + 1)}>Next</button>
                    </div>
                </div>
            );

        //confirm applicants
        case 3:
            return (
                <div className="mt-5">
                    <div className="flex  flex-col justify-between p-4">
                        <h1 className="text-lg font-semibold">Confirm Applicants</h1>
                        <h2 className="text-italic">Job ID : {jobId}</h2>
                    </div>

                    <Table aria-label="Job applicants table">
                        <TableHeader>
                            <TableColumn>NAME</TableColumn>
                            <TableColumn>GENDER</TableColumn>
                            <TableColumn>EXPERIENCE</TableColumn>
                            <TableColumn>COMCARD</TableColumn>
                            <TableColumn>CONFIRM</TableColumn>
                        </TableHeader>

                        {selectedApplicants.length > 0 ? (
                            <TableBody>
                                {selectedApplicants.map((applicant, index) => (
                                    <TableRow key={index}>
                                        <TableCell>{applicant.basicInfo.firstname} {applicant.basicInfo.lastname}</TableCell>
                                        <TableCell>Male</TableCell>
                                        <TableCell>5 years</TableCell>
                                        <TableCell>comcard</TableCell>
                                        <TableCell>
                                            <button
                                                // onClick={() => toggleChatModel(applicant.userId)}
                                                className="px-3 py-1 rounded-md bg-blue-500 text-white"
                                            >
                                                Confirm
                                            </button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        ) : (
                            <TableBody emptyContent={"Select applicants in previous step."}>{[]}</TableBody>
                        )}
                    </Table>

                    <div className="flex justify-between">
                        <button className="bg-black mt-4 px-4 py-2 rounded-md text-white text-bold"
                            onClick={() => setStep((prev) => prev - 1)}>Previous</button>
                        <button className="bg-black mt-4 px-4 py-2 rounded-md text-white text-bold"
                            onClick={() => setStep((prev) => prev + 1)}>Next</button>
                    </div>
                </div>
            );

        case 4:
            return <div>Contract Process</div>;

        case 5:
            return <div>Write Review</div>;

        default:
            return null;
    }
}

// Main Job Postings component
export default function JobPostings() {
    const { data: session } = useSession();
    const clientId = session?.user?.id;
    const [jobs, setJobs] = useState([]);
    const [currentStep, setStep] = useState(1);
    const [jobId, setJobId] = useState(null);
    const [applicants, setApplicants] = useState([])
    const [selectedApplicants, selectApplicant] = useState([])
    const [confirmedApplicants, ConfirmApplicants] = useState([])

    useEffect(() => {
        if (!clientId) return;

        const getJobs = async () => {
            try {
                const res = await fetch(`/api/getClientJobs?clientId=${clientId}`);
                const jobsData = await res.json();
                setJobs(jobsData);
            } catch (error) {
                console.error("Error fetching jobs:", error);
            }
        };

        getJobs();
    }, [clientId]);

    return (
        <div className="p-6">
            {/* Horizontal Process Steps */}
            <div className="p-4 flex items-center space-x-4 text-gray-700 font-medium rounded-md">
                {Object.values(milestones).map((milestone, index) => (
                    <div key={index} className="flex items-center">
                        <span className={`p-2 rounded-lg ${currentStep === index + 1 ? 'bg-orange-400 text-white font-bold text-xl' : ""}`}>
                            {milestone}
                        </span>
                        {index !== Object.values(milestones).length - 1 && (
                            <span className="mx-2 text-gray-400">{'>'}</span>
                        )}
                    </div>
                ))}
            </div>

            <ShowProcess 
                jobs={jobs} 
                id={currentStep} 
                setStep={setStep} 
                jobId={jobId} 
                setJobId={setJobId} 
                applicants={applicants}
                setApplicants={setApplicants}
                selectedApplicants={selectedApplicants} 
                selectApplicants={selectApplicant}
                confirmedApplicants={confirmedApplicants} 
                confirmApplicants={ConfirmApplicants}/>
        </div>

    );
}