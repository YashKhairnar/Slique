"use client"
import { useState, useEffect } from "react"
import MediaRegistration from "@/app/auth/signup/modelregister/Mediaregister"
import { Trash2 } from "lucide-react"


export default function DashboardPage() {
  const [mediaData, setMediaData] = useState({
    mainImage: null,
    detailedImages: [],
    videos: [],
  });

  useEffect(() => {
    const savedMedia = localStorage.getItem("mediaData");
    if (savedMedia) {
      setMediaData(JSON.parse(savedMedia));
    }
  }, []);

  const handleSave = (updatedMedia) => {
    setMediaData(updatedMedia);
    localStorage.setItem("mediaData", JSON.stringify(updatedMedia));
  };

  const handleDeleteMainImage = () => setMediaData((prev) => ({ ...prev, mainImage: null }));
  const handleDeleteDetailedImage = (index) => {
    setMediaData((prev) => ({
      ...prev,
      detailedImages: prev.detailedImages.filter((_, i) => i !== index),
    }));
  };
  const handleDeleteVideo = (index) => {
    setMediaData((prev) => ({
      ...prev,
      videos: prev.videos.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-8 w-full  mx-auto">
      <h2 className="text-2xl font-bold text-purple-800 mb-6">Dashboard - Manage Media</h2>

      {/* Media Preview Section */}
      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold text-purple-800 mb-4">Your Media</h3>

        {/* Main Image */}
        <div className="bg-gray-50 p-4 rounded-lg mb-4 flex justify-between items-center">
          <div>
            <h4 className="text-md font-medium text-gray-700">Main Image</h4>
            {mediaData.mainImage ? (
              <img src={URL.createObjectURL(mediaData.mainImage)} alt="Main" className="w-32 h-32 object-cover mt-2" />
            ) : (
              <p className="text-gray-500">No image uploaded</p>
            )}
          </div>
          <button className="text-red-500 hover:text-red-700" onClick={handleDeleteMainImage}>
            <Trash2 className="h-5 w-5" />
          </button>
        </div>

        {/* Detailed Images */}
        <div className="mb-4">
          <h4 className="text-md font-medium text-gray-700 mb-2">Detailed Images</h4>
          <div className="grid grid-cols-3 gap-2">
            {mediaData.detailedImages.length > 0 ? (
              mediaData.detailedImages.map((img, index) => (
                <div key={index} className="relative group">
                  <img src={URL.createObjectURL(img)} alt="Detailed" className="w-24 h-24 object-cover rounded" />
                  <button
                    className="absolute top-0 right-0 bg-white p-1 rounded-full opacity-0 group-hover:opacity-100"
                    onClick={() => handleDeleteDetailedImage(index)}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No images uploaded</p>
            )}
          </div>
        </div>

        {/* Videos */}
        <div>
          <h4 className="text-md font-medium text-gray-700 mb-2">Videos</h4>
          <div className="space-y-2">
            {mediaData.videos.length > 0 ? (
              mediaData.videos.map((video, index) => (
                <div key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                  <span className="text-sm text-gray-600">{typeof video === "string" ? video : video.name}</span>
                  <button className="text-red-500 hover:text-red-700" onClick={() => handleDeleteVideo(index)}>
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No videos uploaded</p>
            )}
          </div>
        </div>
      </div>

      {/* Edit Media */}
      <div className="mt-8 border-t pt-6">
        <h3 className="text-lg font-semibold text-purple-800 mb-4">Edit Your Media</h3>
        <MediaRegistration onSave={handleSave} />
      </div>
    </div>
  );
}
