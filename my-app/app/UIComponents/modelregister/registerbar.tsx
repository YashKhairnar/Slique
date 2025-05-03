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
  const [mediaInfo, setMediaInfo] = useState({
    mainImage: '',
    detailedImages: [],
    videos: [],
    mainImageMode: 'direct',
    detailedImageMode: 'direct',
    videoMode: 'direct'
  }); // Added default structure
  const [workInfo, setWorkInfo] = useState({});
  const [eduInfo, setEduInfo] = useState({});
  const [skillsInfo, setSkillsInfo] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const MAX_RETRIES = 3;

  const router = useRouter();

  // Handle form submission with retry logic
  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError(null);
    
    try {
        console.log("Starting form submission process");
        console.log("Media info:", mediaInfo);
        
        // Prepare final data first
        const finalData = {
            basicInfo: basicInfo || {},
            agencyInfo: agencyInfo || {},
            modelInfo: modelInfo || {},
            pricingInfo: pricingPageInfo || {},
            mediaInfo: mediaInfo || {
                mainImage: '',
                detailedImages: [],
                videos: []
            },
            workInfo: workInfo || {},
            eduInfo: eduInfo || {},
            skillInfo: skillsInfo || {},
        };
        
        // Strip any non-serializable data
        const cleanData = JSON.parse(JSON.stringify(finalData, (key, value) => {
            // Skip functions, File objects, and complex objects
            if (typeof value === 'function' || value instanceof File) {
                return undefined;
            }
            return value;
        }));
        
        console.log("Submitting data to API:", cleanData);
        
        let submitResponse;
        let responseData;
        let currentRetry = retryCount;
        
        // Try submission with retries for transaction errors
        while (currentRetry < MAX_RETRIES) {
            submitResponse = await fetch('/api/submitModel', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(cleanData),
            });

            responseData = await submitResponse.json();
            
            if (submitResponse.ok) {
                break; // Success, exit the retry loop
            }
            
            // Check if it's a transaction timeout error
            const isTransactionError = responseData.details && 
                responseData.details.includes('Transaction API error');
                
            if (!isTransactionError || currentRetry >= MAX_RETRIES - 1) {
                // If not a transaction error or last retry, exit the loop
                console.error("Submit model error:", responseData);
                setSubmitError(responseData.message || "Failed to submit model data");
                throw new Error(JSON.stringify(responseData));
            }
            
            // Increment retry counter and wait before retrying
            currentRetry++;
            setRetryCount(currentRetry);
            console.log(`Retrying submission (${currentRetry}/${MAX_RETRIES})...`);
            await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second before retry
        }
        
        if (!submitResponse.ok) {
            console.error("Submit model error after retries:", responseData);
            setSubmitError(responseData.message || "Failed to submit model data after multiple attempts");
            throw new Error(JSON.stringify(responseData));
        }

        console.log('New model created:', responseData);
        
        // Reset retry counter on success
        setRetryCount(0);
        router.push('/');

    } catch (error) {
        console.error('Error:', error);
        if (!submitError) {
            // Extract useful information from Prisma errors
            if (typeof error === 'object' && error !== null && 'message' in error) {
                try {
                    const errorObj = JSON.parse(error.message);
                    if (errorObj.details && errorObj.details.includes('Transaction API error')) {
                        setSubmitError("Database connection issue. Please try again in a moment.");
                    } else {
                        setSubmitError(errorObj.message || "An unexpected error occurred. Please try again.");
                    }
                } catch (e) {
                    setSubmitError("An unexpected error occurred. Please try again.");
                }
            } else {
                setSubmitError("An unexpected error occurred. Please try again.");
            }
        }
    } finally {
        setIsSubmitting(false);
    }
  };

  // Display error message if there is an error
  const ErrorMessage = () => {
    if (!submitError) return null;
    
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mt-4">
        <strong className="font-bold">Error!</strong>
        <span className="block sm:inline"> {submitError}</span>
        {retryCount > 0 && (
          <p className="text-sm mt-1">Attempted {retryCount} retries. You can try again.</p>
        )}
      </div>
    );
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
    { label: 'Media Registration', component: <Mediaregister onNext={handleNext} onPrevious={handlePrevious} setMediaInfo={setMediaInfo} /> }, // Match prop name with state setter
    { label: 'Work History', component: <WorkHistory onNext={handleNext} onPrevious={handlePrevious} setExperienceData={setWorkInfo} /> },
    { label: 'Education', component: <EducationForm onNext={handleNext} onPrevious={handlePrevious} setEducationData={setEduInfo} /> },
    { label: 'Skills', component: (
      <>
        <SkillsForm 
          onNext={handleNext} 
          onPrevious={handlePrevious} 
          setSkillsData={setSkillsInfo} 
          handleSubmit={handleSubmit}
          isSubmitting={isSubmitting} 
        />
        <ErrorMessage />
      </>
    )},
  ];
  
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

        
      </div>
    </div>
  );
}