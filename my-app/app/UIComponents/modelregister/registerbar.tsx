'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import BasicInfo from "@/app/UIComponents/modelregister/BasicInfo";
import AgencyVisa from "@/app/UIComponents/modelregister/AgencyVisa";
import ModelInfo from "@/app/UIComponents/modelregister/ModelInfo";
import PricingPage from "@/app/UIComponents/modelregister/Pricing";
import Mediaregister from "@/app/UIComponents/modelregister/Mediaregister";
import WorkHistory from "@/app/UIComponents/modelregister/WorkHistory";
import EducationForm from '@/app/UIComponents/modelregister/Education';
import SkillsForm from '@/app/UIComponents/modelregister/Skills';

export default function Sidebar() {
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Form data states
  const [basicInfo, setBasicInfo] = useState({});
  const [agencyInfo, setAgencyInfo] = useState({});
  const [modelInfo, setModelInfo] = useState({});
  const [pricingPageInfo, setPricingPageInfo] = useState({});
  const [mediaInfo, setMediaInfo] = useState({});
  const [workInfo, setWorkInfo] = useState({});
  const [eduInfo, setEduInfo] = useState({});
  const [skillsInfo, setSkillsInfo] = useState({});

<<<<<<< HEAD
  const router = useRouter();
=======
  const router = useRouter()
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8

  // Handle form submission
  const handleSubmit = async () => {
    try {
<<<<<<< HEAD
      const formData = new FormData();
      
      console.log("Submitting form...");
      console.log("Media Info:", mediaInfo);

      // Add main image
      if (mediaInfo.mainImage instanceof File) {
        formData.append('mainImage', mediaInfo.mainImage);
      } else {
        console.warn("Main image is missing or not a file.");
      }

      // Add detailed images
      if (Array.isArray(mediaInfo.detailedImages) && mediaInfo.detailedImages.length > 0) {
        mediaInfo.detailedImages.forEach((image: File) => {
          if (image instanceof File) {
            formData.append('detailedImages', image);
          } else {
            console.error("Invalid detailed image:", image);
          }
        });
      }

      // Add videos
      console.log("Videos:", mediaInfo.videos);
      if (Array.isArray(mediaInfo.videos) && mediaInfo.videos.length > 0) {
        mediaInfo.videos.forEach((video: File) => {
          if (video instanceof File) {
            formData.append('videos', video);
          } else {
            console.error("Invalid video file:", video);
          }
        });
      } else {
        console.warn("No videos found.");
      }

      // Debugging: Log FormData contents
      console.log("FormData contents:");
      for (const pair of formData.entries()) {
        console.log(pair[0], pair[1]);
      }

      // Upload files to S3
      const uploadResponse = await fetch('/api/s3upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        throw new Error('Failed to upload files');
      }

      const uploadResult = await uploadResponse.json();

      // Prepare final data with S3 URLs
      const finalData = {
        basicInfo: basicInfo || {},
        agencyInfo: agencyInfo || {},
        modelInfo: modelInfo || {},
        pricingInfo: pricingPageInfo || {},
        mediaInfo: {
          ...mediaInfo,
          mainImage: uploadResult.urls.mainImage,
          detailedImages: uploadResult.urls.detailedImages,
          videos: uploadResult.urls.videos
        },
        workInfo: workInfo || {},
        eduInfo: eduInfo || {},
        skillInfo: skillsInfo || {},
      };

      console.log("Final data before submission:", finalData);

      // Submit form data
      const submitResponse = await fetch('/api/submitModel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(finalData),
      });

      if (!submitResponse.ok) {
        throw new Error('Failed to submit form');
      }

      const result = await submitResponse.json();
      console.log('New model created:', result);
      router.push('/');

    } catch (error) {
      console.error('Error:', error);
    }
  };

