'use client';
import { useState } from 'react';
import BasicInfo from "@/app/UIComponents/modelregister/BasicInfo";
import AgencyVisa from "@/app/UIComponents/modelregister/AgencyVisa";
import ModelInfo from "@/app/UIComponents/modelregister/ModelInfo";
import PricingPage from "@/app/UIComponents/modelregister/Pricing";
import Mediaregister from "@/app/UIComponents/modelregister/Mediaregister";
import WorkHistory from "@/app/UIComponents/modelregister/WorkHistory";
import EducationForm from '@/app/UIComponents/modelregister/Education';
import SkillsForm from '@/app/UIComponents/modelregister/Skills'; // Dynamically import components

export default function Sidebar() {
  const [activeIndex, setActiveIndex] = useState(0);

  //every form's data
  const [basicInfo, setBasicInfo] = useState({});
  const [agencyInfo, setAgencyInfo] = useState({});
  const [modelInfo, setModelInfo] = useState({});
  const [pricingPageInfo, setPricingPageInfo] = useState({});
  const [mediaInfo, setMediaInfo] = useState({});
  const [workInfo, setWorkInfo] = useState({});
  const [eduInfo, setEduInfo] = useState({});
  const [skillsInfo, setSkillsInfo] = useState({});
  const [modelData, setModelData] = useState({});

  //handle and submit the final form data
  const handleSubmit = ()=>{
    const FinalData = {
      ...basicInfo, 
      ...agencyInfo,
      ...modelInfo ,
      ...pricingPageInfo,
      ...mediaInfo ,
      ...workInfo,
      ...eduInfo,
      ...skillsInfo,
      ...modelData 
    }
    console.log('Final Data:', FinalData);
  }


   // Handle the next button click
   const handleNext = () => {
    if (activeIndex < menuItems.length - 1) {
      setActiveIndex((prevIndex) => prevIndex + 1);
    }
    console.log(basicInfo)
    console.log(agencyInfo)
  };

  // Handle the previous button click
  const handlePrevious = () => {
    if (activeIndex > 0) {
      setActiveIndex((prevIndex) => prevIndex - 1);
    }
  };

  const menuItems = [
    { label: 'Basic Information & Contact Information', component: <BasicInfo onNext={handleNext} onPrevious={handlePrevious} setBasicInfo={setBasicInfo} /> },
    { label: 'Agency & Visa Information', component: <AgencyVisa onNext={handleNext} onPrevious={handlePrevious} formData={agencyInfo} setFormData={setAgencyInfo} /> },
    { label: 'Model Information', component: <ModelInfo onNext={handleNext} onPrevious={handlePrevious} setModelInfo={setModelInfo} /> },
    { label: 'Pricing and Basic Questions', component: <PricingPage onNext={handleNext} onPrevious={handlePrevious} setPricingPageInfo={setPricingPageInfo} /> },
    { label: 'Media Registration', component: <Mediaregister onNext={handleNext} onPrevious={handlePrevious} setMediaInfo={setMediaInfo} /> },
    { label: 'Work History', component: <WorkHistory onNext={handleNext} onPrevious={handlePrevious} setWorkInfo={setWorkInfo} /> },
    { label: 'Education', component: <EducationForm onNext={handleNext} onPrevious={handlePrevious} setEduInfo={setEduInfo} /> },
    { label: 'Skills', component: <SkillsForm onNext={handleNext} onPrevious={handlePrevious} setSkillsInfo={setSkillsInfo} /> },
    // { label: 'Summary', component: <Summary setModelData={setModelData} /> },

  ];
  
  return (
    <div className="flex w-full min-h-screen">
      {/* Sidebar */}
      <div className="w-[360px] bg-white border-r flex-shrink-0">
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
      <div className="flex-grow flex flex-col items-center mt-[0.5%] mb-[0.5%] justify-between bg-gray-50">
        <div className="w-5/6 max-w-4xl px-6">
          {/* Displaying active component */}
          {menuItems[activeIndex].component}
        </div>

        
      </div>
    </div>
  );
}
