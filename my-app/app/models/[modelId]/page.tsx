'use client'
import ModelInfoCard from "@/app/UIComponents/modelInfoCard";
import ReqBox from "@/app/UIComponents/requestbox";
import ImageGallery from "@/app/UIComponents/ImageGallery";
import Catalogue from "@/app/UIComponents/catalogue";
import ReviewsSection from "@/app/UIComponents/reviewSection";
import { useParams } from 'next/navigation';
import { useEffect, useState } from "react";

// Define types for your data
interface BasicInfo {
  firstname?: string;
  lastname?: string;
}

interface MediaInfo {
  mainImage?: string;
  detailedImages?: string[];
}

interface ModelDetails {
  basicInfo?: BasicInfo;
  mediaInfo?: MediaInfo;
  // Add other fields as needed
}

export default function ModelPage() {
  const { modelId } = useParams<{ modelId: string }>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modelDetails, setModelDetails] = useState<ModelDetails>({});
  const [s3ImagesData, setS3ImagesData] = useState<{ mainImage?: string, detailedImages?: string[] }>({});

  useEffect(() => {
    const getModelDetails = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/getModelDetails/${modelId}`);
        
        if (!res.ok)
          throw new Error(`HTTP error! Status: ${res.status}`);
          
        const data = await res.json();
        console.log("Model Details API Response:", data.ModelDetails);
        setModelDetails(data.ModelDetails || {});
      } catch (error) {
        console.error("Error fetching model details:", error);
        setError("Failed to load model details. Please try again later.");
      } finally {
        setLoading(false);
      }
    }
    
    if (modelId) {
      getModelDetails();
    }
  }, [modelId]);

  useEffect(() => {
    const getS3ImagesData = async () => {
      try {
        const response = await fetch(`/api/s3fetch/${modelId}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          }
        });
        
        if (!response.ok) 
          throw new Error(`Failed to fetch images: ${response.status}`);
          
        const data = await response.json();
        console.log("S3 Images API Response:", data);
        setS3ImagesData(data || {});
      } catch (error) {
        console.error("Error fetching S3 images:", error);
      }
    }
    
    if (modelId) {
      getS3ImagesData();
    }
  }, [modelId]);

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4">Loading model information...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-center p-6 bg-red-50 rounded-lg">
          <h2 className="text-xl text-red-600 mb-2">Error</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  // Merge model details with S3 images, handling possible undefined values
  const enhancedModelDetails = {
    ...modelDetails,
    mediaInfo: {
      ...(modelDetails.mediaInfo || {}),
      mainImage: s3ImagesData.mainImage || modelDetails.mediaInfo?.mainImage,
      detailedImages: s3ImagesData.detailedImages || modelDetails.mediaInfo?.detailedImages || []
    }
  };
  
  // console.log("Enhanced Model Details:", enhancedModelDetails);

  return (
    <div className="min-h-screen w-full flex flex-col space-y-5 bg-white">
      {/* Form Details */}
      <div className="container mx-auto py-8 px-4">

        <div className="grid grid-cols-3 lg:grid-cols-3 gap-6 mb-10 w-full">
          <div className="col-span-2">
            <ModelInfoCard modelDetails={enhancedModelDetails} />
          </div>
          <div className="col-span-1">
            <ReqBox modelDetails={enhancedModelDetails} modelId={modelId} />
          </div>
        </div>
        
        {/* Image Gallery */}
        <div className="my-10">
          <ImageGallery
            firstname={enhancedModelDetails.basicInfo?.firstname || 'Model'}
            lastname={enhancedModelDetails.basicInfo?.lastname || ''}
            detailedImages={enhancedModelDetails.mediaInfo?.detailedImages || []}
            mainImage={enhancedModelDetails.mediaInfo?.mainImage || null}
          />
        </div>
        
        {/* Catalogue */}
        <div className="mt-10">
          <Catalogue modelDetails={enhancedModelDetails} />
        </div>
        
        {/* Reviews Section - Uncomment when ready */}
        <div className="mt-10">
          reviews section
          {/* <ReviewsSection reviews={enhancedModelDetails.recievedReviews} /> */}
        </div>
      </div>
    </div>
  );
}