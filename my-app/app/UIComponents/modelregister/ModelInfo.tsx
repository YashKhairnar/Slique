'use client';
import { useState, useEffect } from 'react';
import CustomRadioButton from '@/app/UIComponents/CustomRadioButton';
import { fashionCategories } from './formOptions';
import { button } from '@nextui-org/theme';
import { Button } from '@heroui/button';
// Define the color options as a constant
const colorOptions = [
  { label: 'Black', value: 'black' },
  { label: 'Brown', value: 'brown' },
  { label: 'Blonde', value: '#fbe7a1' },
  { label: 'Dark Blonde', value: '#A68863' },
  { label: 'Platinum', value: '#e5e4e2' },
  { label: 'Red', value: 'red' },
  { label: 'Blue', value: 'blue' },
  { label: 'Grey', value: '#808080' },
  { label: 'Bold', value: '#fff5ee' },
];


export default function ModelInfo({ setModelInfo, onNext, onPrevious }) {
  const [formData, setFormData] = useState({
    hairColor: "",
    eyeColor: "",
    height: "",
    bust: "",
    waist: "",
    hips: "",
    topSize: "",
    bottomSize: "",
    shoeSize: "",
    tattoos: "",
    tattooDescription: "",
    categories: [ ]
  });

  // Initialize formData with the modelInfo prop if available
  useEffect(() => {
    setModelInfo(formData);
  }, [formData]);

  // Handle input changes for text and number fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle radio button changes
  const handleRadioChange = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle save button click
  const handleSave = () => {
    setModelInfo(formData);
  };
  //render the component
  return (
    <div className="w-full max-w-4xl bg-white p-4 sm:p-6 md:p-10 rounded-lg shadow-md">
      {/* Header */}
      <h1 className="text-2xl sm:text-3xl font-semibold mb-2 sm:mb-4">Model Information</h1>

      <form className="space-y-4 sm:space-y-8">
        {/* Hair Color */}
        <div className="mb-4">
          <label className="block font-semibold  text-black mb-1">Hair Color</label>
          <div className="flex justify-between flex-wrap">
            {colorOptions.map(({ label, value }) => (
              <CustomRadioButton
                key={value}
                id={`hairColor-${value}`}
                name="hairColor"
                value={label}
                checked={formData.hairColor === value}
                onChange={(e) => handleRadioChange('hairColor', value)}
                color={value}
                label={label}
              />
            ))}
          </div>
        </div>

        {/* Eye Color */}
        <div className="mb-4">
          <label className="block font-semibold text-black mb-1">Eye Color</label>
          <div className="flex justify-between flex-wrap">
            {colorOptions.map(({ label, value }) => (
              <CustomRadioButton
                key={value}
                id={`eyeColor-${value}`}
                name="eyeColor"
                value={value}
                checked={formData.eyeColor === value}
                onChange={(e) => handleRadioChange('eyeColor', value)}
                color={value}
                label={label}
              />
            ))}
          </div>
        </div>        {/* Fashion Categories */}
        <div className="mb-4">
          <label className="block font-semibold text-black mb-1">Categories</label>
          <div className="flex flex-wrap gap-2 sm:gap-4">
            {fashionCategories.map((category) => (
              <button
                key={category.value}
                type="button"
                className={`px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm rounded-md ${
                  formData.categories.includes(category.value)
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
                onClick={() => {
                  setFormData((prevData) => ({
                    ...prevData,
                    categories: prevData.categories.includes(category.value)
                      ? prevData.categories.filter((cat) => cat !== category.value)
                      : [...prevData.categories, category.value],
                  }));
                }}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>


        {/* Measurements */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { label: "Height", name: "height", unit: "cm" },
            { label: "Bust", name: "bust", unit: "inch" },
            { label: "Waist", name: "waist", unit: "inch" },
            { label: "Hips", name: "hips", unit: "inch" },
            { label: "Top Size", name: "topSize", unit: "cm" },
            { label: "Bottom Size", name: "bottomSize", unit: "cm" },
            { label: "Shoe Size", name: "shoeSize", unit: "mm" }
          ].map(({ label, name, unit }) => (
            <div key={name} className="mb-4">
              <label className="block font-semibold mb-1">{label} ({unit})</label>
              <input
                type="number"
                name={name}
                value={formData[name]}
                onChange={handleInputChange}
                className="w-full border rounded p-2"
              />
            </div>
          ))}
        </div>

        {/* Tattoos */}
        <div className="mt-4">
          <label className="block font-semibold text-black mb-1">Do you have Tattoos?</label>
          <div className="flex gap-4 mt-2">
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="tattoos"
                value="Yes"
                checked={formData.tattoos === "Yes"}
                onChange={(e) => handleRadioChange('tattoos', "Yes")}
                className="text-blue-600"
              />
              <span>Yes</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="tattoos"
                value="No"
                checked={formData.tattoos === "No"}
                onChange={(e) => handleRadioChange('tattoos', "No")}
                className="text-blue-600"
              />
              <span>No</span>
            </label>
          </div>

          {/* Tattoo Description */}
          {formData.tattoos === "Yes" && (
            <div className="mt-4">
              <label className="block font-semibold mb-1">
                Tattoo Description
              </label>
              <textarea
                name="tattooDescription"
                value={formData.tattooDescription}
                onChange={handleInputChange}
                placeholder="Please describe your tattoos..."
                className="w-full border rounded p-2"
              ></textarea>
            </div>
          )}
        </div>        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4">
          <button
            type="button"
            onClick={handleSave}
            className="w-full sm:w-auto px-5 py-1 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
          >
            Save
          </button>
          <div className="flex w-full sm:w-auto space-x-2 sm:space-x-4">
            <button
              type="button"
              onClick={onPrevious}
              className="flex-1 sm:flex-initial px-4 sm:px-5 py-2 text-sm font-medium text-white bg-gray-500 rounded-md hover:bg-gray-600"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={onNext}
              className="flex-1 sm:flex-initial px-4 sm:px-5 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
            >
              Next
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}