'use client'
import DropDown from "./dropdown"
import {Slider} from "@nextui-org/slider";
import { useState } from "react";

const usage = {
    'title':"Usage",
    'options':["Digital", "Sponsered Ads"]
}

const shootingType = ['Photo', 'Video', 'Film', 'Other']
const countryOfUse = ['Domestic', 'International']
const shootingLocation = ['Seoul','Gyeonggi/Metropolitan','Province','Other']


export default function RequestForm(){
  const [hours,setHours] = useState(4);
  const [period, setPeriod] =useState(3);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(null);

  const onChange = (dates) => {
      const [start, end] = dates;
      setStartDate(start);
      setEndDate(end);
    };

    return(
        <div id="form" className="w-3/6 h-[500px] border rounded-md p-4 m-4 flex flex-col items-center overflow-y-scroll">
          {/* slider for usage */}
          <div className="w-[300px]">
                <div className="p-2 flex flex-col items-start justify-center gap-4">
                    <label className="text-sm font-bold peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
                      Shooting Hours
                    </label>
                    <div className="flex w-full space-x-2">
                    <span className="text-gray-700 text-sm font-medium">4</span>
                    <Slider
                        classNames={{
                          base: "max-w-md",
                          filler: "bg-black",
                          thumb: [
                            "bg-black",
                          ],
                          step: "data-[in-range=true]:bg-black/30 dark:data-[in-range=true]:bg-white/50",
                        }}
                        defaultValue={5}
                        maxValue={12}
                        minValue={4}
                        step={1}
                        onChange={(value)=>setHours(value)}
                      />
                      <span className="text-gray-700 text-sm font-medium">12 </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        Daily {hours} hours
                      </div>
            </div>
          </div>

          {/* shooting type */}
          <div className="flex flex-col space-y-2 w-[300px]">
                <label className="text-sm font-bold peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
                      Shooting Type
                </label>
                <div>
                {shootingType.map((type, index) => (
                    <button
                        key={index}
                        className="p-2 m-1 bg-white border text-black rounded-lg hover:bg-black hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-300"
                    >
                        {type}
                    </button>
                ))}
                </div>
            </div>

          <DropDown metadata={usage}/>

          {/* usage period */}
          <div className="w-[300px]">
                <div className="p-2 flex flex-col items-start justify-center gap-4">
                    <label className="text-sm font-bold peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
                      Usage period
                    </label>
                    <div className="flex w-full space-x-2">
                    <span className="text-gray-700 text-sm font-medium">3</span>
                    <Slider
                        classNames={{
                          base: "max-w-md",
                          filler: "bg-black",
                        
                         thumb: [
                            "transition-size",
                            "bg-black",
                          ],
                          step: "data-[in-range=true]:bg-black/30 dark:data-[in-range=true]:bg-white/50",
                        }}
                        defaultValue={3}
                        maxValue={12}
                        minValue={3}
                        step={3}
                        onChange={(period)=>setPeriod(period)}
                      />
                      <span className="text-gray-700 text-sm font-medium">12</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {period} months
                      </div>
            </div>
          </div>

          {/* country of use */}
          <div className="flex flex-col space-y-2 w-[300px]">
                <label className="text-sm font-bold peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
                      Country of use
                </label>
                <div>
                {countryOfUse.map((type, index) => (
                    <button
                        key={index}
                        className="p-2 m-1 bg-white border text-black rounded-lg hover:bg-black hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-300"
                    >
                        {type}
                    </button>
                ))}
                </div>
            </div>

            {/* shooting location */}
            <div className="flex flex-col space-y-2 w-[300px]">
                <label className="text-sm font-bold peer-disabled:opacity-70 peer-disabled:cursor-not-allowed">
                      Shooting Type
                </label>
                <div>
                {shootingLocation.map((type, index) => (
                    <button
                        key={index}
                        className="p-2 m-1 bg-white border text-black rounded-lg hover:bg-black hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-300"
                    >
                        {type}
                    </button>
                ))}
                </div>
            </div>

          {/* expected shooting date */}
         

          {/* deadline for recruitment */}
          <button className="bg-[#82E0D4] text-black p-2 m-6 w-[300px] rounded-lg">Inquire Now</button>
        </div>
    )
}