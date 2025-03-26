'use client'
import Image from "next/image";
import { useState } from "react";
import { FaBriefcase, FaBuilding, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const TABS = ["Portfolio", "Instagram", "Video", "Experience"] as const;
type TabType = typeof TABS[number];

const PORTFOLIO_IMAGES = [
  "/imgs/placeholder-image.jpg",
  "/imgs/placeholder-image.jpg",
  "/imgs/placeholder-image.jpg",
  "/imgs/placeholder-image.jpg",
  "/imgs/placeholder-image.jpg",
];

// Tab Button Component
const TabButton = ({ 
  tab, 
  isActive, 
  onClick 
}: { 
  tab: TabType; 
  isActive: boolean; 
  onClick: () => void; 
}) => (
  <button
    className={`
      p-2 m-2 transition-all duration-200
      ${isActive ? "border-b-4 border-black font-medium" : "hover:border-b-4 hover:border-gray-200"}
    `}
    onClick={onClick}
  >
    {tab}
  </button>
);

// Portfolio Gallery Component
const PortfolioGallery = ({ images }: { images: string[] }) => (
  <div className="h-[800px] overflow-y-auto space-y-4 w-full">
    {images.map((image, index) => (
      <Image
        key={index}
        src={image}
        alt={`Portfolio ${index + 1}`}
        className="w-full rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
        loading="lazy"
      />
    ))}
  </div>
);

//instagram feed 
const InstagramFeed = ({ username }: { username: string }) => (
  <div className="p-4">
    <iframe
      src={`https://www.instagram.com/${username}/embed`}
      className="w-full h-[500px] border-none"
      allowFullScreen
    ></iframe>
  </div>
);

export default function Catalogue({ modelDetails }) {
  const [activeTab, setActiveTab] = useState<TabType>("Portfolio");
  const experiences = modelDetails.workInfo || [];

  const renderContent = () => {
    switch (activeTab) {
      case "Portfolio":
        return <PortfolioGallery images={PORTFOLIO_IMAGES} />;
      case "Instagram":
        return <InstagramFeed username="yash_khairnar" />
      case "Video":
        return <div className="p-4">This is the Video content.</div>;
      case "Experience":
        return (
          <div className="p-4">
            {experiences.length === 0 ? (
              <p className="text-gray-500">No work experience added yet.</p>
            ) : (
              <div className="space-y-4">
                {experiences.map((exp) => (
                  <div 
                    key={exp.id} 
                    className="p-4 border border-gray-300 rounded-lg bg-gray-100 shadow-md"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <FaBriefcase className="text-blue-500" />
                      {exp.role || "No Role Provided"}
                    </h3>
        
                    <p className="text-gray-600 flex items-center gap-2">
                      <FaBuilding className="text-gray-500" />
                      {exp.company || "No Company Provided"}
                    </p>
        
                    <p className="text-gray-600 flex items-center gap-2">
                      <FaMapMarkerAlt className="text-red-500" />
                      {exp.location || "No Location Provided"}
                    </p>
        
                    <p className="text-gray-600 flex items-center gap-2">
                      <FaCalendarAlt className="text-green-500" />
                      {exp.year || "No Year Provided"}
                    </p>
        
                    <p className="text-gray-600"><strong>Title:</strong> {exp.title || "No Title Provided"}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      default:
        return <div className="p-4">Content not available.</div>;
    }
  };

  return (
    <div className="relative h-[800px] w-full mx-auto p-6 flex flex-col shadow-lg rounded-xl bg-white">
      <div className="sticky top-0 justify-between p-2 border-b z-10">
        {TABS.map((tab) => (
          <TabButton
            key={tab}
            tab={tab}
            isActive={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          />
        ))}
      </div>

      <div className="flex-1 overflow-hidden">
        {renderContent()}
      </div>
    </div>
  );
}
