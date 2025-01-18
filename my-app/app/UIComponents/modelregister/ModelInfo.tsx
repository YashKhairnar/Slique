'use client';

import { useState } from 'react';
import CustomRadioButton from '@/app/UIComponents/CustomRadioButton';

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

export default function ModelInfo({ onNext, onPrevious, onSave }) {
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
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    onNext(); // Call the onNext function after form submission
  };

  return (
    <div className="p-6 bg-white shadow rounded-lg">
      <h2 className="text-xl font-bold mb-4">Model Information</h2>
      <form onSubmit={handleSubmit}>
        {/* Hair Color */}
        <div className="mb-4">
          <p className="font-semibold mb-2">Hair Color</p>
          <div className="flex justify-between flex-wrap">
            {colorOptions.map(({ label, value }) => (
              <CustomRadioButton
                key={value}
                id={`hairColor-${value}`}
                name="hairColor"
                value={value}
                checked={formData.hairColor === value}
                onChange={handleChange}
                color={value} // Using the value to match the color
                label={label}
              />
            ))}
          </div>
        </div>

        {/* Eye Color */}
        <div className="mb-4">
          <p className="font-semibold mb-2">Eye Color</p>
          <div className="flex justify-between flex-wrap">
            {colorOptions.map(({ label, value }) => (
              <CustomRadioButton
                key={value}
                id={`eyeColor-${value}`}
                name="eyeColor"
                value={value}
                checked={formData.eyeColor === value}
                onChange={handleChange}
                color={value} // Using the value to match the color
                label={label}
              />
            ))}
          </div>
        </div>

        {/* Measurements */}
        <div className="grid grid-cols-2 gap-4">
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
                onChange={handleChange}
                className="w-full border rounded p-2"
              />
            </div>
          ))}
        </div>

        {/* Tattoos */}
        <div className="mt-4">
          <p className="font-semibold">Do you have Tattoos?</p>
          <div className="flex gap-4 mt-2">
            <label>
              <input
                type="radio"
                name="tattoos"
                value="Yes"
                className="mr-2"
                onChange={handleChange}
              />
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="tattoos"
                value="No"
                className="mr-2"
                onChange={handleChange}
              />
              No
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
                onChange={handleChange}
                placeholder="Please describe your tattoos..."
                className="w-full border rounded p-2"
              ></textarea>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-6 gap-4">
          <button
            type="button"
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            onClick={onPrevious}
          >
            Previous
          </button>
          <div className="space-x-4">
          <button
            type="button"
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={() => onSave(formData)}
          >
            Save
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
          >
            Next
          </button>
          </div>
        </div>
      </form>
    </div>
  );
}