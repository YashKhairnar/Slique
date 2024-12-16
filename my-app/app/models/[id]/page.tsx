import FilterTab from "@/app/UIComponents/filtertab"
import ModelInfoCard from "@/app/UIComponents/modelInfoCard"
import ReqBox from "@/app/UIComponents/requestbox"
import ImageGallery from "@/app/UIComponents/ImageGallery"

export default async function ModelPage({
    params,
    }:{
    params : Promise<{id:Int16Array}>
    })
    {
    const id = ( await params).id
    return (
        <div className="h-screen w-full m-4">
            <FilterTab/>
            <div className="flex justify-center">
                <div className="flex w-4/6">
                      <ModelInfoCard/>
                      <ReqBox/>                
                </div>
            </div>

        </div>
        
    )
}