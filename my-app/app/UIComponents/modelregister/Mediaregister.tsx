'use client';
import { useState, useEffect } from 'react';
import '@/app/styles/ToggleSwitch.css'; // Assuming you have a CSS file for styling

const MediaRegistration = ({ onNext, onPrevious, setMediaData }) => {
  const [mainImageMode, setMainImageMode] = useState("direct");
  const [detailedImageMode, setDetailedImageMode] = useState("direct");
  const [videoMode, setVideoMode] = useState("direct");
  const [mainImage, setMainImage] = useState(null);
  const [detailedImages, setDetailedImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const [videoURLs, setVideoURLs] = useState([""]);

  useEffect(() => {
    setMediaData({ mainImageMode, detailedImageMode, videoMode, mainImage, detailedImages, videos });
  }, [mainImageMode, detailedImageMode, videoMode, mainImage, detailedImages, videos]);

  const handleMainImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setMainImage(file);
    }
  };

  const handleDetailedImageUpload = (event) => {
    const files = Array.from(event.target.files);
    if (files.length > 0) {
      setDetailedImages((prev) => [...prev, ...files].slice(0, 10));
    }
  };

  const handleVideoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setVideos((prev) => [...prev, file].slice(0, 3));
    }
  };

  const handleAddURLField = () => {
    if (videoURLs.length < 3) {
      setVideoURLs((prev) => [...prev, ""]);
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
      setVideos((prev) => [...prev, url].slice(0, 3));
    }
  };

  const handleSave = () => {
    const formData = new FormData();

    // Add main image
    if (mainImage && mainImageMode === "direct") {
      formData.append("mainImage", mainImage);
    } else if (mainImageMode === "cloud") {
      formData.append("mainImageURL", mainImage);
    }

    // Add detailed images
    detailedImages.forEach((image, index) => {
      formData.append(`detailedImage_${index}`, image);
    });

    // Add videos
    videos.forEach((video, index) => {
      if (typeof video === "string") {
        formData.append(`videoURL_${index}`, video); // Add video URL
      } else {
        formData.append(`video_${index}`, video); // Add video file
      }
    });

    // Log formData content for debugging
    for (let pair of formData.entries()) {
      console.log(pair[0] + ": ", pair[1]);
    }

    // Replace this with an API call if needed
    // fetch('your-api-endpoint', {
    //   method: 'POST',
    //   body: formData,
    // }).then(response => console.log(response));
  };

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

  return (
    <div className="w-full max-w-4xl bg-white p-10 rounded-lg shadow-md">
      {/* Header */}
      <h1 className="text-3xl font-semibold mb-4">Media Registration</h1>
      <p className="mb-6">Please register images and videos to be used in your model profile.</p>

      {/* Main Image Registration */}
      <div className="mb-6">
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
                <p className="text-green-500">Image ready for upload</p>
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
        <h2 className="font-semibold mb-2">Detailed Image Registration (1 Required)</h2>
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

      Navigation Buttons
      <div className="flex justify-between items-center">
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-1 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
          >
            Save
          </button>
          <div className="space-x-4">
            <button
              type="button"
              onClick={onPrevious}
              className="px-5 py-2 text-sm font-medium text-white bg-gray-500 rounded-md hover:bg-gray-600"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={onNext}
              className="px-5 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
            >
              Next
            </button>
          </div>
        </div>
    </div>
  );
};

export default MediaRegistration;