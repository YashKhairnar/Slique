import React, { useState } from 'react';
import DeleteButton from '@/app/UIComponents/deletebutton';

const EntertainmentExperience = ({ onNext, onPrevious, onSave }) => {
  const [experiences, setExperiences] = useState([{ id: 1, year: '' }]);

  const handleYearChange = (id, year) => {
    setExperiences((prev) =>
      prev.map((exp) => (exp.id === id ? { ...exp, year } : exp))
    );
  };

  const addExperience = () => {
    const newId = experiences.length > 0 ? experiences[experiences.length - 1].id + 1 : 1;
    setExperiences((prev) => [...prev, { id: newId, year: '' }]);
  };

  const removeExperience = (id) => {
    setExperiences((prev) => prev.filter((exp) => exp.id !== id));
  };

  return (
    <div className="w-full min-h-screen  p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-2xl font-bold mb-4">Tell us about your Entertainment Experience</h1>
      <p className="mb-6">
        Start with your most recent position and work backwards.
      </p>
      {experiences.map((exp, index) => (
        <div key={exp.id} className="border p-4 mb-4 relative">
          <h2 className="font-semibold mb-2">Experience {index + 1}</h2>
          <div>
          <button
            onClick={() => removeExperience(exp.id)}
            className="absolute top-4 right-4 text-red-600"
          >
            Delete
          </button>
          
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Filming Title *</label>
              <input
                type="text"
                placeholder="e.g. Squid Game"
                className="border p-2 w-full rounded"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Content Type *</label>
              <input
                type="text"
                placeholder="e.g. Drama, Movie, Entertainment"
                className="border p-2 w-full rounded"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Role</label>
              <input
                type="text"
                placeholder="e.g. Lead, Supporting, Minor Role"
                className="border p-2 w-full rounded"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Filming Year *</label>
              <select
                value={exp.year}
                onChange={(e) => handleYearChange(exp.id, e.target.value)}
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
                className="border p-2 w-full rounded"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Filming Location</label>
              <input
                type="text"
                placeholder="e.g. Seoul, South Korea"
                className="border p-2 w-full rounded"
              />
            </div>
          </div>
        </div>
      ))}
      <button
        onClick={addExperience}
        className="w-full mt-4 px-4 py-2 bg-white text-black rounded border font-bold border-black-400"
      >
        + Add another position
      </button>
      <div className="flex justify-between mt-6">
        <button className="px-4 py-2 bg-gray-200 rounded"
        onClick={onPrevious}>Previous</button>
        <div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded mr-2"
          onClick={onSave}
          >
            Save
          </button>
          <button className="px-4 py-2 bg-purple-600 text-white rounded"onClick={onNext}>
            
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default EntertainmentExperience;
