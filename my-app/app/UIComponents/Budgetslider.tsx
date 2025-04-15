'use client';

// link : https://nextui.org/docs/components/slider

import React, { useState } from 'react';
import {Slider} from "@nextui-org/slider";

export default function BudgetSlider() {
  const [range, setRange] = useState([100, 500]); // Initial range values

  const handleSliderChange = (values:any) => {
    setRange(values); // Update the range dynamically
  };

  return (
    <div className="p-4 space-y-4">
      <label className="text-sm font-bold peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
        Budget
      </label>
      <div className="flex items-center space-x-4">
        <span className="text-gray-700 text-sm font-medium">
          $100
        </span>

        <div className="flex flex-col gap-2 w-full h-full max-w-md items-start justify-center">
          <Slider
            classNames={{
              base: "max-w-md",
              filler: "bg-gradient-to-r from-primary-500 to-secondary-400",
              thumb: [
                "transition-size",
                "bg-gradient-to-r from-secondary-400 to-primary-500",
                "data-[dragging=true]:shadow-lg data-[dragging=true]:shadow-black/20",
                "data-[dragging=true]:w-7 data-[dragging=true]:h-7 data-[dragging=true]:after:h-6 data-[dragging=true]:after:w-6",
              ],
              step: "data-[in-range=true]:bg-black/30 dark:data-[in-range=true]:bg-white/50",
            }}
            formatOptions={{style: "currency", currency: "USD"}}
            maxValue={1000}
            minValue={0}
            step={10}
            value={range}
            onChange={handleSliderChange}
          />
    </div>
        <span className="text-gray-700 text-sm font-medium">
          $100000
        </span>
      </div>
      <div className="text-sm text-gray-600">
        Selected Range: ${range[0]} - ${range[1]}
      </div>
    </div>
  );
}
