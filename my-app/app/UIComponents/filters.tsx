import React, { useState } from "react";

const FilterComponent = () => {
  return (
    <div className="p-6 space-y-8">
      {/* Nationality Section */}
      <div className="space-y-3">
        <label className="text-sm font-medium peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
          Nationality
        </label>
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          <button className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium ring-offset-background transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring border px-4 py-2 h-8 whitespace-nowrap bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground">
            Korean
          </button>
          <button className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium ring-offset-background transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring border px-4 py-2 h-8 whitespace-nowrap bg-background hover:bg-accent hover:text-accent-foreground">
            International
          </button>
        </div>
      </div>

      {/* Gender Section */}
      <div className="space-y-3">
        <label className="text-sm font-medium peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
          Gender
        </label>
        <div className="flex flex-wrap gap-2">
          <button className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium ring-offset-background transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring border px-4 py-2 h-8 whitespace-nowrap bg-background hover:bg-accent hover:text-accent-foreground">
            Male
          </button>
          <button className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium ring-offset-background transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring border px-4 py-2 h-8 whitespace-nowrap bg-background hover:bg-accent hover:text-accent-foreground">
            Female
          </button>
        </div>
      </div>

      {/* Height Section */}
      <div className="space-y-3">
        <label className="text-sm font-medium peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
          Height
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            className="flex w-24 h-10 rounded-md border px-3 py-2 text-sm bg-background ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          />
          <span>cm</span>
          <span>-</span>
          <input
            type="number"
            placeholder="Max"
            className="flex w-24 h-10 rounded-md border px-3 py-2 text-sm bg-background ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          />
          <span>cm</span>
        </div>
      </div>

      {/* Hair Section */}
      <div className="space-y-3">
        <label className="text-sm font-medium peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
          Hair
        </label>
        <div className="flex flex-wrap gap-4">
          {["Black", "Brown", "Blonde", "Dark Blonde", "Platinum", "Red", "Blue", "Grey", "Bold"].map((color, idx) => (
            <button key={idx} className="flex flex-col items-center gap-1">
              <div
                className="w-6 h-6 rounded-full border-2 border-gray-200"
                style={{ backgroundColor: getColor(color) }}
              ></div>
              <span className="text-xs">{color}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Eye Color Section */}
      <div className="space-y-3">
        <label className="text-sm font-medium peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
          Eye Color
        </label>
        <div className="flex flex-wrap gap-4">
          {["Black", "Brown", "Grey", "Hazel", "Green", "Blue"].map((color, idx) => (
            <button key={idx} className="flex flex-col items-center gap-1">
              <div
                className="w-6 h-6 rounded-full border-2 border-gray-200"
                style={{ backgroundColor: getColor(color) }}
              ></div>
              <span className="text-xs">{color}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// Utility function for colors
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
