'use client'
import React, { useState, useEffect, Suspense } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Checkbox } from "@heroui/checkbox";
import { set } from 'date-fns';

export default function ModelContractInteraction() {
  const params = useParams<{contractId:string}>();
  const conId = params.contractId
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('steps');
  const [stepContent, setStepContent] = useState({});
  const [editingStep, setEditingStep] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false)  
  // Get contract details
  useEffect(() => {
    const getContract = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/getContract?id=${conId}`);
        const body = await res.json();
        const con = body.contract;
        setContract(con);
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
  const steps = contract?.contractSteps ? 
    (typeof contract.contractSteps === 'string' 
      ? JSON.parse(contract.contractSteps) 
      : contract.contractSteps) 
    : [];

  // Handle content change for a step
  const handleContentChange = (e, stepIndex) => {
    const value = e.target.value;
    setStepContent({
      ...stepContent,
      [stepIndex]: value
    });
  };

  // Handle checkbox change for a step  
  const handleCheckboxChange = (e, stepIndex) => {
    const checked = e.target.checked ? 'checked' : 'unchecked'; // Toggle the checkbox state
    setStepContent({
      [stepIndex]: checked
    });
  };

  // Handle file upload for a step
  const handleFileUpload = (e, stepIndex) => {
    const file = e.target.files[0];
    setStepContent({
      ...stepContent,
      [stepIndex]: file
    });
  };

  // Save step content
  const saveStepContent = async (stepIndex) => {
    const content = stepContent[stepIndex];
    const formData = new FormData();
    formData.append('content', content);

    try {
      const res = await fetch(`/api/saveStepContent?contractId=${conId}&stepIndex=${stepIndex}`, {
        method: 'POST',
        body: formData
      });

      if (!res.ok) {
        throw new Error('Failed to save content');
      }

      alert('Content saved successfully');
      setEditingStep(null); // Exit editing mode after saving
    } catch (error) {
      console.error('Error saving content:', error);
      alert('Failed to save content');
    }
  };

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
          <p className="text-gray-600 mb-4">The contract you are looking for doesn not exist or you don not have permission to view it.</p>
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
            <span className="inline-flex items-center px-3 py-1 rounded-full text-md font-medium bg-green-100 text-green-800">
              {contract.job.status}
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
            <p className="mt-2 text-sm text-gray-900">{new Date(contract.createdAt).toLocaleDateString()}</p>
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
                  ? 'text-teal-500 border-b-2 border-teal-500'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Contract Steps
            </button>
            <button
              onClick={() => setActiveTab('job')}
              className={`px-4 py-4 text-sm font-medium ${
                activeTab === 'job'
                  ? 'text-teal-500 border-b-2 border-teal-500'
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
              <h2 className="text-lg font-medium text-gray-900 mb-4">Contract Steps</h2>
              {Array.isArray(steps) && steps.length > 0 ? (
                <div className="space-y-6">
                  {steps.map((step, index) => (
                    // stepcard 
                    <div key={index} className="bg-gray-50 rounded-lg p-4 flex justify-between items-center">
                      <div className="flex items-center mb-2">
                        <div className="h-6 w-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-medium mr-2">
                          {step.step}
                        </div>
                        <div className='flex flex-col p-2'>
                          <h3 className="text-md font-medium text-gray-900">{step.title || `Step ${step.step}`}</h3>
                          <p className="text-sm text-gray-600">{step.description || 'No description available'}</p>
                          <p className='px-1 max-w-fit text-sm font-light bg-teal-100 text-teal-700 border-1 border-dashed border-teal-500 '>{step.contentType}</p>
                        </div>
                      </div>
                      
                      
                      {/* Content interaction */}
                       <div className="flex items-center space-x-4">
                          {step.status === 'complete' && (
                          <span className="p-2 rounded-full text-sm font-medium bg-green-100 text-green-800">
                            Completed
                          </span>
                          )}
                          
                          <button
                            onClick={() => {
                              setEditModalOpen(true)
                              setEditingStep(step.step)
                            }}
                            className=" p-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
                          >
                            Edit
                          </button>
                        </div>


                      {editingStep === step.step && editModalOpen && (
                        <div className="absolute top-0 left-0 w-full h-full bg-gray-900 bg-opacity-50 flex items-center justify-center z-50">
                          {step.contentType === 'text' && (
                            <div className='bg-white p-6 rounded-lg shadow-lg w-full max-w-md'>
                              <label className="block text-sm font-medium text-gray-700">Edit Content</label>
                              <textarea
                                value={stepContent[step.step] || step.content || ''}
                                onChange={(e) => handleContentChange(e, step.step)}
                                className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                                rows="2"
                              ></textarea>
                              <div className="flex mt-1 space-x-2">
                                <button
                                onClick={() => saveStepContent(step.step)}
                                className="py-1 px-3 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                                >
                                Save
                                </button>
                                <button
                                  onClick={() => setEditModalOpen(false)}
                                  className="py-1 px-3 bg-black text-white text-sm rounded"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          )}

                          {step.contentType === 'file' && (
                            <div className='bg-white p-6 rounded-lg shadow-lg w-full max-w-md'>
                              <label className="block text-sm font-medium text-gray-700">Upload File</label>
                              <input
                                type="file"
                                onChange={(e) => handleFileUpload(e, step.step)}
                                className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                              />
                              <button
                                onClick={() => saveStepContent(step.step)}
                                className="mt-2 py-1 px-3 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                              >
                                Upload
                              </button>
                              <button
                                onClick={() => setEditModalOpen(false)}
                                className="mt-2 py-1 px-3 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                              >
                                Cancel
                              </button>
                            </div>
                          )}

                          {step.contentType === 'checkbox' && (
                            <div className='bg-white p-6 rounded-lg shadow-lg w-full max-w-md'>
                              <Checkbox
                                onChange={(e) => {
                                handleCheckboxChange(e, step.step)
                              }}
                            >
                              Mark as Completed
                            </Checkbox>
                            <button  onClick={() => saveStepContent(step.step)} className="mt-2 py-1 px-3 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">
                              Save
                            </button>
                            <button onClick={() => setEditModalOpen(false)} className="mt-2 py-1 px-3 bg-black text-white text-sm rounded">
                              Cancel
                            </button>
                            </div>
                          )}

                          {step.contentType === 'signature' && (
                            <div className='bg-white p-6 rounded-lg shadow-lg w-full max-w-md'>
                              <label className="block text-sm font-medium text-gray-700">Signature</label>
                              <input
                                type="text"
                                value={stepContent[step.step] || step.content || ''}
                                onChange={(e) => handleContentChange(e, step.step)}
                                className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                              />
                              <div className="flex mt-1 space-x-2">
                                <button
                                onClick={() => saveStepContent(step.step)}
                                className="py-1 px-3 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                                >
                                Save
                                </button>
                                <button
                                  onClick={() => setEditModalOpen(false)}
                                  className="py-1 px-3 bg-black text-white text-sm rounded"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-gray-500">
                  <p>No contract steps defined yet</p>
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
                    <button className="py-2 px-4 bg-teal-400 text-white text-sm font-medium rounded-md hover:bg-teal-500 transition-colors">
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