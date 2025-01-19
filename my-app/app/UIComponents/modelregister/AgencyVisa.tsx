'use client';
import { useState, useEffect } from 'react';

export default function AgencyVisa({ onNext, onPrevious }) {
  const [hasAgency, setHasAgency] = useState(false);
  const [isCitizen, setIsCitizen] = useState(false);
  const [formData, setFormData] = useState({
    hasAgency: false,
    agencyName: '',
    contractStartDate: '',
    contractEndDate: '',
    isCitizen: false,
    visaType: '',
    govId: '',
    idUpload: null,
  });

  const handleHasAgencyChange = (value) => {
    setHasAgency(value);
    setFormData(prev => ({ ...prev, hasAgency: value }));
  };

  const handleIsCitizenChange = (value) => {
    setIsCitizen(value);
    setFormData(prev => ({ ...prev, isCitizen: value }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData(prev => ({ ...prev, [name]: files[0] }));
  };

  useEffect(() => {
    setFormData(prev => ({ ...prev, hasAgency, isCitizen }));
  }, [hasAgency, isCitizen]);

  const handleSave = () => {
    setFormData(prev => ({ ...prev, hasAgency, isCitizen }));
  };

  return (
    <div className="w-full max-w-4xl bg-white p-10 rounded-lg shadow-md">
      {/* Header */}
      <h1 className="text-3xl font-semibold mb-4">Agency and Visa Information</h1>

      <form className="space-y-8">
        {/* Agency Information */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Do you currently have an agency?</label>
          <div className="flex space-x-8 mt-2">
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
              <label className="block text-sm font-medium text-gray-700 mt-4">Agency Name</label>
              <input
                type="text"
                name="agencyName"
                placeholder="Enter agency name"
                value={formData.agencyName}
                onChange={handleInputChange}
                className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Contract Start Date</label>
                <input
                  type="date"
                  name="contractStartDate"
                  value={formData.contractStartDate}
                  onChange={handleInputChange}
                  className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Contract End Date</label>
                <input
                  type="date"
                  name="contractEndDate"
                  value={formData.contractEndDate}
                  onChange={handleInputChange}
                  className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>
          </>
        )}

        {/* Visa Information */}
        <div className="mt-8">
          <label className="block text-sm font-medium text-gray-700">Are you a citizen of Seoul, South Korea?</label>
          <div className="flex space-x-8 mt-2">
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

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">Visa Type</label>
          <select
            name="visaType"
            value={formData.visaType}
            onChange={handleInputChange}
            className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          >
            <option value="">Select visa type</option>
            <option value="Type 1">Type 1</option>
            <option value="Type 2">Type 2</option>
          </select>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">Government-issued ID Number</label>
          <input
            type="text"
            name="govId"
            placeholder="Enter your Alien Registration Number"
            value={formData.govId}
            onChange={handleInputChange}
            className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
          <p className="text-sm text-gray-500 mt-1">
            Please enter the 13-digit number on your Alien Registration Card
          </p>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">ID Upload</label>
          <input
            type="file"
            name="idUpload"
            onChange={handleFileChange}
            className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-8">
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-1 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
          >
            Save
          </button>
          <div className="space-x-4">
            <button
              type="button"
              onClick={onPrevious}
              className="px-5 py-2 text-sm font-medium text-white bg-gray-500 rounded-md hover:bg-gray-600"
            >
              Previous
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
      </form>
    </div>
  );
}