'use client'
import Image from "next/image";
import { useState } from "react";
import {Card, CardHeader, CardBody} from "@heroui/card";
import { Building2, MapPin, Calendar } from "lucide-react"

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
  <div className="h-full w-full grid grid-cols-2 gap-2 overflow-y-auto p-2">
    {images.map((image, index) => (
      <Image
        key={index}
        src={image}
        alt={`Portfolio ${index + 1}`}
        className="w-full rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
        loading="lazy"
        width={250}
        height={250}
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

//experience card 

const ExperienceCard = ({exp})=>{
  console.log(exp)
  return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card
            className="overflow-hidden border-0 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            {/* Updated header gradient from black to white */}
            <div className="h-3 w-full bg-gradient-to-r from-black to-white"></div>
            <CardHeader className="pt-6 pb-0 px-6">
              <div className="flex items-start gap-4">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 blur-sm transform -translate-x-1 -translate-y-1"></div>
                </div>
                <div className="flex flex-col pt-1">
                  <h3 className="font-bold text-2xl text-gray-800 tracking-tight">{exp.title}</h3>
                  <p className="text-sm text-gray-500 mt-1 italic">{exp.role}</p>
                </div>
              </div>
            </CardHeader>
            <CardBody className="px-6 py-5">
              <div className="mt-4 space-y-5">
                <div className="flex items-center gap-3 group">
                  {/* Changed icon container background to black */}
                  <div className="p-2.5 rounded-lg bg-black text-white shadow-sm group-hover:shadow-md transition-all duration-300">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Company</div>
                    <div className="font-medium text-gray-800 mt-0.5">{exp.company}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 group">
                  {/* Changed icon container background to black */}
                  <div className="p-2.5 rounded-lg bg-black text-white shadow-sm group-hover:shadow-md transition-all duration-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Location</div>
                    <div className="font-medium text-gray-800 mt-0.5">{exp.location}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 group">
                  {/* Changed icon container background to black */}
                  <div className="p-2.5 rounded-lg bg-black text-white shadow-sm group-hover:shadow-md transition-all duration-300">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Duration</div>
                    <div className="font-medium text-gray-800 mt-0.5">{exp.year}</div>
                  </div>
                </div>
              </div>
            </CardBody>
            {/* CardFooter section remains commented out */}
          </Card>
        </div>
  )
}

const VideoCard = ({videoUrl})=>{
  return (
    <div className="flex justify-center items-center h-full">
      <iframe
        width="100%"
        height="100%"
        src={videoUrl}
        title="video"
        allowFullScreen
        className="rounded-lg shadow-lg"
      >
      </iframe>
    </div>
  )
}


export default function Catalogue({ modelDetails }) {
  const [activeTab, setActiveTab] = useState<TabType>("Portfolio");
  const experiences = modelDetails.workInfo || [];
  const videoUrl = modelDetails.mediaInfo?.videos[0]

  const renderContent = () => {
    switch (activeTab) {
      case "Portfolio":
        return <PortfolioGallery images={PORTFOLIO_IMAGES} />;
      case "Instagram":
        return <InstagramFeed username="yash_khairnar" />
      case "Video":
        return <VideoCard videoUrl={videoUrl}/>
      case "Experience":
        return (
          <div className="p-4">
            {experiences.length === 0 ? (
              <p className="text-gray-500">No work experience added yet.</p>
            ) : (
              <div className="space-y-4">
                {experiences.map((exp,index) => (
                  <ExperienceCard key={index} exp={exp}/>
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
    <div className="relative h-[600px] w-full mx-auto p-6 flex flex-col shadow-lg rounded-xl bg-gray-100">
      <div className="sticky top-0 justify-between p-2 border-b z-10 rounded-xl bg-white">
        {TABS.map((tab) => (
          <TabButton
            key={tab}
            tab={tab}
            isActive={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          />
        ))}
      </div>

      <div className="flex-1 overflow-hidden rounded-xl bg-white mt-2">
        {renderContent()}
      </div>
    </div>
  );
}
