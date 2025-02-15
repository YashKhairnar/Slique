'use client'
import { useState } from "react";

const TABS = ["Portfolio", "Instagram", "Video", "Experience"] as const;
type TabType = typeof TABS[number];

const PORTFOLIO_IMAGES = [
  "https://via.placeholder.com/300x200.png?text=Image+1",
  "https://via.placeholder.com/300x200.png?text=Image+2",
  "https://via.placeholder.com/300x200.png?text=Image+3",
  "https://via.placeholder.com/300x200.png?text=Image+4",
  "https://via.placeholder.com/300x200.png?text=Image+5",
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
  <div className="overflow-y-auto space-y-4 w-full p-4">
    {images.map((image, index) => (
      <img
        key={index}
        src={image}
        alt={`Portfolio ${index + 1}`}
        className="w-full rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
        loading="lazy"
      />
    ))}
  </div>
);

export default function Catalogue() {
  const [activeTab, setActiveTab] = useState<TabType>("Portfolio");

  const renderContent = () => {
    switch (activeTab) {
      case "Portfolio":
        return <PortfolioGallery images={PORTFOLIO_IMAGES} />;
      case "Instagram":
        return <div className="p-4">This is the Instagram content.</div>;
      case "Video":
        return <div className="p-4">This is the Video content.</div>;
      case "Experience":
        return <div className="p-4">This is the Experience content.</div>;
      default:
        return <div className="p-4">Content not available.</div>;
    }
  };

  return (
    <div className="relative h-[1000px] w-full mx-auto p-6 flex flex-col shadow-lg rounded-xl bg-white">
      <div className="sticky top-0 justify-between p-2 border-b z-10 ">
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