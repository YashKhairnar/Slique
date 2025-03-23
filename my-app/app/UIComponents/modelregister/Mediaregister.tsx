'use client';
import { useState, useEffect } from 'react';
import '@/app/styles/ToggleSwitch.css';

const MediaRegistration = ({ onNext, onPrevious, setMediaData }) => {
  const [mainImageMode, setMainImageMode] = useState("direct");
  const [detailedImageMode, setDetailedImageMode] = useState("direct");
  const [videoMode, setVideoMode] = useState("direct");
  const [mainImage, setMainImage] = useState(null);
  const [mainImagePreview, setMainImagePreview] = useState(null);
  const [detailedImages, setDetailedImages] = useState([]);
  const [detailedImagePreviews, setDetailedImagePreviews] = useState([]);
  const [videos, setVideos] = useState([]);
  const [videoURLs, setVideoURLs] = useState([""]);
  const [isUploading, setIsUploading] = useState(false);

<<<<<<< HEAD


  useEffect(() => {
    return () => {
      videos.forEach(video => {
        if (typeof video === 'string') {
          URL.revokeObjectURL(video);
        }
      });
    };
  }, [videos]);
  
=======
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  // Cleanup URLs when component unmounts
  useEffect(() => {
    return () => {
      if (mainImagePreview) URL.revokeObjectURL(mainImagePreview);
      detailedImagePreviews.forEach(url => URL.revokeObjectURL(url));
    };
  }, [mainImagePreview, detailedImagePreviews]);

<<<<<<< HEAD
=======


>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  const handleMainImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setMainImagePreview(imageUrl);
      setMainImage(file); // Store the File object instead of URL
    }
  };

<<<<<<< HEAD
=======


>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  const handleDetailedImageUpload = (event) => {
    const files = Array.from(event.target.files);
    if (files.length > 0) {
      const imageUrls = files.map(file => URL.createObjectURL(file));
      setDetailedImagePreviews(prev => [...prev, ...imageUrls].slice(0, 10));
      setDetailedImages(prev => [...prev, ...files].slice(0, 10)); // Store File objects
    }
  };

<<<<<<< HEAD
=======


>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  const handleVideoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const videoUrl = URL.createObjectURL(file);
      setVideos(prev => [...prev, file].slice(0, 3)); // Store File object
    }
  };

<<<<<<< HEAD
=======

>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  const handleAddURLField = () => {
    if (videoURLs.length < 3) {
      setVideoURLs(prev => [...prev, ""]);
    }
  };

  const handleURLChange = (index, value) => {
    const updatedURLs = [...videoURLs];
    updatedURLs[index] = value;
    setVideoURLs(updatedURLs);
  };

  const handleURLSubmit = (index) => {
    const url = videoURLs[index];
    if (url && !videos.includes(url)) {
      setVideos(prev => [...prev, url].slice(0, 3));
    }
  };

