'use client'
import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function ContractDetailsPage() {
  const params = useParams<{contractId:string}>()
  const conId = params.contractId
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('steps');
  const [isEditing, setIsEditing] = useState(false);
  const [editedSteps, setEditedSteps] = useState([]);
  const [isAddStepModalOpen, setIsAddStepModalOpen] = useState(false);
  const [editingStepIndex, setEditingStepIndex] = useState(null);
  const [newStep, setNewStep] = useState({
    step : '',
    title: '',
    description: '',
    status: '',
    contentType: '',
    content: '',
    included: true
  });
  
  // Get contract details
  useEffect(() => {
    const getContract = async() => {
      try {
        setLoading(true);
        const res = await fetch(`/api/getContract?id=${conId}`);
        const body = await res.json();
        const con = body.contract;
        setContract(con);
        console.log('Fetched contract:', con);
      } catch (error) {
        console.error("Error fetching contract:", error);
      } finally {
        setLoading(false);
      }
    };
    if (conId) {
      getContract();
    }
  }, [conId]);

  // Parse contractSteps from JSON if needed
  const steps = contract?.contractSteps || []
  //check if all the steps are completed
  const allStepsCompleted = steps.every(step => step.status === 'complete');
  
  // Initialize edited steps when steps change
  useEffect(() => {
    setEditedSteps(steps);
  }, [contract]);

  // Save updated contract steps
  const saveContractSteps = async () => {
    try {
      const res = await fetch('/api/contract', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          steps: editedSteps,
          contractId : contract.id,
          status : 'update'
        })
      });
      
      if (!res.ok) {
        throw new Error('Failed to update contract');
      }
      // Update the contract in state
      setContract({
        ...contract,
        contractSteps: editedSteps
      });
      setIsEditing(false);
      alert('Contract updated successfully');
    } catch (error) {
      console.error('Error updating contract:', error);
      alert('Failed to update contract');
    }
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditedSteps(steps);
    setIsEditing(false);
  };

  // Handle step form change
  const handleStepChange = (e, field, index) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    const updatedSteps = [...editedSteps];
    updatedSteps[index] = {
      ...updatedSteps[index],
      [field]: value
    };
    setEditedSteps(updatedSteps);
  };

  // Handle new step form change
  const handleNewStepChange = (e,field) => {
    setNewStep((prev) => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  //add new step
  const addNewStep = ()=>{
    const newStepData = {
      ...newStep,
      step: editedSteps.length + 1, // Auto-increment step number
    };
    setEditedSteps((prev) => [...prev, newStepData]);
    setNewStep({
      step: '',
      title: '',
      description: '',
      status: '',
      contentType: '',
      content: '',
      included: true
    });
    setIsAddStepModalOpen(false);
  }

  useEffect(()=>{
    console.log('Edited Steps:', editedSteps);
  },[editedSteps])

  // Remove step
  const removeStep = (index) => {
    const updatedSteps = [...editedSteps];
    updatedSteps.splice(index, 1);
    // Renumber steps
    updatedSteps.forEach((step, i) => {
      step.step = i + 1;
    });
    
    setEditedSteps(updatedSteps);
  };

  // Start editing a step
  const startEditingStep = (index) => {
    setEditingStepIndex(index);
  };

  // End editing a step
  const endEditingStep = () => {
    setEditingStepIndex(null);
  };

  //mark contract as complete
  const markContractAsComplete = async (contractId)=>{
    const res = await fetch('/api/contract',{
      method : "PUT",
      headers : {
        contentType : 'application/json'
      },
      body : JSON.stringify({contractId:contractId,status:'complete'})
    })
    if (res.ok) {
      const updatedContract = await res.json();
      setContract(updatedContract.contract);
      alert('Contract marked as complete');
    } else {
      console.error('Failed to mark contract as complete');
      alert('Failed to mark contract as complete');
    }
  }

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 flex justify-center items-center min-h-[60vh]">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          <p className="mt-4 text-gray-600">Loading contract details...</p>
        </div>
      </div>
    );
  }
  
  if (!contract) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <h2 className="text-xl font-medium text-gray-900 mb-2">Contract Not Found</h2>
          <p className="text-gray-600 mb-4">The contract you are looking for does not exist or you do not have permission to view it.</p>
          <Link href="/contracts">
            <button className="py-2 px-4 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors">
              Return to Contracts
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
   
    <div className="max-w-6xl mx-auto px-4 py-8">

      {/* Contract Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Contract ID: {contract.id}</h1>
            <p className="text-gray-600 mt-1">For job: {contract.job?.title || 'Loading...'}</p>
          </div>
          <div className="mt-4 md:mt-0">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 ${contract.status? 'bg-green-300 text-green-800' : 'bg-yellow-300 text-yellow-800' }`}>
              Contract Status: {contract.status ? 'Completed' : 'In Progress'} 
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 border-t border-gray-200 pt-6">
          <div>
            <h3 className="text-sm font-medium text-gray-500">CLIENT</h3>
            <div className="mt-2 flex items-center">
              <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-medium">
                {contract.client?.companyName?.charAt(0) || 'C'}
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">{contract.client?.companyName} {contract.client?.lastname}</p>
                <p className="text-sm text-gray-500">{contract.client?.email || contract.clientId}</p>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500">MODEL</h3>
            <div className="mt-2 flex items-center">
              <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-medium">
                {contract.model?.basicInfo.firstname?.charAt(0) || 'M'}
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">{contract.model?.basicInfo.firstname} {contract.model?.basicInfo.lastname}</p>
                <p className="text-sm text-gray-500">{contract.model?.email || contract.modelId}</p>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500">CONTRACT CREATED</h3>
            <p className="mt-2 text-sm text-gray-900">{new Date(`${contract.createdAt}`).toLocaleDateString()}</p>
            <p className="text-sm text-gray-500">ID: {contract.id}</p>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex">
            <button
              onClick={() => setActiveTab('steps')}
              className={`px-4 py-4 text-sm font-medium ${
                activeTab === 'steps'
                  ? 'text-teal-400 border-b-2 border-teal-400'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Contract Steps
            </button>
            <button
              onClick={() => setActiveTab('job')}
              className={`px-4 py-4 text-sm font-medium ${
                activeTab === 'job'
                  ? 'text-teal-400 border-b-2 border-teal-400'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Job Information
            </button>
          </nav>
        </div>
        
        {/* Tab Contents */}
        <div className="p-6">
          {activeTab === 'steps' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium text-gray-900">Contract Steps</h2>
                {!isEditing ? (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="py-2 px-4 bg-teal-400 text-white text-sm font-medium rounded-md hover:bg-teal-600 transition-colors"
                    aria-label="Edit contract steps"
                  >
                    Edit Steps
                  </button>
                ) : (
                  <div className="flex space-x-2">
                    <button 
                      onClick={saveContractSteps}
                      className="py-2 px-4 bg-teal-400 text-white text-sm font-medium rounded-md hover:bg-teal-600 transition-colors"
                      aria-label="Save contract steps"
                    >
                      Save Contract Steps
                    </button>
                    <button
                     onClick={() => setIsAddStepModalOpen(true)}
                     className="py-2 px-4 bg-teal-400 text-white text-sm font-medium rounded-md hover:bg-teal-600 transition-colors"
                     >
                    Add Step
                    </button>
                    <button 
                      onClick={cancelEditing}
                      className="py-2 px-4 bg-gray-600 text-white text-sm font-medium rounded-md hover:bg-gray-700 transition-colors"
                      aria-label="Cancel editing"
                    >
                      Cancel
                    </button>
                  </div>
                )}

                {/* the mark contract as complete upon completion of all steps */}
                { allStepsCompleted && !contract.status && (
                  <button 
                    onClick={()=>{markContractAsComplete(contract.id)}}>
                    Mark Contract as Complete
                  </button>
                )}
              </div>
              
              {Array.isArray(isEditing ? editedSteps : steps) && (isEditing ? editedSteps : steps).length > 0 ? (
                <div className="space-y-6">
                  {(isEditing ? editedSteps : steps).map((step, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      {isEditing && editingStepIndex === index ? (
                        // Edit step form
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Title</label>
                            <input
                              type="text"
                              value={step.title || ''}
                              onChange={(e) => handleStepChange(e, 'title', index)}
                              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                              <textarea
                                value={step.description || ''}
                                onChange={(e) => handleStepChange(e, 'description', index)}
                                className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                                rows="3"
                              >
                            </textarea>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700">Status</label>
                            <select
                              value={step.status || 'pending'}
                              onChange={(e) => handleStepChange(e, 'status', index)}
                              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                            >
                              <option value="pending">Pending</option>
                              <option value="completed">Completed</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700">Content Type</label>
                            <select
                              value={step.contentType || 'text'}
                              onChange={(e) => handleStepChange(e, 'contentType', index)}
                              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                            >
                              <option value="text">Text</option>
                              <option value="file">File</option>
                              <option value="checkbox">Checkbox</option>
                              <option value="form">Form</option>
                              <option value="signature">Signature</option>
                            </select>
                          </div>

                          <div className="flex items-center">
                            <input
                              id={`included-${index}`}
                              type="checkbox"
                              checked={step.included !== false}
                              onChange={(e) => handleStepChange(e, 'included', index)}
                              className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                            />
                            <label htmlFor={`included-${index}`} className="ml-2 block text-sm text-gray-700">
                              Include in contract
                            </label>
                          </div>

                          <div className="flex justify-end space-x-2 pt-2">
                            <button
                              onClick={endEditingStep}
                              className="py-1 px-3 bg-gray-500 text-white text-sm rounded hover:bg-gray-600"
                            >
                              Add
                            </button>
                          </div>
                        </div>
                      ) : (
                        // Step display when not editing
                        <>
                          <div className="flex items-center mb-2">
                            <div className="h-6 w-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-medium mr-2">
                              {step.step}
                            </div>
                            <h3 className="text-md font-medium text-gray-900">{step.title || `Step ${step.step}`}</h3>
                            {step.status==='complete' ? (
                              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                                Completed
                              </span>
                            ):
                              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                                Pending
                              </span> }
                            {isEditing && (
                              <div className="ml-auto flex space-x-2">
                                <button
                                  onClick={() => startEditingStep(index)}
                                  className="py-1 px-2 bg-yellow-100 text-yellow-600 text-xs rounded"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => removeStep(index)}
                                  className="py-1 px-2 bg-red-100 text-red-600 text-xs rounded"
                                >
                                  Remove
                                </button>
                              </div>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 ml-8">{step.description || 'No description available'}</p>
                          {step.dueDate && (
                            <p className="text-sm text-gray-500 ml-8 mt-1">Due: {new Date(step.dueDate).toLocaleDateString()}</p>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-gray-500">
                  <p>No contract steps defined yet</p>
                </div>
              )}
              

               {/* add new step */}
               {isAddStepModalOpen && (
                <div className=" flex flex-col space-y-3 z-50 fixed inset-0 items-center justify-center bg-gray-800 bg-opacity-50 ">
                    <div className='bg-white rounded-lg p-6 w-full max-w-md'>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Step</h3>
                      <label className="block text-sm font-medium text-gray-700">Title</label>
                      <input
                              type="text"
                              onChange={(e) => handleNewStepChange(e, 'title')}
                              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                      />

                      <label className="block text-sm font-medium text-gray-700">Description</label>
                      <textarea
                              onChange={(e) => handleNewStepChange(e, 'Description')}
                              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                              >
                      </textarea>

                      <label className="block text-sm font-medium text-gray-700">Status</label>
                      <select
                              onChange={(e) => handleNewStepChange(e, 'status')}
                              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                            >
                              <option value="pending">Pending</option>
                              <option value="completed">Completed</option>
                      </select>

                      <label className="block text-sm font-medium text-gray-700">Content Type</label>
                      <select
                              onChange={(e) => handleNewStepChange(e, 'contentType')}
                              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                            >
                              <option value="text">Text</option>
                              <option value="file">File</option>
                              <option value="checkbox">Checkbox</option>
                              <option value="form">Form</option>
                              <option value="signature">Signature</option>
                      </select>

                      <div className='flex space-x-2 items-center'>
                        <input
                                type="checkbox"
                                onChange={(e) => handleNewStepChange(e, 'included')}
                                className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                        />
                        <label className="ml-2 block text-sm text-gray-700 p-2">
                                Include in contract
                        </label>
                      </div>


                      <div className="flex justify-end space-x-2 pt-2">
                        <button
                              onClick={()=>addNewStep()}
                              className="py-1 px-3 bg-teal-400 text-white text-sm rounded hover:bg-teal-600"
                        >
                              Update
                        </button>

                        <button
                              onClick={() => setIsAddStepModalOpen(false)}
                              className="py-1 px-3 bg-gray-500 text-white text-sm rounded hover:bg-gray-600"
                            >
                              Cancel
                        </button>
                      </div>

                    </div>
                  </div>
                    )}
                  </div> 
          )}

          {activeTab === 'job' && (
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Job Information</h2>
              {contract.job ? (
                <>
                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <h3 className="text-md font-medium text-gray-900 mb-2">{contract.job.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{contract.job.description || 'No description available'}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <p className="text-sm font-medium text-gray-500">Job Type</p>
                        <p className="mt-1 text-sm text-gray-900">{contract.job.jobType || 'Not specified'}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Location</p>
                        <p className="mt-1 text-sm text-gray-900">{contract.job.location || 'Not specified'}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Date</p>
                        <p className="mt-1 text-sm text-gray-900">
                          {contract.job.date ? new Date(contract.job.date).toLocaleDateString() : 'Not specified'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Budget</p>
                        <p className="mt-1 text-sm text-gray-900">
                          {contract.job.budget ? `$${contract.job.budget}` : 'Not specified'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <Link href={`/jobDescription?jobId=${contract.jobId}`}>
                    <button className="py-2 px-4 bg-teal-400 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors">
                      View Full Job Details
                    </button>
                  </Link>
                </>
              ) : (
                <div className="text-center py-10 text-gray-500">
                  <p>Job details not available</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}