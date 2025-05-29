'use client'
import { Table, TableHeader, TableBody, TableColumn, TableRow, TableCell } from "@heroui/table";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { FaRegCircleUser } from "react-icons/fa6";
import Link from "next/link";
import {Select, SelectItem} from "@heroui/select";
import { IoChatbubbleOutline } from "react-icons/io5";
import { ChevronsRight, X } from 'lucide-react';

//steps for creating a contract
const milestones = {
    1: 'List of Job Postings',
    2: 'Select Job Applicants',
    3: 'Confirm Applicants',
    4: 'Contract Process'
};

const progress = [
    {key:"text", label:"Text"},
    {key:"file", label:"File"},
    {key:"checkbox", label:"Checkbox"},
    {key:"signature", label:"Signature"}
]
//default contract steps
const defaultContractSteps = [
    {
      "step": 1,
      "title": "Introduction & Agreement Overview",
      "description": "Briefly describe the purpose of the contract, define roles, and mention legal enforceability.",
      "status": "pending",
      "contentType": "text",
      "content" : "",
      "included": true
    },
    {
      "step": 2,
      "title": "Personal & Contact Information",
      "description": "Collect model and client details including name, contact, and identification if necessary.",
      "status": "pending",
      "contentType": "text",
      "content" : "",
      "included": true
    },
    {
      "step": 3,
      "title": "Scope of Work",
      "description": "Define type of work, deliverables, and exclusivity clauses if applicable.",
      "status": "pending",
      "contentType": "text",
      "content" : "",
      "included": true
    },
    {
      "step": 4,
      "title": "Payment & Compensation",
      "description": "Specify payment structure, deposit, final settlement, and payment method.",
      "status": "pending",
      "contentType": "text",
      "content" : "",
      "included": true
    },
    {
      "step": 5,
      "title": "Usage & Rights",
      "description": "Outline ownership of content, usage rights, and duration.",
      "status": "pending",
      "contentType": "checkbox",
      "content" : "unchecked",
      "included": true
    },
    {
      "step": 6,
      "title": "Confidentiality & Non-Disclosure",
      "description": "Define NDA clauses and ensure confidentiality of business discussions.",
      "status": "pending",
      "contentType": "file",
      "content" : "",
      "included": false
    },
    {
      "step": 7,
      "title": "Code of Conduct & Expectations",
      "description": "Specify dress code, behavior, and professional expectations.",
      "status": "pending",
      "contentType": "text",
      "content" : "",
      "included": true
    },
    {
      "step": 8,
      "title": "Cancellations & Rescheduling",
      "description": "Define cancellation fees, rescheduling terms, and force majeure conditions.",
      "status": "pending",
      "contentType": "checkbox",
      "content" : "unchecked",
      "included": true
    },
    {
      "step": 9,
      "title": "Legal Considerations & Liability",
      "description": "Clarify insurance coverage, liability waivers, and indemnification clauses.",
      "status": "pending",
      "contentType": "file",
      "content" : "",
      "included": false
    },
    {
      "step": 10,
      "title": "Final Confirmation & Signature",
      "description": "Review the contract, sign digitally or physically, and confirm execution date.",
      "status": "pending",
      "contentType": "signature",
      "content" : "",
      "included": true
    }
  ]
  
  //the pop up when add step button is clicked
  const AddStepModal = ({ isOpen, onClose, onAddStep }) => {
    const [step, setStep] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('pending');
    const [contentType, setContentType] = useState('text');
    const [included, setIncluded] = useState(true);
  
    const handleAddStep = () => {
      const newStep = {
        step: parseInt(step),
        title,
        description,
        status,
        contentType,
        content: '',
        included,
      };
      onAddStep(newStep);
      onClose();
    };
  
    if (!isOpen) return null;
  
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
        <div className="bg-white p-6 rounded-lg shadow-lg w-96">
          <h2 className="text-2xl font-semibold mb-4">Add New Step</h2>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Step</label>
            <input
              type="number"
              value={step}
              onChange={(e) => setStep(e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
            ></textarea>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Content Type</label>
            <select
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="text">Text</option>
              <option value="file">File</option>
              <option value="checkbox">Checkbox</option>
              <option value="form">Form</option>
              <option value="signature">Signature</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Included</label>
            <input
              type="checkbox"
              checked={included}
              onChange={(e) => setIncluded(e.target.checked)}
              className="mt-1"
            />
          </div>
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="mr-2 px-4 py-2 bg-gray-300 text-gray-700 rounded-md"
            >
              Cancel
            </button>
            <button
              onClick={handleAddStep}
              className="px-4 py-2 bg-blue-500 text-white rounded-md"
            >
              Add Step
            </button>
          </div>
        </div>
      </div>
    );
  };
  
// Show different processes based on the step
export function ShowProcess({ setView, id, jobs, isOpen, setIsOpen, setStep, jobId, setJobId, applicants, setApplicants, selectedApplicants, selectApplicants, confirmedApplicants,confirmApplicants, contractSteps, setContractSteps, acceptedInvites}) {
    const [modalData, setModalData] = useState({type:"",obj:""});
    const [adminMode, setAdminMode] = useState(false);
    const [tempContractSteps, applySteps] = useState(contractSteps)
    const [isAddStepModalOpen, setAddStepModalOpen] = useState(false);
    const [jobContracts, setJobContracts] = useState([])
    
    //this useeffect is only for the job applicants milestone
    useEffect(() => {
        if (id === 2 && jobId) {
            const fetchApplications = async () => {
                try {
                    const res = await fetch(`/api/fetchJobApplicants?jobId=${jobId}`);
                    const obj = await res.json();
                    // console.log(applicantsData.applicants)
                    setApplicants(obj.applicants);
                    setJobContracts(obj.Contract);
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
        console.log("confirmed",confirmedApplicants)
        console.log("contractsteps",contractSteps)
        console.log("modalData",modalData)
        console.log("jobContracts",jobContracts)
    },[applicants,selectedApplicants,confirmedApplicants,contractSteps,modalData,jobContracts])

    //toggle selection
    function toggleSelection(applicant) {
        selectApplicants((prev) =>
            prev.some(a => a.userId === applicant.userId) // Check if already selected
                ? prev.filter(a => a.userId !== applicant.userId) // Remove if present
                : [...prev, applicant] // Add if not present
        );;
    }
    
    //toggle chat modal
    function OpenModel(applicant){
        setIsOpen(true); //open the modal first
        setModalData({type:"applicant",obj:applicant});
    }

    //create contract
    //this function will create a contract for the selected applicants
    //it will send the contract steps and the selected applicants to the server
    //and create a contract for each selected applicant
    const createContract = async () => {
        const res = await fetch('/api/contract', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"  
            },
            body: JSON.stringify({tempContractSteps, modalData, jobId})
        });
    
        if (res.status==400) {
            alert("Contract already exists");
        } 
        else if(!res.ok){
            alert("Could not create contract")
        }else {
            console.log("Contract created successfully!");
            setView("Contract Status");
        }
    };
    

    //delete step
    function deleteStep(index){
        const filteredSteps = tempContractSteps.filter(s=>s.step!==index)
        applySteps(filteredSteps)  
    }

    // add new step
    function addStep(step) {
        applySteps([...tempContractSteps, step]);
    }

    //save contract
    const saveContract= async()=>{
        setContractSteps(tempContractSteps)
        // const res = await fetch('/api/contract',{
        //     method:"POST",
        //     headers : {"application/json"},
        //     body : JSON.stringify({obj})
        // })
    }


    // Render different components based on the current step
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
                            <TableColumn>POSTED ON</TableColumn>
                            <TableColumn>STATUS</TableColumn>
                            <TableColumn>NUMBER OF APPLICANTS</TableColumn>
                        </TableHeader>

                        <TableBody>
                            {jobs.map((job) => (
                                <TableRow key={job.id}>
                                    <TableCell>
                                        <span className="bg-black text-white font-bold rounded-lg px-3 py-1">{job.category}</span>
                                    </TableCell>
                                    <TableCell>{job.title}</TableCell>
                                    <TableCell>{new Date(job.createdAt).toLocaleDateString()}</TableCell>
                                    <TableCell>
                                        <span
                                          className={`${job.status === 'Open' ? 'text-green-600 font-bold text-center p-1 rounded-lg bg-green-100' : 'text-red-600 font-bold rounded-lg'}`}>
                                           {job.status}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <button
                                            onClick={() => {
                                                setStep(2);
                                                setJobId(job.id);
                                            }}
                                            className="font-bold text-black bg-yellow-200 px-3 py-1 rounded-lg hover:bg-yellow-400 transition"
                                        >
                                            {job.applicants.length}
                                        </button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    {/*  List of accepted invitations */}
                    <div className="flex justify-between p-4">
                        <h1 className="text-lg font-semibold">List of Accepted Invitations</h1>
                    </div>

                    <Table aria-label="Accepted Invites Table" >
                        <TableHeader>
                            <TableColumn>MODEL</TableColumn>
                            <TableColumn>TITLE</TableColumn>
                            <TableColumn>STATUS</TableColumn>
                            <TableColumn>START A CONTRACT</TableColumn>
                        </TableHeader>

                        <TableBody>
                            {acceptedInvites.map((inv,index) => (
                                <TableRow key={index}>
                                    <TableCell>{inv.model.basicInfo.firstname} {inv.model.basicInfo.lastname}</TableCell>
                                    <TableCell>{inv.job.title}</TableCell>
                                    <TableCell >
                                        <span>
                                            <span className={`font-bold rounded-lg px-3 py-1 ${inv.status === 'Accepted' ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100'}`}>
                                                {inv.status === 'Accepted' ? 'Accepted' : 'Pending'}
                                            </span>
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <button className="font-bold"
                                                onClick={()=>{
                                                    setModalData({type:"invite",obj:inv})  //setting modal data as invite
                                                    setStep(4)}}>
                                            <ChevronsRight/>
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
                            <TableColumn>SELECTION</TableColumn>
                        </TableHeader>

                        {applicants.length > 0 ? (
                            <TableBody>
                                {applicants.map((applicant, index) => (
                                    <TableRow key={index}>
                                        <TableCell>{applicant.basicInfo.firstname} {applicant.basicInfo.lastname}</TableCell>
                                        <TableCell>{applicant.basicInfo.gender}</TableCell>
                                        <TableCell>{applicant.basicInfo.yoe} years</TableCell>
                                        <TableCell>
                                        <button
                                            onClick={(e) => {
                                                if( jobContracts.some(c=>c.modelId===applicant.userId)) {
                                                    e.stopPropagation(); // Prevent row click event
                                                    alert("This applicant is already contracted.");
                                                    return;
                                                }
                                                else
                                                    toggleSelection(applicant)

                                            }}
                                            className={`px-3 py-1 rounded-md ${
                                                jobContracts.some(c=>c.modelId===applicant.userId) ? 'bg-gray-500 text-white cursor-not-allowed' :
                                                selectedApplicants.some(a=>a.userId===applicant.userId) 
                                                ? "bg-red-500 text-white" 
                                                : "bg-green-500 text-white"
                                            }`}
                                        >
                                        {
                                            jobContracts.some(c=>c.modelId===applicant.userId) ? "Contracted" :
                                            selectedApplicants.some(a=>a.userId===applicant.userId) ? "Deselect" : "Select"
                                        }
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
                            <TableColumn>PROFILE</TableColumn>
                            <TableColumn>FINAL SELECTION</TableColumn>
                            <TableColumn>CHAT</TableColumn>
                        </TableHeader>

                        {selectedApplicants.length > 0 ? (
                            <TableBody>
                                {selectedApplicants.map((applicant, index) => (
                                    <TableRow key={index}>
                                        <TableCell>{applicant.basicInfo.firstname} {applicant.basicInfo.lastname}</TableCell>
                                        <TableCell>{applicant.basicInfo.gender}</TableCell>
                                        <TableCell>{applicant.basicInfo.yoe} years</TableCell>
                                        <TableCell>
                                            <div>
                                                <Link href={`/models/${applicant.userId}`}>
                                                    <FaRegCircleUser/>
                                                </Link>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <button
                                                onClick={()=>OpenModel(applicant)}
                                                className={`px-3 py-1 rounded-md bg-blue-500 text-white ${
                                                    confirmedApplicants.some(a => a.userId === applicant.userId) 
                                                    ? "bg-red-500 text-white" 
                                                    : "bg-green-500 text-white"
                                                  }`}    
                                            >
                                                {confirmedApplicants.some(a=>a.userId===applicant.userId) ? "Confirmed":"Confirm"}
                                            </button>
                                        </TableCell>
                                        <TableCell>
                                            <Link href='/message'>
                                              <IoChatbubbleOutline />
                                            </Link>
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
                    </div>



                    {/* Modal Overlay */}
                    {isOpen && (
                      <div
                        className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center"
                        onClick={() => setIsOpen(false)} // Close on background click
                      >
                        {/* Modal Content */}
                        <div
                          className="bg-white p-6 rounded-2xl shadow-xl w-96 relative"
                          onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
                        >
                          <h2 className="text-2xl font-semibold">Confirm Applicant</h2>
                          <p className="mt-2 text-gray-600 text-xl">Confirm and start a contract ?</p>
                    
                          {/* Close Button */}
                          <button
                            onClick={() => {
                                confirmApplicants((prev)=>
                                    prev.some(a=>a.userId === modalData.userId) 
                                    ? prev.filter(a=>a.userId !== modalData.userId)
                                    : [...prev, modalData]
                                   )
                                setIsOpen(false)
                                setStep(prev=>prev+1)
                                
                            }}
                            className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-400 transition"
                          >
                            Start a contract
                          </button>
                          {/* start contract button */}
                          <button
                            onClick={() => setIsOpen(false)}
                            className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-400 transition"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                </div>
            );
            
        case 4: //for contract process
            return (
            
            <div>
                {modalData.type==='applicant' && 
                <div>
                <div className="flex  flex-col justify-between p-4">
                    <h1 className="text-lg font-semibold">Contract Process</h1>
                    <h2 className="text-italic">Job ID : {jobId}</h2>
                </div>

                {/* applicant card  */}
                <div className="shadow-lg rounded-xl p-6 w-full bg-violet-100">
                  <h2 className="text-lg font-semibold text-gray-700 mb-4">Applicant Details</h2>        
                  <div className="text-gray-600 flex justify-start space-x-10 items-center ">
                    <p><span className="font-medium text-gray-800">Name:</span> {modalData.obj.basicInfo.firstname} {modalData.obj.basicInfo.lastname}</p>
                    <p><span className="font-medium text-gray-800">DOB:</span> {modalData.obj.basicInfo.dateOfBirth}</p>
                    <p><span className="font-medium text-gray-800">Gender:</span> {modalData.obj.basicInfo.gender} </p>
                  </div>
                </div>
                </div>
                }

                {modalData.type==='invite' && 
                <div>
                <div className="flex  flex-col justify-between p-4">
                    <h1 className="text-lg font-semibold">Contract Process</h1>
                    <h2 className="text-italic">Job ID : {modalData.obj.jobId}</h2>
                </div>

                {/* applicant card  */}
                <div className="shadow-lg rounded-xl p-6 w-full bg-violet-100">
                  <h2 className="text-lg font-semibold text-gray-700 mb-4">Applicant Details</h2>        
                  <div className="text-gray-600 flex justify-evenly items-center ">
                    <p><span className="font-medium text-gray-800">Name:</span> {modalData.obj.model.basicInfo.firstname}</p>
                    <p><span className="font-medium text-gray-800">DOB:</span> {modalData.obj.model.basicInfo.dateOfBirth}</p>
                    <p><span className="font-medium text-gray-800">Gender:</span> {modalData.obj.model.basicInfo.gender}</p>
                  </div>
                </div>
                </div>
                }


                <div className="flex flex-col p-6 justify-start items-center">
                    <div className="flex justify-between w-full">
                        <h1 className=" text-bold text-2xl">Progress Status</h1>
                        <button className="rounded p-2 shadow-md bg-yellow-300"
                                onClick={()=>setAdminMode(prev=>!prev)}>
                            {adminMode?"Exit Admin Mode":"Admin Mode"}
                        </button>
                    </div>
                    {adminMode && (
                        <div className="w-full mt-4 p-3 text-start bg-yellow-100 rounded-md ">
                            In this mode you can edit and save the contract steps.
                        </div>
                    )}
                </div>
                

               
                {/* progress table  */}
                {adminMode===false ? (
                <Table aria-label="Contract steps table">
                        <TableHeader className="text-2xl">
                            <TableColumn>Sr. No.</TableColumn>
                            <TableColumn>STEP</TableColumn>
                            <TableColumn>DESCRIPTION</TableColumn>
                            <TableColumn>STATUS</TableColumn>
                        </TableHeader>

                        {contractSteps.length > 0 ? (
                            <TableBody>
                                {contractSteps.map((step,index) => 
                                 step.included && (
                                    <TableRow key={index}>
                                        <TableCell>{step.step}</TableCell>
                                        <TableCell>{step.title}</TableCell>
                                        <TableCell>{step.description}</TableCell>
                                        <TableCell>
                                            <div className={`${step.status==="completed" ? "text-green-600 bg-green-100 rounded-lg text-center p-1" : step.status==="in-progress" ? "text-yellow-600 bg-yellow-100 rounded-lg text-center p-1" : "text-red-600 bg-red-100 rounded-lg text-center p-1"}`}>
                                              {step.status} 
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )
                            )}
                            </TableBody>
                        ) : (
                            <TableBody emptyContent={"Select applicants in previous step."}>{[]}</TableBody>
                        )}
                    </Table>
                ):(
                    <Table aria-label="Edit contract steps">
                        <TableHeader className="text-2xl">
                            <TableColumn>STEP</TableColumn>
                            <TableColumn>TITLE</TableColumn>
                            <TableColumn>DESCRIPTION</TableColumn>
                            <TableColumn>CONTENT TYPE</TableColumn>
                            <TableColumn>DELETE</TableColumn>
                        </TableHeader>

                        {contractSteps.length > 0 ? (
                            <TableBody>
                                {contractSteps.map((step, index) => (
                                    <TableRow key={index}>
                                        <TableCell>{step.step}</TableCell>
                                        <TableCell>{step.title}</TableCell>
                                        <TableCell>{step.description}</TableCell>
                                        <TableCell>
                                            <Select className="flex space-x-2">
                                                {progress.map((option,key)=>(
                                                    <SelectItem key={key} className="p-1">{option.label}</SelectItem>
                                                ))}
                                            </Select>
                                        </TableCell>
                                        <TableCell>
                                            <button  className="bg-red-300 p-1 rounded-sm"
                                                onClick={()=>deleteStep(step.step)}>
                                                <X size={16} />
                                            </button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        ) : (
                            <TableBody emptyContent={"Select applicants in previous step."}>{[]}</TableBody>
                        )}
                    </Table>
                    
                )}

                {/* add step button  */}
                {adminMode && (
                    <>
                    <div className="m-4 flex justify-between mx-auto w-full">
                        <button  
                            onClick={()=>setAddStepModalOpen(true)}
                            className="rounded-md p-2 text-md font-bold bg-blue-500 text-white" >
                            + Add step
                        </button>
                        <button onClick={()=>saveContract()}
                                    className="rounded-md p-2 text-md font-bold bg-green-500 text-white">
                            Save Contract
                        </button>
                    </div>
                    <AddStepModal
                        isOpen={isAddStepModalOpen}
                        onClose={() => setAddStepModalOpen(false)}
                        onAddStep={addStep}
                    />
                </>
                )}

                <div className="flex justify-between">
                        <button className="bg-black mt-4 px-4 py-2 rounded-md text-white text-bold"
                            onClick={() => setStep((prev) => prev - 1)}>Previous</button>
                        <button className="bg-black mt-4 px-4 py-2 rounded-md text-white text-bold"
                            onClick={() => {
                                modalData.type==='applicant' ? createContract(modalData.userId, jobId) : createContract(modalData.obj.modelId, modalData.obj.jobId)
                                }}>
                            Create Contract
                        </button>
                    </div>
            </div>
            );
        default:
            return null;
    }
}

// Main Job Postings component
export default function JobPostings({setView}) {
    const { data: session } = useSession();
    const clientId = session?.user?.id;
    const [jobs, setJobs] = useState([]);
    const [currentStep, setStep] = useState(1);
    const [jobId, setJobId] = useState(null);
    const [applicants, setApplicants] = useState([])
    const [selectedApplicants, selectApplicant] = useState([])
    const [confirmedApplicants, ConfirmApplicants] = useState([])
    const [isOpen, setIsOpen] = useState(false)
    const [contractSteps, setContractSteps] = useState(defaultContractSteps)
    const [acceptedInvites, setAcceptedInvites] = useState([]) 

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


    useEffect(()=>{
        if(!clientId) return;

        const getAcceptedInvites = async()=>{
            try{
                const res = await fetch(`/api/InviteAction?id=${clientId}`)
                const body = await res.json()
                const invites = body.invites
                // console.log(invites)
                setAcceptedInvites(invites)
            } catch (error) {
                console.error("Error fetching invites:", error);
            }
        }

        getAcceptedInvites()
    },[clientId])


    return (
        <div className="p-6">
            {/* Horizontal Process Steps */}
            <div className="p-4 flex items-center space-x-4 text-gray-700 font-medium rounded-md">
                {Object.values(milestones).map((milestone, index) => (
                    <div key={index} className="flex items-center">
                        <span className={`p-2 rounded-lg ${currentStep === index + 1 ? 'bg-gray-100 font-bold text-xl border border-black' : 'border border-black '}`}>
                            {milestone}
                        </span>
                        {index !== Object.values(milestones).length - 1 && (
                            <span className="mx-2">{'>>'}</span>
                        )}
                    </div>
                ))}
            </div>

            <ShowProcess 
                setView = {setView}
                jobs={jobs} 
                isOpen={isOpen}
                setIsOpen={setIsOpen}
                id={currentStep} 
                setStep={setStep} 
                jobId={jobId} 
                setJobId={setJobId} 
                applicants={applicants}
                setApplicants={setApplicants}
                selectedApplicants={selectedApplicants} 
                selectApplicants={selectApplicant}
                confirmedApplicants={confirmedApplicants} 
                confirmApplicants={ConfirmApplicants}
                contractSteps = {contractSteps}
                setContractSteps = {setContractSteps}
                acceptedInvites = {acceptedInvites}
            />

        </div>

    );
}