<<<<<<< HEAD
=======
  
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  const handleSave = async () => {
    setIsUploading(true);
    try {
      const formData = new FormData();

      // Handle main image
      if (mainImageMode === 'direct' && mainImage instanceof File) {
        formData.append('mainImage', mainImage);
      }

      // Handle detailed images
      if (detailedImageMode === 'direct') {
        detailedImages.forEach((image, index) => {
          if (image instanceof File) {
            formData.append('detailedImages', image);
          }
        });
      }

      // Handle videos
      if (videoMode === 'direct') {
        videos.forEach((video, index) => {
          if (video instanceof File) {
            formData.append('videos', video);
          }
        });
      }

      // Prepare media data with uploaded URLs and cloud URLs
      const mediaData = {
        mainImageMode,
        detailedImageMode,
        videoMode,
        mainImage: mainImageMode !== 'direct' ? urls[0] : mainImage, // First URL is main image
        detailedImages: detailedImageMode !== 'direct' 
          ? urls.slice(1, detailedImages.length + 1) 
          : detailedImages,
        videos: videoMode !== 'direct'
          ? urls.slice(detailedImages.length + 1)
          : videos,
      };

      console.log('Saved Media Data:', mediaData);
      setMediaData(mediaData);

    } catch (error) {
      console.error('Error uploading files:', error);
      // Handle error (show error message to user)
    } finally {
      setIsUploading(false);
    }
  };

  // Add loading spinner component
  const LoadingSpinner = () => (
    <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
  );

  const ToggleSwitch = ({ mode, setMode }) => (
    <div className="toggle-switch">
      <button
        className={`toggle-option ${mode === "direct" ? "active" : ""}`}
        onClick={() => setMode("direct")}
      >
        Direct Upload
      </button>
      <button
        className={`toggle-option ${mode === "cloud" ? "active" : ""}`}
        onClick={() => setMode("cloud")}
      >
        Cloud
      </button>
    </div>
  );

  const MainImagePreview = () => (
    mainImagePreview && (
      <div className="mt-2">
        <img 
          src={mainImagePreview} 
          alt="Main preview" 
          className="h-32 object-cover"
        />
      </div>
    )
  );

  const DetailedImagesPreview = () => (
    <div className="mt-2 flex flex-wrap gap-2">
      {detailedImagePreviews.map((url, index) => (
        <img 
          key={index}
          src={url}
          alt={`Detailed ${index + 1}`}
          className="h-24 w-24 object-cover"
        />
      ))}
    </div>
  );

  return (
    <div className="w-full max-w-4xl bg-white p-10 rounded-lg shadow-md">
      {/* Header */}
      <h1 className="text-3xl font-semibold mb-4">Media Registration</h1>
      <p className="mb-6">Please register images and videos to be used in your model profile.</p>

      {/* Main Image Registration */}
      <div className="mb-6">
<<<<<<< HEAD
=======
        
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
        <h2 className="font-semibold mb-2">Main Image Registration (Required)</h2>
        <span className="text-sm text-gray-600">{mainImage ? "1/1" : "0/1"}</span>
        <ToggleSwitch mode={mainImageMode} setMode={setMainImageMode} />
        {mainImageMode === "direct" ? (
          <div>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              id="mainImageUpload"
              onChange={handleMainImageUpload}
            />
            <label
              htmlFor="mainImageUpload"
              className="border-2 border-dashed border-gray-400 h-32 w-full mt-2 flex items-center justify-center cursor-pointer"
            >
              {mainImage ? (
                <MainImagePreview />
              ) : (
                <p className="text-gray-400">600px or larger (3:4)</p>
              )}
            </label>
          </div>
        ) : (
          <div className="mt-2">
            <input
              type="text"
              placeholder="Enter image URL"
              className="border p-2 w-full rounded"
              onChange={(e) => setMainImage(e.target.value)}
            />
          </div>
        )}
      </div>

      {/* Detailed Image Registration */}
      <div className="mb-6">
        <h2 className="font-semibold mb-2">Detailed Image Registration (Required)</h2>
        <span className="text-sm text-gray-600">{detailedImages.length}/10</span>
        <ToggleSwitch mode={detailedImageMode} setMode={setDetailedImageMode} />
        {detailedImageMode === "direct" ? (
          <div>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              id="detailedImageUpload"
              multiple
              onChange={handleDetailedImageUpload}
            />
            <label
              htmlFor="detailedImageUpload"
              className="border-2 border-dashed border-gray-400 h-32 w-full mt-2 flex items-center justify-center cursor-pointer"
            >
              <p className="text-gray-400">600px or larger (3:4)</p>
            </label>
            <DetailedImagesPreview />
          </div>
        ) : (
          <div className="mt-2">
            <input
              type="text"
              placeholder="Enter image URL"
              className="border p-2 w-full rounded"
            />
          </div>
        )}
      </div>

      {/* Video Registration */}
      <div className="mb-6">
        <h2 className="font-semibold mb-2">Video Registration</h2>
        <span className="text-sm text-gray-600">{videos.length}/3</span>
        <ToggleSwitch mode={videoMode} setMode={setVideoMode} />
        {videoMode === "direct" ? (
          <div>
            <input
              type="file"
              accept="video/*"
              className="hidden"
              id="videoUpload"
              onChange={handleVideoUpload}
            />
            <label
              htmlFor="videoUpload"
              className="border-2 border-dashed border-gray-400 h-32 w-full mt-2 flex items-center justify-center cursor-pointer"
            >
              <p className="text-gray-400">Drag and drop a video file or click to upload</p>
            </label>
          </div>
        ) : (
          <div className="mt-2">
            {videoURLs.map((url, index) => (
              <div key={index} className="flex items-center mt-2">
                <input
                  type="text"
                  placeholder="Enter video URL"
                  value={url}
                  className="border p-2 w-full rounded mr-2"
                  onChange={(e) => handleURLChange(index, e.target.value)}
                />
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded"
                  onClick={() => handleURLSubmit(index)}
                >
                  Add
                </button>
              </div>
            ))}
            {videoURLs.length < 3 && (
              <button
                className="mt-2 px-4 py-2 bg-green-600 text-white rounded"
                onClick={handleAddURLField}
              >
                Add More URLs
              </button>
            )}
          </div>
        )}
      </div>

       {/* Update Navigation Buttons */}
       <div className="flex justify-between items-center">
        <button
          type="button"
          onClick={handleSave}
          disabled={isUploading}
          className={`px-5 py-1 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 ${
            isUploading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isUploading ? <LoadingSpinner /> : 'Save'}
        </button>
        <div className="space-x-4">
          <button
            type="button"
            onClick={onPrevious}
            disabled={isUploading}
            className={`px-5 py-2 text-sm font-medium text-white bg-gray-500 rounded-md hover:bg-gray-600 ${
              isUploading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            Previous
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={isUploading}
            className={`px-5 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600 ${
              isUploading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isUploading ? <LoadingSpinner /> : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

<<<<<<< HEAD
export default MediaRegistration;
=======
export default MediaRegistration;
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
