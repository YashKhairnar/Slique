import ModelInfoCard from "@/app/UIComponents/modelInfoCard";
import ReqBox from "@/app/UIComponents/requestbox";
import ImageGallery from "@/app/UIComponents/ImageGallery";
import RequestForm from "@/app/UIComponents/requestForm";
import Catalogue from "@/app/UIComponents/catalogue";
import MessageCard from "@/app/UIComponents/reviewCard";
import Navbar from "@/app/UIComponents/Navbar";
import { SessionProvider } from "next-auth/react";

export default async function ModelPage({
  params,
}: {
  params: Promise<{ id: Int16Array }>;
}) {
  const id = (await params).id;

  return (
    <div className="min-h-screen w-full flex flex-col space-y-5">
      {/* Navbar */}
      <SessionProvider>
              <Navbar/>
      </SessionProvider>

      {/* Form Details */}
      <div className="flex flex-col lg:flex-row justify-center items-start space-y-6 lg:space-y-0 lg:space-x-6">
        <ModelInfoCard />
        <ReqBox />
      </div>

      {/* Image Gallery */}
      <div>
        <ImageGallery />
      </div>

      {/* Catalogue, reviews and Request Form */}
      <div className="flex w-full justify-center items-start space-y-6 p-4">
        {/* Left Side (Scrollable) */}
        <div className="flex flex-col w-4/6 items-start overflow-y-scroll h-screen">
          <div className="w-full">
            <Catalogue />
          </div>
          {/* Reviews Section */}
          <div className="flex flex-col items-start w-full">
            <div className="w-full space-y-2">
              <h1 className="text-2xl font-bold p-4 m-4">Reviews</h1>
              <div className="flex flex-col space-y-4 w-full">
                {[...Array(4)].map((_, i) => (
                  <MessageCard key={i} />
                ))}
              </div>
            </div>
          </div>
        </div>     
        {/* Right Side (Sticky Request Form) */}
        <div className="w-2/6 sticky top-4">
          <RequestForm/>
        </div>
      </div>

    </div>
  );
}
