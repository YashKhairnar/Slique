'use client';
import { X, DeleteIcon } from 'lucide-react';
import { useState, useEffect } from 'react';

const EntertainmentExperience = ({ onNext, onPrevious, setExperienceData }) => {
  const [experiences, setExperiences] = useState([{ id: 1, year: '', title: '', contentType: '', role: '', company: '', location: '' }]);

  useEffect(() => {
    setExperienceData(experiences);
  }, [experiences]);

  // Function to handle input changes
  const handleInputChange = (id, key, value) => {
    setExperiences((prev) =>
      prev.map((exp) => (exp.id === id ? { ...exp, [key]: value } : exp))
    );
  };

  // Function to add a new experience
  const addExperience = () => {
    const newId = experiences.length > 0 ? experiences[experiences.length - 1].id + 1 : 1;
    setExperiences((prev) => [...prev, { id: newId, year: '', title: '', contentType: '', role: '', company: '', location: '' }]);
  };

  // Function to remove an experience
  const removeExperience = (id) => {
    setExperiences((prev) => prev.filter((exp) => exp.id !== id));
  };

  // Function to handle save action
  const handleSave = () => {
    setExperienceData(experiences);
  };

  return (
    <div className="w-full max-w-4xl bg-white p-10 rounded-lg shadow-md ">
      {/* Header */}
      <h1 className="text-3xl font-semibold mb-4">Tell us about your Work Experience</h1>
      <p className="mb-6">Start with your most recent position and work backwards.</p>

      {experiences.map((exp, index) => (
        <div key={exp.id} className="border p-4 mb-4 relative bg-gray-50">
          <h2 className="font-semibold mb-2">Experience {index + 1}</h2>
          <button
            onClick={() => removeExperience(exp.id)}
            className="absolute top-4 right-4 text-red-600 hover:underline bg-red-300 p-1 rounded-md"
          >
            <X size={14}/>
          </button>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Filming Title *</label>
              <input
                type="text"
                placeholder="e.g. Squid Game"
                value={exp.title}
                onChange={(e) => handleInputChange(exp.id, 'title', e.target.value)}
                className="border p-2 w-full rounded"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Content Type *</label>
              <input
                type="text"
                placeholder="e.g. Drama, Movie, Entertainment"
                value={exp.contentType}
                onChange={(e) => handleInputChange(exp.id, 'contentType', e.target.value)}
                className="border p-2 w-full rounded"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Role</label>
              <input
                type="text"
                placeholder="e.g. Lead, Supporting, Minor Role"
                value={exp.role}
                onChange={(e) => handleInputChange(exp.id, 'role', e.target.value)}
                className="border p-2 w-full rounded"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Filming Year *</label>
              <select
                value={exp.year}
                onChange={(e) => handleInputChange(exp.id, 'year', e.target.value)}
                className="border p-2 w-full rounded"
              >
                <option value="">Select year</option>
                {Array.from({ length: 50 }, (_, i) => new Date().getFullYear() - i).map(
                  (year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  )
                )}
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">Company</label>
              <input
                type="text"
                placeholder="e.g. Netflix"
                value={exp.company}
                onChange={(e) => handleInputChange(exp.id, 'company', e.target.value)}
                className="border p-2 w-full rounded"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Filming Location</label>
              <input
                type="text"
                placeholder="e.g. Seoul, South Korea"
                value={exp.location}
                onChange={(e) => handleInputChange(exp.id, 'location', e.target.value)}
                className="border p-2 w-full rounded"
              />
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={addExperience}
        className="w-full mt-4 mb-6 px-4 py-2 bg-white text-black rounded border font-bold border-black-400 hover:bg-gray-100"
      >
        + Add another position
      </button>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center">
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

export default EntertainmentExperience;