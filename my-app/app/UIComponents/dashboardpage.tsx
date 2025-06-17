"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, MoreVertical } from "lucide-react";
import BasicInfo from "@/app/dashboard/model/pages/basicInfo";
import AgencyVisa from "@/app/dashboard/model/pages/agencyVisa";
import ModelInfo from "@/app/dashboard/model/pages/ModelInfo";
import Pricing from "@/app/dashboard/model/pages/Pricing";
import MediaRegister from "@/app/dashboard/model/pages/MediaRegister";
import WorkHistory from "@/app/dashboard/model/pages/WorkHistory";
import Education from "@/app/dashboard/model/pages/Education";
import Skills from "@/app/dashboard/model/pages/Skills";



export default function SettingsLayout() {
  const tabs = [
    "Basic Info",
    "Agency-Visa",
    "Model Information",
    "Pricing and Basic questions",
    "Media Registration",
    "Work History",
    "Education",
    "Skills",
  ];

  const [activeTab, setActiveTab] = useState("Basic Info");

  // Define the functions required by the Pricing component
  const handleNext = () => {
    console.log("Next clicked");
  };

  const handlePrevious = () => {
    console.log("Previous clicked");
  };

  const handleSave = (data) => {
    console.log("Save clicked", data);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "Basic Info":
        return <BasicInfo />;
      case "Agency-Visa":
        return <AgencyVisa />;
      case "Model Information":
        return <ModelInfo />;
      case "Pricing and Basic questions": // Corrected the case label
        return (
          <Pricing
 
            onSave={handleSave}
          />
        );
      case "Media Registration":
        return<MediaRegister/>;
      case "Work History":
        return <WorkHistory
        onSave={handleSave} 
        />;
      case "Education":
        return <Education onSave={handleSave} />;
      case "Skills":
        return <Skills onSave={handleSave}  />;
      default:
        return <BasicInfo />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1200px] mx-auto">
        <header className="px-6 sticky top-0 z-10 bg-white">
          <div className="flex items-center justify-between h-16 mb-4">
            <h1 className="text-2xl font-semibold text-purple-900">Settings</h1>
            <div className="relative w-80">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input placeholder="Search" className="pl-8 border-gray-200" />
            </div>
          </div>
          <div className="flex space-x-8 border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-1 py-2 text-sm whitespace-nowrap ${
                  activeTab === tab
                    ? "text-purple-600 border-b-2 border-purple-600"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </header>

        <div className="px-6 py-8">
          <Card className="border-none shadow-xl bg-white">
            <CardContent className="p-6">
              {renderTabContent()}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
