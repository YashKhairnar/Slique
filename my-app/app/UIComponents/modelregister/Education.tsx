<<<<<<< HEAD
'use client';
import { useState, useEffect } from 'react';

const EducationForm = ({ onNext, onPrevious, setEducationData }) => {
  const [educationFields, setEducationFields] = useState([
    {
      schoolName: "",
      schoolLocation: "",
      degree: "",
      fieldOfStudy: "",
      fromYear: "",
      toYear: "",
    },
  ]);

  useEffect(() => {
    setEducationData(educationFields);
  }, [educationFields]);

  const handleFieldChange = (index, field, value) => {
    const updatedFields = [...educationFields];
    updatedFields[index][field] = value;
    setEducationFields(updatedFields);
  };

  const addEducationField = () => {
    setEducationFields([
      ...educationFields,
      {
        schoolName: "",
        schoolLocation: "",
        degree: "",
        fieldOfStudy: "",
        fromYear: "",
        toYear: "",
      },
    ]);
  };

  const handleSave = () => {
    setEducationData(educationFields);
  };

  return (
    <div className="w-full max-w-4xl bg-white p-10 rounded-lg shadow-md">
      {/* Header */}
      <h1 className="text-3xl font-semibold mb-4">Tell us about your education</h1>
      <p className="text-gray-600 mb-6">
        Enter your education experience so far, even if you are a current student or did not graduate.
      </p>

      {educationFields.map((field, index) => (
        <div key={index} className="mb-6 border p-4 rounded-lg bg-gray-50">
          <h2 className="text-lg font-medium mb-4">Education {index + 1}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">School Name *</label>
              <input
                type="text"
                placeholder="e.g. University of San Carlos"
                value={field.schoolName}
                onChange={(e) => handleFieldChange(index, "schoolName", e.target.value)}
                className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">School Location</label>
              <input
                type="text"
                placeholder="e.g. Cebu City, Cebu, Philippines"
                value={field.schoolLocation}
                onChange={(e) => handleFieldChange(index, "schoolLocation", e.target.value)}
                className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Degree</label>
              <select
                value={field.degree}
                onChange={(e) => handleFieldChange(index, "degree", e.target.value)}
                className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select</option>
                <option value="Bachelor's">Bachelor's</option>
                <option value="Master's">Master's</option>
                <option value="PhD">PhD</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Field of Study</label>
              <input
                type="text"
                placeholder="e.g. Accounting Technology"
                value={field.fieldOfStudy}
                onChange={(e) => handleFieldChange(index, "fieldOfStudy", e.target.value)}
                className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">From</label>
              <input
                type="text"
                placeholder="Year"
                value={field.fromYear}
                onChange={(e) => handleFieldChange(index, "fromYear", e.target.value)}
                className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">To</label>
              <input
                type="text"
                placeholder="Year"
                value={field.toYear}
                onChange={(e) => handleFieldChange(index, "toYear", e.target.value)}
                className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      ))}
      <button
        onClick={addEducationField}
        className="w-full mt-4 px-4 py-2 bg-white text-black rounded border font-bold border-black-400 hover:bg-gray-100"
      >
        + Add another Education
      </button>
      {/* Navigation Buttons */}
      <div className="flex justify-between items-center mt-6">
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
    </div>
  );
};

export default EducationForm;
=======
'use client';
import { useState, useEffect } from 'react';

const EducationForm = ({ onNext, onPrevious, setEducationData }) => {
  const [educationFields, setEducationFields] = useState([
    {
      schoolName: "",
      schoolLocation: "",
      degree: "",
      fieldOfStudy: "",
      fromYear: "",
      toYear: "",
    },
  ]);

  useEffect(() => {
    setEducationData(educationFields);
  }, [educationFields]);

  const handleFieldChange = (index, field, value) => {
    const updatedFields = [...educationFields];
    updatedFields[index][field] = value;
    setEducationFields(updatedFields);
  };

  const addEducationField = () => {
    setEducationFields([
      ...educationFields,
      {
        schoolName: "",
        schoolLocation: "",
        degree: "",
        fieldOfStudy: "",
        fromYear: "",
        toYear: "",
      },
    ]);
  };

  const handleSave = () => {
    setEducationData(educationFields);
  };

  return (
    <div className="w-full max-w-4xl bg-white p-10 rounded-lg shadow-md">
      {/* Header */}
      <h1 className="text-3xl font-semibold mb-4">Tell us about your education</h1>
      <p className="text-gray-600 mb-6">
        Enter your education experience so far, even if you are a current student or did not graduate.
      </p>

      {educationFields.map((field, index) => (
        <div key={index} className="mb-6 border p-4 rounded-lg bg-gray-50">
          <h2 className="text-lg font-medium mb-4">Education {index + 1}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">School Name *</label>
              <input
                type="text"
                placeholder="e.g. University of San Carlos"
                value={field.schoolName}
                onChange={(e) => handleFieldChange(index, "schoolName", e.target.value)}
                className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">School Location</label>
              <input
                type="text"
                placeholder="e.g. Cebu City, Cebu, Philippines"
                value={field.schoolLocation}
                onChange={(e) => handleFieldChange(index, "schoolLocation", e.target.value)}
                className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Degree</label>
              <select
                value={field.degree}
                onChange={(e) => handleFieldChange(index, "degree", e.target.value)}
                className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select</option>
                <option value="Bachelor's">Bachelor's</option>
                <option value="Master's">Master's</option>
                <option value="PhD">PhD</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Field of Study</label>
              <input
                type="text"
                placeholder="e.g. Accounting Technology"
                value={field.fieldOfStudy}
                onChange={(e) => handleFieldChange(index, "fieldOfStudy", e.target.value)}
                className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">From</label>
              <input
                type="text"
                placeholder="Year"
                value={field.fromYear}
                onChange={(e) => handleFieldChange(index, "fromYear", e.target.value)}
                className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">To</label>
              <input
                type="text"
                placeholder="Year"
                value={field.toYear}
                onChange={(e) => handleFieldChange(index, "toYear", e.target.value)}
                className="mt-1 w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      ))}
      <button
        onClick={addEducationField}
        className="w-full mt-4 px-4 py-2 bg-white text-black rounded border font-bold border-black-400 hover:bg-gray-100"
      >
        + Add another Education
      </button>
      {/* Navigation Buttons */}
      <div className="flex justify-between items-center mt-6">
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
    </div>
  );
};

export default EducationForm;
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
