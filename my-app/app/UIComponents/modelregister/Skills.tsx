import { useState } from "react";

const SkillsForm = ({ onNext, onPrevious, onSave }) => {
  const [skills, setSkills] = useState(["", ""]);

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

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6">What skills would you like to highlight?</h1>
      <p className="text-gray-600 mb-4">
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
            🗑️
          </button>
        </div>
      ))}

      <button
        onClick={addSkill}
        className="text-blue-500 font-medium hover:underline mt-4"
      >
        + Add one more
      </button>

      <div className="flex items-center justify-between mt-6">
        <p className="text-gray-500">Skills: {skills.length}</p>
        <div className="flex gap-4">
          <button className="px-4 py-2 bg-gray-200 rounded" onClick={onPrevious}>Previous</button>
          <button className="px-4 py-2 bg-gray-200 rounded" onClick={onSave}>Save</button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded" onClick={onNext} >Next</button>
        </div>
      </div>
    </div>
  );
};

export default SkillsForm;
