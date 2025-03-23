<<<<<<< HEAD
'use client';
import { useState, useEffect } from 'react';
import DeleteButton from '../deletebutton';

const SkillsForm = ({ onNext, onPrevious, setSkillsData, handleSubmit}) => {
  const [skills, setSkills] = useState([""]);

  useEffect(() => {
    setSkillsData(skills);
  }, [skills]);

  // Handle change in input fields
  const handleSkillChange = (index, value) => {
    const updatedSkills = [...skills];
    updatedSkills[index] = value;
    setSkills(updatedSkills);
  };

  // Add a new skill input
  const addSkill = () => {
    setSkills([...skills, ""]);
  };

  // Remove a skill input
  const removeSkill = (index) => {
    const updatedSkills = skills.filter((_, i) => i !== index);
    setSkills(updatedSkills);
  };

  const handleSave = () => {
    setSkillsData(skills);
  };

  return (
    <div className="w-full max-w-4xl bg-white p-10 rounded-lg shadow-md ">
      {/* Header */}
      <h1 className="text-3xl font-semibold mb-4">What skills would you like to highlight?</h1>
      <p className="text-gray-600 mb-6">
        Choose from our pre-written examples below or write your own.
      </p>

      {skills.map((skill, index) => (
        <div key={index} className="flex items-center gap-4 mb-4">
          <input
            type="text"
            placeholder="e.g. Dance, Playing golf"
            value={skill}
            onChange={(e) => handleSkillChange(index, e.target.value)}
            className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={() => removeSkill(index)}
            className="text-gray-500 hover:text-red-500"
            title="Delete skill"
          >
            <DeleteButton width={16} height={16} color="red" />
          </button>
        </div>
      ))}

      <button
        onClick={addSkill}
        className="text-blue-500 font-medium hover:underline mt-4"
      >
        + Add one more
      </button>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-6">
        <p className="text-gray-500">Skills: {skills.length}</p>
        <div className="flex gap-4">
          <button
            className="px-4 py-2 bg-gray-500 text-white rounded"
            onClick={onPrevious}
          >
            Previous
          </button>
          <button
            className="px-4 py-2 bg-gray-200 text-black rounded"
            onClick={handleSave}
          >
            Save
          </button>
          <button
            className="px-4 py-2 bg-green-500 text-white rounded"
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>
      </div>
  </div>
  );
};

export default SkillsForm;
=======
'use client';
import { useState, useEffect } from 'react';
import DeleteButton from '../deletebutton';

const SkillsForm = ({ onNext, onPrevious, setSkillsData, handleSubmit}) => {
  const [skills, setSkills] = useState([""]);

  useEffect(() => {
    setSkillsData(skills);
  }, [skills]);

  // Handle change in input fields
  const handleSkillChange = (index, value) => {
    const updatedSkills = [...skills];
    updatedSkills[index] = value;
    setSkills(updatedSkills);
  };

  // Add a new skill input
  const addSkill = () => {
    setSkills([...skills, ""]);
  };

  // Remove a skill input
  const removeSkill = (index) => {
    const updatedSkills = skills.filter((_, i) => i !== index);
    setSkills(updatedSkills);
  };

  const handleSave = () => {
    setSkillsData(skills);
  };

  return (
    <div className="w-full max-w-4xl bg-white p-10 rounded-lg shadow-md ">
      {/* Header */}
      <h1 className="text-3xl font-semibold mb-4">What skills would you like to highlight?</h1>
      <p className="text-gray-600 mb-6">
        Choose from our pre-written examples below or write your own.
      </p>

      {skills.map((skill, index) => (
        <div key={index} className="flex items-center gap-4 mb-4">
          <input
            type="text"
            placeholder="e.g. Dance, Playing golf"
            value={skill}
            onChange={(e) => handleSkillChange(index, e.target.value)}
            className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={() => removeSkill(index)}
            className="text-gray-500 hover:text-red-500"
            title="Delete skill"
          >
            <DeleteButton width={16} height={16} color="red" />
          </button>
        </div>
      ))}

      <button
        onClick={addSkill}
        className="text-blue-500 font-medium hover:underline mt-4"
      >
        + Add one more
      </button>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-6">
        <p className="text-gray-500">Skills: {skills.length}</p>
        <div className="flex gap-4">
          <button
            className="px-4 py-2 bg-gray-500 text-white rounded"
            onClick={onPrevious}
          >
            Previous
          </button>
          <button
            className="px-4 py-2 bg-gray-200 text-black rounded"
            onClick={handleSave}
          >
            Save
          </button>
          <button
            className="px-4 py-2 bg-green-500 text-white rounded"
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>
      </div>
  </div>
  );
};

export default SkillsForm;
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
