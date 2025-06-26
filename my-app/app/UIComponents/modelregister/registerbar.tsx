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

  const router = useRouter()

  // Handle form submission
  const handleSubmit = async () => {
    try {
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
    { label: 'Pricing and Basic Questions', component: <PricingPage onNext={handleNext} onPrevious={handlePrevious} setPricingPageInfo={setPricingPageInfo} /> },
    { label: 'Media Registration', component: <Mediaregister onNext={handleNext} onPrevious={handlePrevious} setMediaData={setMediaInfo} /> },
    { label: 'Work History', component: <WorkHistory onNext={handleNext} onPrevious={handlePrevious} setExperienceData={setWorkInfo} /> },
    { label: 'Education', component: <EducationForm onNext={handleNext} onPrevious={handlePrevious} setEducationData={setEduInfo} /> },
    { label: 'Skills', component: <SkillsForm onNext={handleNext} onPrevious={handlePrevious} setSkillsData={setSkillsInfo} handleSubmit={handleSubmit} /> },
  ];
    return (
    <div className="flex flex-col md:flex-row w-full min-h-screen">
      {/* Sidebar - hidden on mobile, visible on md (tablet) and up as a left drawer/dropdown */}
      <div className="hidden md:block md:w-[240px] lg:w-[360px] bg-white border-r flex-shrink-0 h-screen overflow-y-auto">
        <ul className="space-y-1 py-4 px-3">
          {menuItems.map((item, index) => (
            <li key={index}>
              <button
                onClick={() => setActiveIndex(index)}
                className={`w-full text-left px-2 lg:px-4 py-2 lg:py-3 text-xs lg:text-sm font-medium rounded-md transition-colors duration-150 ${
                  activeIndex === index
                    ? 'bg-blue-100 text-blue-600'
                    : 'hover:bg-gray-100'
                }`}
              >
                <span
                  className={`inline-block w-5 h-5 lg:w-6 lg:h-6 rounded-full text-center text-xs lg:text-sm leading-5 lg:leading-6 ${
                    activeIndex === index ? 'bg-blue-600 text-white' : 'bg-gray-300'
                  }`}
                >
                  {index + 1}
                </span>
                <span className="ml-2 lg:ml-3 text-sm lg:text-base">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile navigation dropdown - visible only on small screens */}
      <div className="md:hidden bg-white w-full border-b px-4 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Model Registration</h2>
          <div className="relative">
            <select 
              value={activeIndex} 
              onChange={(e) => setActiveIndex(Number(e.target.value))}
              className="appearance-none w-full bg-white border border-gray-300 rounded-md px-4 py-2 pr-8 text-sm"
            >
              {menuItems.map((item, index) => (
                <option key={index} value={index}>
                  {index + 1}. {item.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow flex flex-col items-center justify-between bg-gray-50 overflow-y-auto">
        <div className="w-full md:w-5/6 max-w-4xl px-4 md:px-6 py-4">
          {/* Displaying active component */}
          {menuItems[activeIndex].component}
        </div>
      </div>
    </div>
  );
}