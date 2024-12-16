import FilterTab from "@/app/UIComponents/filtertab"
import ModelInfoCard from "@/app/UIComponents/modelInfoCard"
import ReqBox from "@/app/UIComponents/requestbox"

export default async function ModelPage({
    params,
    }:{
    params : Promise<{id:Int16Array}>
    })
    {
    const id = ( await params).id
    return (
        <div className="h-screen">
            <FilterTab/>
            <ModelInfoCard/>
            <ReqBox/>
        </div>
        
    )
}