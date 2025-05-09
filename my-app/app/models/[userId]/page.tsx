// app/models/[userId]/page.tsx
import ModelInfoCard from "@/app/UIComponents/modelInfoCard";
import ReqBox from "@/app/UIComponents/requestbox";
import ImageGallery from "@/app/UIComponents/ImageGallery";
import RequestForm from "@/app/UIComponents/requestForm";
import Catalogue from "@/app/UIComponents/catalogue";
import ReviewsSection from "@/app/UIComponents/reviewSection";
import Navbar from "@/app/UIComponents/navigation/Navbar";
import { PrismaClient } from "@prisma/client";
import { notFound } from 'next/navigation';
import { Model, User, MediaInfo } from "@prisma/client";
<<<<<<< HEAD
=======
import { getUserType } from "@/app/actions/getUserType";
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8

// Create Prisma client outside of component
const prisma = new PrismaClient();

interface ModelDetails extends Model {
  user: User;
  mediaInfo?: MediaInfo;
  basicInfo?: {
    firstname?: string;
  };
}


async function getModelDetails(userId: string): Promise<ModelDetails | null> {
  if (!userId) {
    return null;
  }

  try {
    const modelDetails = await prisma.model.findFirst({
      where: { userId: userId },
      include: { user: true },
    });
    // console.log(modelDetails)
    return modelDetails;

  } catch (error) {
    console.error("Error fetching model details:", error);
    return null;
  }
}

async function getS3Images(userId: string) {
  try {
      
      const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/s3fetch/${userId}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
        }
      });

      if (!response.ok) {
          throw new Error(`Failed to fetch images: ${response.status}`);
      }

      const data = await response.json();
      //console.log('S3 Images Data:', data); // Debug log
      return data;

  } catch (error) {
      console.error('Error fetching S3 images:', error);
      return {
          mainImage: null,
          detailedImages: []
      };
  }
}

<<<<<<< HEAD
=======



>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
export default async function ModelPage({
  params,
}: {
  params: { userId: string };
}) {
  const userId = (await params).userId
  // console.log(userId)
  // Fetch both model details and S3 images concurrently
  const [modelDetails, s3ImagesData] = await Promise.all([
    getModelDetails(userId),
    getS3Images(userId)
  ]);

  // console.log("Model Details:", modelDetails);
  // console.log("S3 Images Data:", s3ImagesData);

  if (!modelDetails) {
    notFound();
  }

  // Merge model details with S3 images
  const enhancedModelDetails = {
    ...modelDetails,
    mediaInfo: {
      ...modelDetails.mediaInfo,
      mainImage: s3ImagesData.mainImage, //|| modelDetails.mediaInfo?.mainImage,
      detailedImages: s3ImagesData.detailedImages //|| modelDetails.mediaInfo?.detailedImages || []
    }
  };

  // console.log(enhancedModelDetails.mediaInfo.mainImage)

  return (
    <div className="min-h-screen w-full flex flex-col space-y-5 bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Form Details */}
      <div className="container mx-auto min-h-screen">
        <div className="flex flex-row justify-center items-start space-y-6 h-full">
          <ModelInfoCard modelDetails={enhancedModelDetails} />
<<<<<<< HEAD
          <ReqBox modelDetails={enhancedModelDetails} modelId={userId}/>
=======
          <ReqBox modelDetails={enhancedModelDetails} modelId={userId}></ReqBox>
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
        </div>
        
        {/* Image Gallery */}
        <div>
        <ImageGallery
          name={enhancedModelDetails.basicInfo?.firstname || 'Model'}
          detailedImages={enhancedModelDetails.mediaInfo?.detailedImages|| []}
          mainImage={enhancedModelDetails.mediaInfo?.mainImage || null}
        />
        </div>

        {/* Catalogue, reviews and Request Form */}
<<<<<<< HEAD
         <div className="flex w-full justify-center items-start space-x-4 p-4">
         {/* Left Side (Scrollable) */}
          <div className="flex flex-col w-4/6 items-start max-h-screen">
            <div className="w-full">
              <Catalogue modelDetails={enhancedModelDetails} />
            </div>
            {/* Reviews Section */}
           <ReviewsSection />
          </div>

          {/* Right Side (Sticky Request Form) */}
          <div className="w-2/6 sticky top-4">                                                          
            <RequestForm modelId={enhancedModelDetails.userId} />
          </div>
        </div>
=======
        <div className="flex flex-col w-full justify-center items-start space-x-4 p-4">
          {/* Catelogue */}
           <Catalogue modelDetails={enhancedModelDetails} />
            {/* Reviews Section */}
           <ReviewsSection />
        </div>
          {/* Right Side (Sticky Request Form) */}
          {/*<div className="w-2/6 sticky top-4">                                                          
            <RequestForm modelId={enhancedModelDetails.userId} />
          </div>*/}
        
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
      </div> 
    </div>
  );
}