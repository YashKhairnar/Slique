"use client";
import React, { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";

const EntertainmentExperience = ({ onNext, onPrevious, onSave }) => {
  const [experiences, setExperiences] = useState([]);

  useEffect(() => {
    const savedExperiences = JSON.parse(localStorage.getItem("entertainmentExperiences")) || [{ id: 1, year: "", title: "", type: "", role: "", company: "", location: "" }];
    setExperiences(savedExperiences);
  }, []);

  const handleInputChange = (id, field, value) => {
    setExperiences((prev) =>
      prev.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp))
    );
  };

  const addExperience = () => {
    const newId = experiences.length > 0 ? experiences[experiences.length - 1].id + 1 : 1;
    setExperiences([...experiences, { id: newId, year: "", title: "", type: "", role: "", company: "", location: "" }]);
  };

  const removeExperience = (id) => {
    setExperiences((prev) => prev.filter((exp) => exp.id !== id));
  };

  const handleSave = () => {
    localStorage.setItem("entertainmentExperiences", JSON.stringify(experiences));
    onSave();
  };

  return (
    <div >
      <h1 className="text-2xl font-bold mb-4">Tell us about your Entertainment Experience</h1>
      <p className="mb-6">Start with your most recent position and work backwards.</p>

      {experiences.map((exp, index) => (
        <div key={exp.id} className="border p-4 mb-4 relative">
          <h2 className="font-semibold mb-2">Experience {index + 1}</h2>
          <button onClick={() => removeExperience(exp.id)} className="absolute top-4 right-4 text-red-600">
            <Trash2 className="h-5 w-5" />
          </button>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Filming Title *</label>
              <input type="text" value={exp.title} onChange={(e) => handleInputChange(exp.id, "title", e.target.value)} className="border p-2 w-full rounded" placeholder="e.g. Squid Game"/>
            </div>
            <div>
              <label className="block font-medium mb-1">Content Type *</label>
              <input type="text" value={exp.type} onChange={(e) => handleInputChange(exp.id, "type", e.target.value)} className="border p-2 w-full rounded" placeholder="e.g. Drama, Movie, Entertainment"/>
            </div>
            <div>
              <label className="block font-medium mb-1">Role</label>
              <input type="text" value={exp.role} onChange={(e) => handleInputChange(exp.id, "role", e.target.value)} className="border p-2 w-full rounded" placeholder="e.g. Lead, Supporting, Minor Role"/>
            </div>
            <div>
              <label className="block font-medium mb-1">Filming Year *</label>
              <select value={exp.year} onChange={(e) => handleInputChange(exp.id, "year", e.target.value)} className="border p-2 w-full rounded">
                <option value="">Select year</option>
                {Array.from({ length: 50 }, (_, i) => new Date().getFullYear() - i).map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">Company</label>
              <input type="text" value={exp.company} onChange={(e) => handleInputChange(exp.id, "company", e.target.value)} className="border p-2 w-full rounded" placeholder="e.g. Netflix"/>
            </div>
            <div>
              <label className="block font-medium mb-1">Filming Location</label>
              <input type="text" value={exp.location} onChange={(e) => handleInputChange(exp.id, "location", e.target.value)} className="border p-2 w-full rounded" placeholder="e.g. Seoul, South Korea"/>
            </div>
          </div>
        </div>
      ))}

      <button onClick={addExperience} className="w-full mt-4 px-4 py-2 bg-white text-black rounded border font-bold border-black-400">
        + Add another position
      </button>

      <div className="flex justify-between mt-6">
        <button className="px-4 py-2 bg-gray-200 rounded" onClick={onPrevious}>Previous</button>
        <div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded mr-2" onClick={handleSave}>Save</button>
          <button className="px-4 py-2 bg-purple-600 text-white rounded" onClick={onNext}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default EntertainmentExperience;
