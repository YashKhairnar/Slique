"use client";
import { useState } from "react";
import { RiArrowDropDownLine } from "react-icons/ri";

export default function DropDown({ metadata }) {
  const [selectedOptions, setSelectedOptions] = useState([]); // Tracks selected options
  const [isOpen, setIsOpen] = useState(false); // Tracks dropdown visibility

  const allOptions = metadata.options || []; // All available options

  // Function to toggle dropdown visibility
  const toggleDropdown = () => setIsOpen((prev) => !prev);

  // Function to select/deselect an option
  const handleOptionClick = (option) => {
    setSelectedOptions((prevSelected) =>
      prevSelected.includes(option)
        ? prevSelected.filter((item) => item !== option) // Remove if already selected
        : [...prevSelected, option] // Add new option
    );
  };

  return (
    <div className="relative w-[300px] border border-gray-300 rounded-md p-2 m-6 flex justify-between cursor-pointer">
        <h2 className="absolute left-3 -top-3 bg-white px-1 text-sm">{metadata.title}</h2>
         {/* Display selected options */}
         <div className="flex flex-wrap max-h-20 overflow-y-auto" style={{ scrollbarWidth: "thin", scrollbarColor: "#CBD5E0 #F7FAFC" }}>
            {selectedOptions.length > 0 ? (
              selectedOptions.map((option, index) => (
                <div
                  key={index}
                  className="inline-block m-1 bg-gray-200 p-1 rounded-lg text-sm"
                >
                  {option}
                </div>
              ))
            ) : (
              <span className="text-gray-400">Select Options</span>
            )}
        </div>
        <RiArrowDropDownLine size={24} onClick={toggleDropdown} />

      {/* Dropdown Options */}
      {isOpen && (
        <div className="absolute top-full mt-1 border border-gray-300 bg-white w-full rounded-md shadow-md z-10">
          {allOptions.map((option) => (
            <div
              key={option}
              className={`p-2 cursor-pointer hover:bg-gray-200 ${
                selectedOptions.includes(option) ? "bg-gray-100" : ""
              }`}
              onClick={() => handleOptionClick(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
