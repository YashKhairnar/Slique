'use client';
import { useState, useEffect } from 'react';
import { visaTypes } from './formOptions';  

export default function AgencyVisa({ onNext, onPrevious, setAgencyInfo }) {
  const [formData, setFormData] = useState({
    hasAgency: false,
    agencyName: '',
    contractStartDate: '',
    contractEndDate: '',
    visaType: '',
    govId: '',
    idUpload: null,
  });

  // Initialize formData with default values
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle file input change
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData(prev => ({ ...prev, [name]: files[0] }));
  };

  // Handle radio button change
  const handleRadioChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Set agencyInfo when formData changes
  useEffect(() => {
    setAgencyInfo(formData);
  }, [formData]);


  // Handle save button click
  const handleSave = () => {
    setAgencyInfo(formData);
  };

  //render the component
  return (
    <div className="w-full max-w-4xl bg-white p-4 sm:p-6 md:p-10 rounded-lg shadow-md">
      {/* Header */}
      <h1 className="text-2xl sm:text-3xl font-semibold mb-2 sm:mb-4">Agency and Visa Information</h1>

      <form className="space-y-4 sm:space-y-8">
        {/* Agency Information */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Do you currently have an agency?</label>
          <div className="flex space-x-8 mt-2">
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="hasAgency"
                value="yes"
                checked={formData.hasAgency === true}
                onChange={() => handleRadioChange('hasAgency', true)}
                className="text-blue-600"
              />
              <span>Yes</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="hasAgency"
                value="no"
                checked={formData.hasAgency === false}
                onChange={() => handleRadioChange('hasAgency', false)}
                className="text-blue-600"
              />
              <span>No</span>
            </label>
          </div>
        </div>

        {formData.hasAgency && (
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
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">Visa Type</label>
          <select
            name="visaType"
            value={formData.visaType}
            onChange={handleInputChange}
            className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          >
            {visaTypes.map((visa)=>{
              return (
                <option key={visa.code} value={visa.code}>
                  {visa.name}
                </option>
              );
            })}
          </select>
        </div>

        {/* Government Number */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">Government Issued ID Number</label>
          <input
            type="text"
            name="govId"
            placeholder="Enter your Government Registration Number"
            value={formData.govId}
            onChange={handleInputChange}
            className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>

        {/* ID Upload */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">Upload ID Proof</label>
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