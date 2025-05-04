'use client';
import { useState, useEffect } from 'react';
import DeleteButton from '../deletebutton';

<<<<<<< HEAD
const SkillsForm = ({ onPrevious, setSkillsData, handleSubmit, isSubmitting = false }) => {
=======
const SkillsForm = ({  onNext, onPrevious, setSkillsData, handleSubmit}) => {
>>>>>>> d1bbb8c45f66e9b076a8c6cbac4dfe882ee07f2d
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
      <div className="flex justify-between items-center mt-8">
        <button
          type="button"
          onClick={handleSave}
          disabled={isSubmitting}
          className={`px-5 py-1 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Save
        </button>
        <div className="space-x-4">
          <button
            type="button"
            onClick={onPrevious}
            disabled={isSubmitting}
            className={`px-5 py-2 text-sm font-medium text-white bg-gray-500 rounded-md hover:bg-gray-600 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Previous
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`px-5 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </span>
            ) : (
              'Submit'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillsForm;