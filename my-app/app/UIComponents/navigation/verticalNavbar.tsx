'use client'
import { useState, useEffect, useRef } from "react";
import FilterComponent from "../filters";
// import QuestionBox from "./QuestionBox";

export default function VerticalNavbar() {
  const [activefilterComp, setfilterComp] = useState(null);
  const filterRef = useRef(null);
  const helpRef = useRef(null);
  const questionRef = useRef(null);
  const scheduleRef = useRef(null);

  const handleClickOutside = (event) => {
    if (
      filterRef.current && !filterRef.current.contains(event.target) &&
      helpRef.current && !helpRef.current.contains(event.target) &&
      questionRef.current && !questionRef.current.contains(event.target) &&
      scheduleRef.current && !scheduleRef.current.contains(event.target)
    ) {
      setfilterComp(null);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleclick = (option) => {
    setfilterComp(activefilterComp === option ? null : option);
  };

  return (
    <div className="fixed right-0 top-0 h-screen w-20 flex flex-col items-center bg-white border-l shadow-sm">
      <div className="flex-1 flex flex-col items-center gap-8 py-8 pt-24">
        {/* Filter option */}
        <div className="flex flex-col items-center" ref={filterRef}>
          <button onClick={() => handleclick(1)} className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:text-accent-foreground h-10 w-10 rounded-lg hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-filter h-6 w-6 text-gray-500"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
          </button>
          <span className="text-xs mt-1 text-gray-500">Filter</span>
        </div>

        {/* Help button */}
        <div className="flex flex-col items-center" ref={helpRef}>
          <button onClick={() => handleclick(2)} className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:text-accent-foreground h-10 w-10 rounded-lg hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-help h-6 w-6 text-gray-500"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path></svg>
          </button>
          <span className="text-xs mt-1 text-gray-500">Help</span>
        </div>

        {/* Question button */}
        <div className="flex flex-col items-center" ref={questionRef}>
          <button onClick={() => handleclick(3)} className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:text-accent-foreground h-10 w-10 rounded-lg hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle h-6 w-6 text-gray-500"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path></svg>
          </button>
          <span className="text-xs mt-1 text-gray-500">Question</span>
        </div>

        {/* My Schedule button */}
        <div className="flex flex-col items-center" ref={scheduleRef}>
          <a href="/my-schedule">
            <button onClick={() => handleclick(4)} className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:text-accent-foreground h-10 w-10 rounded-lg hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar h-6 w-6 text-gray-500"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
            </button>
          </a>
          <span className="text-xs mt-1 text-gray-500">My Schedule</span>
        </div>
      </div>

      {/* Dynamic Component Rendering */}
      <div className="z-50">
        {activefilterComp === 1 && <FilterComponent />}
        {/* {activefilterComp === 3 && <QuestionBox />} */}
      </div>
    </div>
  );
}