=======
        // Create FormData for file upload
        const formData = new FormData();
        
        // Add main image if it exists
        if (mediaInfo.mainImage instanceof File) {
            formData.append('mainImage', mediaInfo.mainImage);
        }

        // Add detailed images if they exist
        if (mediaInfo.detailedImages && mediaInfo.detailedImages.length > 0) {
            mediaInfo.detailedImages.forEach((image: File) => {
                if (image instanceof File) {
                    formData.append('detailedImages', image);
                }
            });
        }

        // Add videos if they exist
        if (mediaInfo.videos && mediaInfo.videos.length > 0) {
            mediaInfo.videos.forEach((video: File) => {
                if (video instanceof File) {
                    formData.append('videos', video);
                }
            });
        }

        // First upload files to S3
        
        const uploadResponse = await fetch('/api/s3upload', {
            method: 'POST',
            body: formData,
        });

        if (!uploadResponse.ok) {
            throw new Error('Failed to upload files');
        }

        const uploadResult = await uploadResponse.json();

        // Prepare final data with S3 URLs
        const finalData = {
            basicInfo: basicInfo || {},
            agencyInfo: agencyInfo || {},
            modelInfo: modelInfo || {},
            pricingInfo: pricingPageInfo || {},
            mediaInfo: {
                ...mediaInfo,
                mainImage: uploadResult.urls.mainImage,
                detailedImages: uploadResult.urls.detailedImages,
                videos: uploadResult.urls.videos
            },
            workInfo: workInfo || {},
            eduInfo: eduInfo || {},
            skillInfo: skillsInfo || {},
        };
        // console.log(finalData)
        // Submit the complete form data
        const submitResponse = await fetch('/api/submitModel', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(finalData),
        });

        if (!submitResponse.ok) {
            throw new Error('Failed to submit form');
        }

        const result = await submitResponse.json();
        console.log('New model created:', result);
        router.push('/');

    } catch (error) {
        console.error('Error:', error);
        // Handle error (show error message to user)
      }
  };


>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  // Handle the next button click
  const handleNext = () => {
    if (activeIndex < menuItems.length - 1) {
      setActiveIndex((prevIndex) => prevIndex + 1);
    }
  };

  // Handle the previous button click
  const handlePrevious = () => {
    if (activeIndex > 0) {
      setActiveIndex((prevIndex) => prevIndex - 1);
    }
  };

  const menuItems = [
    { label: 'Basic Information & Contact Information', component: <BasicInfo onNext={handleNext} onPrevious={handlePrevious} setBasicInfo={setBasicInfo} /> },
    { label: 'Agency & Visa Information', component: <AgencyVisa onNext={handleNext} onPrevious={handlePrevious} setAgencyInfo={setAgencyInfo} /> },
    { label: 'Model Information', component: <ModelInfo onNext={handleNext} onPrevious={handlePrevious} setModelInfo={setModelInfo} /> },
<<<<<<< HEAD
    { label: 'Pricing and Basic Questions', component: <PricingPage onNext={handleNext} onPrevious={handlePrevious} setPricingInfoPage={setPricingPageInfo} /> },
=======
    { label: 'Pricing and Basic Questions', component: <PricingPage onNext={handleNext} onPrevious={handlePrevious} setPricingPageInfo={setPricingPageInfo} /> },
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
    { label: 'Media Registration', component: <Mediaregister onNext={handleNext} onPrevious={handlePrevious} setMediaData={setMediaInfo} /> },
    { label: 'Work History', component: <WorkHistory onNext={handleNext} onPrevious={handlePrevious} setExperienceData={setWorkInfo} /> },
    { label: 'Education', component: <EducationForm onNext={handleNext} onPrevious={handlePrevious} setEducationData={setEduInfo} /> },
    { label: 'Skills', component: <SkillsForm onNext={handleNext} onPrevious={handlePrevious} setSkillsData={setSkillsInfo} handleSubmit={handleSubmit} /> },
  ];
<<<<<<< HEAD

=======
  
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  return (
    <div className="flex w-full min-h-screen">
      {/* Sidebar */}
      <div className="w-[360px] bg-white border-r flex-shrink-0 h-screen">
        <ul className="space-y-1 py-4 px-3">
          {menuItems.map((item, index) => (
            <li key={index}>
              <button
                onClick={() => setActiveIndex(index)}
                className={`w-full text-left px-4 py-3 text-sm font-medium rounded-md transition-colors duration-150 ${
                  activeIndex === index
                    ? 'bg-blue-100 text-blue-600'
                    : 'hover:bg-gray-100'
                }`}
              >
                <span
                  className={`inline-block w-6 h-6 rounded-full text-center leading-6 ${
                    activeIndex === index ? 'bg-blue-600 text-white' : 'bg-gray-300'
                  }`}
                >
                  {index + 1}
                </span>
                <span className="ml-3">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-grow flex flex-col items-center justify-between bg-gray-50 overflow-y-auto">
        <div className="w-5/6 max-w-4xl px-6 py-4">
          {/* Displaying active component */}
          {menuItems[activeIndex].component}
        </div>
<<<<<<< HEAD
      </div>
    </div>
  );
}
=======

        
      </div>
    </div>
  );
}
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
