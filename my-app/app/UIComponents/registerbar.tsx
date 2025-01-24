'use client';
import { useState } from 'react';
import BasicInfo from "@/app/auth/signup/modelregister/BasicInfo";
import AgencyVisa from "@/app/auth/signup/modelregister/AgencyVisa";
import ModelInfo from "@/app/auth/signup/modelregister/ModelInfo";
import PricingPage from "@/app/auth/signup/modelregister/Pricing";
import Mediaregister from "@/app/auth/signup/modelregister/Mediaregister";
import WorkHistory from "@/app/auth/signup/modelregister/WorkHistory";
import EducationForm from '../auth/signup/modelregister/Education';
import SkillsForm from '@/app/auth/signup/modelregister/Skills'; // Dynamically import components

export default function Sidebar() {
  const [activeIndex, setActiveIndex] = useState(0);

  const menuItems = [
    { label: 'Basic Information & Contact Information', component: BasicInfo },
    { label: 'Agency & Visa Information', component: AgencyVisa },
    { label: 'Model Information', component: ModelInfo },
    { label: 'Pricing and Basic questions', component: PricingPage },
    { label: 'Media Registration', component: Mediaregister },
    { label: 'Work History', component: WorkHistory },
    { label: 'Education', component: EducationForm },
    { label: 'Skills', component: SkillsForm },
  ];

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

  // Handle the save button (Example Logic)
  const handleSave = () => {
    console.log(`Saved data for step ${activeIndex + 1}`);
  };

  const ActiveComponent = menuItems[activeIndex].component;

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
          {/* Render active component with props */}
          <ActiveComponent
            onNext={handleNext}
            onPrevious={handlePrevious}
            onSave={handleSave}
          />
        </div>
      </div>
    </div>
  );
}
