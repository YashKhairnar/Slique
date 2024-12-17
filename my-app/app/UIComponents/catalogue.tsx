import { divider } from "@nextui-org/theme"

const tabs = ["Snapshot","Instagram","Video","Experience"]

export default function Catalogue(){
    return(
        <div className="w-4/6 p-4 m-4">
            <div className="flex justify-evenly border-b">
                {
                    tabs.map((tab)=>(
                        <div className="p-2 m-2">
                            {tab}
                        </div>
                    ))
                }
            </div>
        </div>
    )
}