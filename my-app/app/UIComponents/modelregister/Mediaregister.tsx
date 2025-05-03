'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import '@/app/styles/ToggleSwitch.css';

const MediaRegistration = ({ onNext, onPrevious, setMediaInfo }) => {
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
  const [uploadedUrls, setUploadedUrls] = useState({
    mainImage: '',
    detailedImages: [],
    videos: []
  });

  const [mainImageFile, setMainImageFile] = useState(null);
  const [detailedImageFiles, setDetailedImageFiles] = useState([]);
  const [videoFiles, setVideoFiles] = useState([]);

  const blobUrlsRef = useRef(new Map());

  const createBlobUrl = useCallback((file) => {
    if (file instanceof File) {
      const url = URL.createObjectURL(file);
      blobUrlsRef.current.set(file.name, url);
      console.log(`Created blob URL for ${file.name}:`, url);
      return url;
    }
    return null;
  }, []);

  const revokeBlobUrl = useCallback((url) => {
    if (typeof url === 'string' && url.startsWith('blob:')) {
      for (const [key, value] of blobUrlsRef.current.entries()) {
        if (value === url) {
          console.log(`Revoking blob URL for ${key}:`, url);
          blobUrlsRef.current.delete(key);
          break;
        }
      }
      try {
        URL.revokeObjectURL(url);
      } catch (e) {
        console.error("Error revoking URL:", e);
      }
    }
  }, []);

  const handleMainImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log("Uploading main image:", file.name);
      setMainImage(file);
      setMainImageFile(file);
      const imageUrl = createBlobUrl(file);
      setMainImagePreview(imageUrl);
    }
  };

  useEffect(() => {
    return () => {
      for (const url of blobUrlsRef.current.values()) {
        try {
          URL.revokeObjectURL(url);
        } catch (e) {
          console.error("Error revoking URL on unmount:", e);
        }
      }
      blobUrlsRef.current.clear();
    };
  }, []);

  useEffect(() => {
    if (mainImageFile instanceof File) {
      const existingUrl = blobUrlsRef.current.get(mainImageFile.name);
      if (!existingUrl) {
        const newUrl = createBlobUrl(mainImageFile);
        setMainImagePreview(newUrl);
      }
    }
  }, [mainImageFile, createBlobUrl]);

  const handleDetailedImageUpload = (event) => {
    const files = Array.from(event.target.files);
    if (files.length > 0) {
      const newFiles = [...detailedImageFiles, ...files].slice(0, 10);
      setDetailedImageFiles(newFiles);
      detailedImagePreviews.forEach(url => {
        revokeBlobUrl(url);
      });
      const imageUrls = newFiles.map(file => createBlobUrl(file));
      setDetailedImagePreviews(imageUrls);
      setDetailedImages(newFiles);
    }
  };

  const handleVideoUpload = (event) => {
    const files = Array.from(event.target.files);
    if (files.length > 0) {
      const newVideos = [...videos];
      files.forEach(file => {
        if (newVideos.length < 3) {
          newVideos.push(file);
        }
      });
      setVideos(newVideos.slice(0, 3));
      setVideoFiles(newVideos.slice(0, 3));
    }
  };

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

  const [uploadStatus, setUploadStatus] = useState({
    mainImage: { uploaded: false, url: '', error: null },
    detailedImages: { uploaded: false, count: 0, error: null },
    videos: { uploaded: false, count: 0, error: null }
  });

  const handleSave = async () => {
    setIsUploading(true);
    setUploadStatus({
      mainImage: { uploaded: false, url: '', error: null },
      detailedImages: { uploaded: false, count: 0, error: null },
      videos: { uploaded: false, count: 0, error: null }
    });

    try {
      const formData = new FormData();

      if (mainImageMode === 'direct' && mainImage instanceof File) {
        formData.append('mainImage', mainImage);
        console.log("Adding main image to form data:", mainImage.name);
      }

      if (detailedImageMode === 'direct') {
        detailedImages.forEach((image, index) => {
          if (image instanceof File) {
            formData.append(`detailedImages`, image);
            console.log(`Adding detailed image ${index} to form data:`, image.name);
          }
        });
      }

      if (videoMode === 'direct') {
        videos.forEach((video, index) => {
          if (video instanceof File) {
            formData.append(`videos`, video);
            console.log(`Adding video ${index} to form data:`, video.name);
          }
        });
      }

      let uploadedUrls = {
        mainImage: '',
        detailedImages: [],
        videos: []
      };

      if ([...formData.entries()].length > 0) {
        console.log("Starting upload to S3...");
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 10000000); // 60 second timeout
          
          const response = await fetch('/api/s3upload', {
            method: 'POST',
            body: formData,
            signal: controller.signal
          });
          
          clearTimeout(timeoutId);

          const responseData = await response.json();

          if (!response.ok) {
            console.error("S3 upload error response:", responseData);
            throw new Error(responseData.error || responseData.message || 'Failed to upload files');
          }

          uploadedUrls = responseData.urls || { mainImage: '', detailedImages: [], videos: [] };
          setUploadedUrls(uploadedUrls);

          console.log("S3 upload response:", responseData);

          setUploadStatus({
            mainImage: { 
              uploaded: !!uploadedUrls.mainImage, 
              url: uploadedUrls.mainImage || '',
              error: null 
            },
            detailedImages: { 
              uploaded: uploadedUrls.detailedImages.length > 0, 
              count: uploadedUrls.detailedImages.length,
              error: null 
            },
            videos: { 
              uploaded: uploadedUrls.videos.length > 0, 
              count: uploadedUrls.videos.length,
              error: null 
            }
          });

          console.log("Upload to S3 complete:", responseData);
        } catch (uploadError) {
          console.error("Error during S3 upload:", uploadError);
          
          setUploadStatus({
            mainImage: { 
              uploaded: false, 
              url: '',
              error: mainImage ? 'Failed to upload main image' : null 
            },
            detailedImages: { 
              uploaded: false, 
              count: 0,
              error: detailedImages.length > 0 ? 'Failed to upload some detailed images' : null 
            },
            videos: { 
              uploaded: false, 
              count: 0,
              error: videos.length > 0 ? 'Failed to upload some videos' : null 
            }
          });
          
          throw uploadError;
        }
      } else {
        console.log("No files to upload to S3");
      }

      const mediaData = {
        mainImageMode,
        detailedImageMode,
        videoMode,
        mainImage: mainImageMode === 'direct' 
          ? uploadedUrls.mainImage || null
          : mainImage,
        detailedImages: detailedImageMode === 'direct' 
          ? uploadedUrls.detailedImages || []
          : detailedImages,
        videos: videoMode === 'direct'
          ? uploadedUrls.videos || []
          : videos,
      };

      console.log('Saved Media Data:', mediaData);
      setMediaInfo(mediaData);

    } catch (error) {
      console.error('Error uploading files:', error);

      setUploadStatus(prev => ({
        mainImage: prev.mainImage.error ? prev.mainImage : { 
          ...prev.mainImage,
          error: 'Failed to upload main image' 
        },
        detailedImages: prev.detailedImages.error ? prev.detailedImages : { 
          ...prev.detailedImages,
          error: 'Failed to upload detailed images' 
        },
        videos: prev.videos.error ? prev.videos : { 
          ...prev.videos,
          error: 'Failed to upload videos' 
        }
      }));

    } finally {
      setIsUploading(false);
    }
  };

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

  const MainImagePreview = ({ url }) => {
    const imgRef = useRef(null);
    const [loaded, setLoaded] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
      setLoaded(false);
      setError(false);
    }, [url]);

    if (!url) return null;

    return (
      <img 
        ref={imgRef}
        src={url} 
        alt="Main preview" 
        className="h-32 object-cover"
        onLoad={() => {
          console.log("Image loaded successfully:", url);
          setLoaded(true);
        }}
        onError={(e) => {
          console.error("Image failed to load:", url, e);
          setError(true);
          e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect width='100' height='100' fill='%23cccccc'/%3E%3C/svg%3E";
        }}
      />
    );
  };

  const DetailedImagesPreview = () => (
    <div className="mt-2 flex flex-wrap gap-2">
      {detailedImagePreviews.map((url, index) => (
        <img 
          key={index}
          src={url || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect width='100' height='100' fill='%23cccccc'/%3E%3C/svg%3E"}
          alt={`Detailed ${index + 1}`}
          className="h-24 w-24 object-cover"
          onError={(e) => {
            console.error(`Image ${index} failed to load`);
            e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect width='100' height='100' fill='%23cccccc'/%3E%3C/svg%3E";
          }}
        />
      ))}
    </div>
  );

  const VideosPreview = () => (
    <div className="mt-2">
      {videos.map((video, index) => (
        <div key={index} className="mt-2 text-sm text-gray-600">
          {video instanceof File ? 
            `Video added: ${video.name}` : 
            `Video URL: ${video}`}
        </div>
      ))}
    </div>
  );

  const UploadStatusIndicator = ({ status, type }) => {
    if (isUploading) return null;

    if (status.error) {
      return <div className="text-xs text-red-500 mt-1">❌ {status.error}</div>;
    }

    if (status.uploaded) {
      if (type === 'mainImage') {
        return <div className="text-xs text-green-500 mt-1">✅ Uploaded to S3</div>;
      }
      return <div className="text-xs text-green-500 mt-1">✅ {status.count} file(s) uploaded to S3</div>;
    }

    return null;
  };

  return (
    <div className="w-full max-w-4xl bg-white p-10 rounded-lg shadow-md">
      <h1 className="text-3xl font-semibold mb-4">Media Registration</h1>
      <p className="mb-6">Please register images and videos to be used in your model profile.</p>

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
                <MainImagePreview url={mainImagePreview} />
              ) : (
                <p className="text-gray-400">600px or larger (3:4)</p>
              )}
            </label>
            <div className="text-xs text-gray-500 mt-1">
              {mainImage && `Selected: ${mainImage instanceof File ? mainImage.name : 'URL mode'}`}
              {mainImagePreview && ` (Preview URL: ${mainImagePreview.substring(0, 20)}...)`}
            </div>
            <UploadStatusIndicator status={uploadStatus.mainImage} type="mainImage" />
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
            <UploadStatusIndicator status={uploadStatus.detailedImages} type="detailedImages" />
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
            <VideosPreview />
            <UploadStatusIndicator status={uploadStatus.videos} type="videos" />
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

      <div className="flex justify-between items-center">
        <div>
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
          {isUploading && <span className="ml-2 text-xs text-blue-500">Uploading files to S3...</span>}
        </div>
        <div className="space-x-4">
          <button
            type="button"
            onClick={() => {
              handleSave();
              onPrevious();
            }}
            disabled={isUploading}
            className={`px-5 py-2 text-sm font-medium text-white bg-gray-500 rounded-md hover:bg-gray-600 ${
              isUploading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => {
              handleSave();
              onNext();
            }}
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

export default MediaRegistration;