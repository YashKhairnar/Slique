import { useState } from "react"
import { Slider } from "@nextui-org/slider"


export default function ShootingHoursSlider(){
    const [hours,setHours]=useState(3)

    return(
        <div className="p-2 flex flex-col items-start justify-center gap-4">
        <label className="text-sm font-bold peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
          Shooting Hours
        </label>
        <div className="flex w-full space-x-2">
        <span className="text-gray-700 text-sm font-medium">
          3
        </span>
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
            defaultValue={5}
            maxValue={12}
            minValue={3}
            step={1}
            onChange={(value)=>setHours(value)}
          />
          <span className="text-gray-700 text-sm font-medium">
          12
        </span>
        </div>
        <div className="text-sm text-gray-600">
            Selected Hours: {hours}
        </div>
      </div>
    )
}