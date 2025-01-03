'use client'
import { useState } from "react";

const tabs = ["Portfolio", "Instagram", "Video", "Experience"];
// Sample images for the Snapshot gallery
const PortfolioImages = [
    "https://via.placeholder.com/300x200.png?text=Image+1",
    "https://via.placeholder.com/300x200.png?text=Image+2",
    "https://via.placeholder.com/300x200.png?text=Image+3",
    "https://via.placeholder.com/300x200.png?text=Image+4",
    "https://via.placeholder.com/300x200.png?text=Image+5",
  ];



export default function Catalogue() {
  const [activeTab, setActiveTab] = useState("Snapshot"); // Tracks the active tab

  const showContent = () => {
    switch (activeTab) {
      case "Portfolio":
        return (
          <div className="overflow-y-scroll space-y-4 p-4 m-4 ">
            {PortfolioImages.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Snapshot ${index + 1}`}
                className="w-full rounded-md"
              />
            ))}
          </div>
        )
      case "Instagram":
        return <div>This is the Instagram content.</div>;
      case "Video":
        return <div>This is the Video content.</div>;
      case "Experience":
        return <div>This is the Experience content.</div>;
      default:
        return <div>Content not available.</div>;
    }
  };

  return (
    <div className="w-4/6 h-[500px] p-4 m-4 flex flex-col overflow-y-scroll">
      {/* Tabs Navigation */}
      <div className="flex justify-between p-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`p-2 m-2 ${
              activeTab === tab ? "border-b-4 border-[#C8AE7E]" : ""
            }`}
            onClick={() => setActiveTab(tab)} // Update the active tab
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div id="tabsection">
        {showContent()}
      </div>

    </div>
  );
}
