'use client';
import { useState } from 'react';


export default function AgencyVisa (){  
    const [hasAgency, setHasAgency] = useState(false);  
    const [isCitizen, setIsCitizen] = useState(false);  
  
    return (  
      <div className="flex flex-col w-full min-h-screen bg-gray-100">  
        {/* Main Container */}  
        <div className="flex justify-center">  
          <div className="w-full max-w-4xl bg-white p-8 rounded-lg shadow-md">  
            {/* Agency Information Section */}  
            <h1 className="text-2xl font-bold mb-6">Agency Information</h1>  
            <div className="mb-8 space-y-6">  
              <div>  
                <p className="font-medium mb-2">Do you currently have an agency?</p>  
                <div className="flex space-x-8">  
                  <label className="flex items-center space-x-2">  
                    <input  
                      type="radio"  
                      name="hasAgency"  
                      value="yes"  
                      onChange={() => setHasAgency(true)}  
                      className="text-blue-600"  
                    />  
                    <span>Yes</span>  
                  </label>  
                  <label className="flex items-center space-x-2">  
                    <input  
                      type="radio"  
                      name="hasAgency"  
                      value="no"  
                      onChange={() => setHasAgency(false)}  
                      className="text-blue-600"  
                    />  
                    <span>No</span>  
                  </label>  
                </div>  
              </div>  
              {hasAgency && (  
                <>  
                  <div>  
                    <label className="block text-lg font-medium text-gray-700 mb-2">Agency Name</label>  
                    <input  
                      type="text"  
                      placeholder="Enter agency name"  
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"  
                    />  
                  </div>  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">  
                    <div>  
                      <label className="block text-lg font-medium text-gray-700 mb-2">Contract Start Date</label>  
                      <input  
                        type="date"  
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"  
                      />  
                    </div>  
                    <div>  
                      <label className="block text-lg font-medium text-gray-700 mb-2">Contract End Date</label>  
                      <input  
                        type="date"  
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"  
                      />  
                    </div>  
                  </div>  
                </>  
              )}  
            </div>  
  
            {/* Visa Information Section */}  
            <h1 className="text-2xl font-bold mb-6">Visa Information</h1>  
            <div className="space-y-6">  
              <div>  
                <p className="font-medium mb-2">Are you a citizen of Seoul, South Korea?</p>  
                <div className="flex space-x-8">  
                  <label className="flex items-center space-x-2">  
                    <input  
                      type="radio"  
                      name="isCitizen"  
                      value="yes"  
                      onChange={() => setIsCitizen(true)}  
                      className="text-blue-600"  
                    />  
                    <span>Yes</span>  
                  </label>  
                  <label className="flex items-center space-x-2">  
                    <input  
                      type="radio"  
                      name="isCitizen"  
                      value="no"  
                      onChange={() => setIsCitizen(false)}  
                      className="text-blue-600"  
                    />  
                    <span>No</span>  
                  </label>  
                </div>  
              </div>  
              <div>  
                <label className="block text-lg font-medium text-gray-700 mb-2">Visa Type</label>  
                <select className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">  
                  <option>Select visa type</option>  
                  <option>Type 1</option>  
                  <option>Type 2</option>  
                </select>  
              </div>  
              <div>  
                <label className="block text-lg font-medium text-gray-700 mb-2">Government-issued ID Number</label>  
                <input  
                  type="text"  
                  placeholder="Enter your Alien Registration Number"  
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"  
                />  
                <p className="text-sm text-gray-500 mt-1">Please enter the 13-digit number on your Alien Registration Card</p>  
              </div>  
              <div>  
                <label className="block text-lg font-medium text-gray-700 mb-2">ID Upload</label>  
                <input  
                  type="file"  
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"  
                />  
              </div>  
            </div>  
  
            {/* Navigation Buttons */}  
            <div className="flex justify-between items-center mt-8">  
              <button  
                type="button"  
                className="px-4 py-2 text-lg font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"  
              >  
                Previous  
              </button>  
              <button  
                type="submit"  
                className="px-4 py-2 text-lg font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"  
              >  
                Next  
              </button>  
            </div>  
          </div>  
        </div>  
      </div>  
    );  
  };