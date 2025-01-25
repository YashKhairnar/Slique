// app/models/[id]/page.tsx
import ModelInfoCard from "@/app/UIComponents/modelInfoCard";
import ReqBox from "@/app/UIComponents/requestbox";
import ImageGallery from "@/app/UIComponents/ImageGallery";
import RequestForm from "@/app/UIComponents/requestForm";
import Catalogue from "@/app/UIComponents/catalogue";
import MessageCard from "@/app/UIComponents/reviewCard";
import Navbar from "@/app/UIComponents/navigation/Navbar";
import { PrismaClient } from "@prisma/client";
import { notFound } from 'next/navigation';
import { SessionProvider } from "next-auth/react";
import ReviewsSection from "@/app/UIComponents/reviewSection";

const prisma = new PrismaClient();

async function getModelDetails(modelId: string) {
  if (!modelId) {
    return null;
  }

  try {
    const modelDetails = await prisma.model.findUnique({
      where: {
        id: modelId
      },
      include: {
        user: true
      }
    });

    return modelDetails;
  } catch (error) {
    console.error("Error fetching model details:", error);
    return null;
  }
}

export default async function ModelPage({
  params,
}: {
  params: { id: string }; // Changed from modelId to id to match the folder name
}) {
  const modelId = await params.id; // Access the id directly from params
  console.log("Model ID:", modelId); // Debug log

  const modelDetails = await getModelDetails(modelId);

  if (!modelDetails) {
    notFound();
  }

  return (
    <div className=" min-h-screen w-full flex flex-col space-y-5 bg-zinc-200">
      {/* Navbar */}
      <SessionProvider>
        <Navbar/>
      </SessionProvider>
      
      {/* Form Details */}
      <div className="container mx-auto min-h-screen">
        <div className="flex flex-col lg:flex-row justify-center items-start space-y-6 lg:space-y-0 lg:space-x-6">
          <ModelInfoCard 
            modelDetails={modelDetails}
          />
          <ReqBox 
            modelId={modelDetails.id}
          />
        </div>

       {/* Image Gallery */}
        <div>
          <ImageGallery 
            name = {modelDetails.basicInfo?.firstname}
            images={modelDetails.mediaInfo?.detailedImages || []}
            mainImage={modelDetails.mediaInfo?.mainImage}
          />
        </div>

        {/* Catalogue, reviews and Request Form */}
        <div className="flex w-full justify-center items-start space-x-4 p-4">
          {/* Left Side (Scrollable) */}
          <div className="flex flex-col w-4/6 items-start max-h-screen">
            <div className="w-full">
              <Catalogue 
                modelDetails={modelDetails}
              />
            </div>
            {/* Reviews Section */}
            <ReviewsSection/>
          </div>

          {/* Right Side (Sticky Request Form) */}
          <div className="w-2/6 sticky top-4">
            <RequestForm
              modelId={modelDetails.id}
            />
          </div>
        </div>
      </div>
    </div>
  );
}