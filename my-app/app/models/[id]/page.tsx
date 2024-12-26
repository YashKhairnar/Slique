import FilterTab from "@/app/UIComponents/filtertab";
import ModelInfoCard from "@/app/UIComponents/modelInfoCard";
import ReqBox from "@/app/UIComponents/requestbox";
import ImageGallery from "@/app/UIComponents/ImageGallery";
import RequestForm from "@/app/UIComponents/requestForm";
import Catalogue from "@/app/UIComponents/catalogue";
import MessageCard from "@/app/UIComponents/reviewCard";

export default async function ModelPage({
  params,
}: {
  params: Promise<{ id: Int16Array }>;
}) {
  const id = (await params).id;

  return (
    <div className="min-h-screen w-full flex flex-col">
      {/* Filter Tab */}
      <div className="sticky top-0 z-10 bg-white">
        <FilterTab />
      </div>

      {/* Form Details */}
      <div className="flex flex-col lg:flex-row justify-center items-start space-y-6 lg:space-y-0 lg:space-x-6 px-4 py-6">
        <ModelInfoCard />
        <ReqBox />
      </div>

      {/* Image Gallery */}
      <div className="px-4 py-6">
        <ImageGallery />
      </div>

      {/* Catalogue and Request Form */}
      <div className="flex flex-col lg:flex-row justify-center items-center space-y-6 lg:space-y-0 lg:space-x-6 px-4 py-6">
        <Catalogue />
        <RequestForm />
      </div>

      {/* Reviews Section */}
      <div className="flex flex-col items-start w-full px-4 py-6">
        <div className="w-full lg:w-5/6 space-y-2">
          <h1 className="text-2xl font-bold p-4 m-4">Reviews</h1>
          <div className="flex flex-col space-y-4">
            {[...Array(4)].map((_, i) => (
              <MessageCard key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
