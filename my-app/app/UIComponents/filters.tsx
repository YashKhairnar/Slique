<<<<<<< HEAD
import React, { useState } from "react";
=======
import React from "react";
import BudgetSlider from "./Budgetslider";
import ShootingHoursSlider from "./shootingHoursSlider";
>>>>>>> bf96f8ba9bbd2b5b0ec2d4c6542dd947a11e3e78

const FilterComponent = () => {
  return (
    <div className="fixed p-4 right-20 top-20 h-[700px] w-[400px] bg-white border-l shadow-lg transform transition-transform duration-300 ease-in-out overflow-y-auto">
      {/* Nationality Section */}
      <div className="p-2 flex flex-col items-start justify-center gap-4">
        <label className="text-sm font-bold peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
          Nationality
        </label>
        <div className="flex space-x-2">
          <button className="border rounded-md px-2 py-1 hover:bg-black hover:text-white">Korean</button>
          <button className="border rounded-md px-2 py-1  hover:bg-black hover:text-white">International</button>
        </div>
      </div>

      {/* Gender Section */}
      <div className="p-2 flex flex-col items-start justify-center gap-4">
        <label className="text-sm font-bold peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
          Gender
        </label>
        <div className="flex space-x-2">
          <button className="border rounded-md px-2 py-1 hover:bg-black hover:text-white">Male</button>
          <button className="border rounded-md px-2 py-1  hover:bg-black hover:text-white">Female</button>
        </div>
      </div>

      {/* Height Section */}
      <div className="p-2 flex flex-col items-start justify-center gap-4">
        <label className="text-sm font-bold peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
          Height
        </label>
        <div className="flex space-x-2">
          <div className="flex items-center gap-2">
            <input
              id="min-height"
              type="number"
              placeholder="Min"
              className="flex w-24 h-10 rounded-md border px-3 py-2 text-sm bg-background ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            />
            <span>cm - </span>
            <input
              type="number"
              placeholder="Max"
              className="flex w-24 h-10 rounded-md border px-3 py-2 text-sm bg-background ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            />
            <span>cm</span>
          </div>
        </div>
      </div>

      {/* Hair & Eye Color Sections */}
      <ColorSelector title="Hair" colors={["Black", "Brown", "Blonde", "Dark Blonde", "Platinum", "Red", "Blue", "Grey", "Bold"]} />
      <ColorSelector title="Eye Color" colors={["Black", "Brown", "Grey", "Hazel", "Green", "Blue"]} />

      {/* Budget Section */}
      <BudgetSlider />

      {/* Shooting Hours slider */}
      <ShootingHoursSlider/>

      {/* Shooting Location Section */}
      <div>
        <div className="p-2 flex flex-col items-start justify-center gap-4">
          <label className="text-sm font-bold peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
            Shooting Location
          </label>
          <div className="flex overflow-x-auto space-x-2">
            <button className="border rounded-md px-2 py-1 hover:bg-black hover:text-white">Indoor</button>
            <button className="border rounded-md px-2 py-1  hover:bg-black hover:text-white">Outdoor</button>
            <button className="border rounded-md px-2 py-1  hover:bg-black hover:text-white">Outside Seoul</button>
          </div>
        </div>
      </div>

      {/* others */}
      <div>
        <div className="p-2 flex flex-col items-start justify-center gap-4">
          <label className="text-sm font-bold peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
            Other
          </label>
          <div className="flex overflow-x-auto space-x-2">
            <button className="border rounded-md px-2 py-1 hover:bg-black hover:text-white">Exposure Included</button>
            <button className="border rounded-md px-2 py-1  hover:bg-black hover:text-white">Multiple brands</button>
          </div>
        </div>
      </div>
      

      {/* Submit Button */}
      <div className="p-2 flex justify-center">
        <button className="w-full text-white px-4 py-2 rounded-md bg-black">Apply</button>
      </div>
    </div>
  );
};

const ColorSelector = ({ title, colors }) => (
  <div className="p-2 flex flex-col items-start justify-center gap-4">
    <label className="text-sm font-bold peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
      {title}
    </label>
    <div className="flex flex-wrap gap-4">
      {colors.map((color, idx) => (
        <button key={idx} className="flex flex-col items-center gap-1" aria-label={color}>
          <div
            className="w-6 h-6 rounded-full border-2 border-gray-200"
            style={{ backgroundColor: getColor(color) }}
          ></div>
          <span className="text-xs text-gray-600">{color}</span>
        </button>
      ))}
    </div>
  </div>
);

const getColor = (color) => {
  switch (color) {
    case "Black":
      return "rgb(0, 0, 0)";
    case "Brown":
      return "rgb(139, 69, 19)";
    case "Blonde":
      return "rgb(255, 215, 0)";
    case "Dark Blonde":
      return "rgb(222, 184, 135)";
    case "Platinum":
      return "rgb(229, 228, 226)";
    case "Red":
      return "rgb(255, 69, 0)";
    case "Blue":
      return "rgb(65, 105, 225)";
    case "Grey":
      return "rgb(128, 128, 128)";
    case "Hazel":
      return "rgb(142, 118, 24)";
    case "Green":
      return "rgb(34, 139, 34)";
    default:
      return "rgb(255, 255, 255)";
  }
};

export default FilterComponent;
