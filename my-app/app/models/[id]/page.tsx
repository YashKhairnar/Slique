import FilterTab from "@/app/UIComponents/filtertab"
import ModelInfoCard from "@/app/UIComponents/modelInfoCard"
import ReqBox from "@/app/UIComponents/requestbox"
import ImageGallery from "@/app/UIComponents/ImageGallery"
import RequestForm from "@/app/UIComponents/requestForm"
import Catalogue from "@/app/UIComponents/catalogue"
import MessageCard from "@/app/UIComponents/reviewCard"

export default async function ModelPage({
    params,
    }:{
    params : Promise<{id:Int16Array}>
    })
    {
    const id = ( await params).id
    return (
        <div className="h-screen w-full">
            <FilterTab/>

            {/* form details */}
            <div className="flex justify-center">
                <div className="flex w-5/6">
                      <ModelInfoCard/>
                      <ReqBox/>                
                </div>
            </div>

            {/* image gallery */}
            <div className="flex justify-center">
                    <ImageGallery></ImageGallery>
            </div>

            {/* catalogue and request form */}
            <div className="flex justify-center">
                <div className="flex justify-center w-5/6 space-x-5">
                    <Catalogue></Catalogue>
                    <RequestForm/>           
                </div>
            </div>

            {/* reviews section */}
            <div className="flex justify-center">
                <div className="flex flex-col w-5/6 space-x-5 border-b-3">
                    <h1 className="text-3xl font-bold p-4 m-4">Reviews</h1>  
                    <div className="flex flex-col">
                        {[...Array(4)].map((_, i) => (
                            <div key={i}><MessageCard/></div> // Outputs 0, 1, 2, 3, 4
                        ))}
                    </div>
                </div>
            </div>

        </div>
        
    )
}