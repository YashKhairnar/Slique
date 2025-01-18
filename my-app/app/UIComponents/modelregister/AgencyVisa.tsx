'use client';
import { useState, useEffect } from 'react';


// treating the agencyInfo as formdata
export default function AgencyVisa({ formData = {}, setFormData, onNext, onPrevious }) {

  const [hasAgency, setHasAgency] = useState(formData.hasAgency || false);
  const [isCitizen, setIsCitizen] = useState(formData.isCitizen || false);

  const handleHasAgencyChange = (value) => {
    setHasAgency(value);
    setFormData({ ...formData, hasAgency: value });
  };

  const handleIsCitizenChange = (value) => {
    setIsCitizen(value);
    setFormData({ ...formData, isCitizen: value });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files[0] });
  };

  useEffect(() => {
    setFormData({ hasAgency, isCitizen, ...formData });
  }, [hasAgency, isCitizen]);

  const handleSave = () => {
    setFormData({...formData});
  };

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-4xl bg-white p-8 rounded-lg">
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
                  checked={hasAgency === true}
                  onChange={() => handleHasAgencyChange(true)}
                  className="text-blue-600"
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="hasAgency"
                  value="no"
                  checked={hasAgency === false}
                  onChange={() => handleHasAgencyChange(false)}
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
                  name="agencyName"
                  placeholder="Enter agency name"
                  value={formData.agencyName || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Contract Start Date
                  </label>
                  <input
                    type="date"
                    name="contractStartDate"
                    value={formData.contractStartDate || ''}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Contract End Date
                  </label>
                  <input
                    type="date"
                    name="contractEndDate"
                    value={formData.contractEndDate || ''}
                    onChange={handleInputChange}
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
                  checked={isCitizen === true}
                  onChange={() => handleIsCitizenChange(true)}
                  className="text-blue-600"
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="isCitizen"
                  value="no"
                  checked={isCitizen === false}
                  onChange={() => handleIsCitizenChange(false)}
                  className="text-blue-600"
                />
                <span>No</span>
              </label>
            </div>
          </div>
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2">Visa Type</label>
            <select
              name="visaType"
              value={formData.visaType || ''}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select visa type</option>
              <option value="Type 1">Type 1</option>
              <option value="Type 2">Type 2</option>
            </select>
          </div>
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2">
              Government-issued ID Number
            </label>
            <input
              type="text"
              name="govId"
              placeholder="Enter your Alien Registration Number"
              value={formData.govId || ''}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
            <p className="text-sm text-gray-500 mt-1">
              Please enter the 13-digit number on your Alien Registration Card
            </p>
          </div>
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2">ID Upload</label>
            <input
              type="file"
              name="idUpload"
              onChange={handleFileChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-8">
          <button
            type="button"
            onClick={onPrevious}
            className="px-5 py-2 text-sm font-medium text-white bg-gray-500 rounded-md hover:bg-gray-600"
          >
            Previous
          </button>
          <div className="space-x-4">
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-1 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
            >
              Save
            </button>

            <button
              type="button"
              onClick={onNext}
              className="px-5 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}