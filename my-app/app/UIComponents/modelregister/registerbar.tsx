'use client';
import { useState } from 'react';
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

  // Handle form submission
  const handleSubmit = async () => {
    const finalData = {
      basicInfo: basicInfo || {},
      agencyInfo: agencyInfo || {},
      modelInfo: modelInfo || {},
      pricingInfo: pricingPageInfo || {},
      mediaInfo: mediaInfo || {},
      workInfo: workInfo || {},
      eduInfo: eduInfo || {},
      skillInfo: skillsInfo || {},
    };
    console.log(finalData)
    try {
      const response = await fetch('/api/submitModel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(finalData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      const result = await response.json();
      console.log('New model created:', result);
    } catch (error) {
      console.error('Error creating model:', error);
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
    // { label: 'Summary', component: <Summary setModelData={setModelData} /> },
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