
import DropDown from "./dropdown"
import {Slider} from "@nextui-org/slider";

const usage = {
    'title':"Usage",
    'options':["Digital", "Sponsered Ads"]
}
const shootingdata = {
    'title':"Shooting Location",
    'options':["Indoor Studio","Outdoor Studio"]
}
const duration = {
    'title':"Duration",
    'options':["6 months","12 Months"]
}
const shootingtype = {
    'title':"Shooting Type",
    'options':["Photo","Making Film","Brand Film"]
}


export default function RequestForm(){
    return(
        <div className="w-2/6 h-[500px] border rounded-md p-4 m-4 flex flex-col items-center overflow-y-scroll">
            <div className="w-[300px] p-2 m-2">
                <h1 className="text-2xl font-bold">66,000 wons/hour</h1>
            </div>
            <Slider
                className="w-[300px] p-2 m-6"
                defaultValue={1}
                label="Shooting Time"
                maxValue={10}
                minValue={1}
                step={1}
                marks={[
                    {
                      value: 2,
                      label: "2",
                    },
                    {
                        value: 4,
                        label: "4",
                      },
                    {
                      value: 6,
                      label: "6",
                    },
                    {
                      value: 8,
                      label: "8",
                    },
                    {
                        value: 10,
                        label: "10",
                      }
                  ]}
            />
            <DropDown metadata={usage}/>
            <DropDown metadata={shootingdata}/>
            <DropDown metadata={duration}/>
            <DropDown metadata={shootingtype}/>
            <button className="bg-[#C8AE7E] text-black p-2 m-6 w-[300px] rounded-lg">Start Contract Draft</button>
        </div>
    )
}