'use client';

import { Input } from "@heroui/input";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

// Search icon
export const SearchIcon = ({ size = 24, strokeWidth = 1.5, width, height, ...props }) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height={height || size}
      width={width || size}
      viewBox="0 0 24 24"
      {...props}
    >
      <path
        d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
      />
      <path
        d="M22 22L20 20"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
      />
    </svg>
  );
};

// Card component
const ContractCard = ({ contract }) => {
  const router = useRouter();
  const [ reviewModal, setReviewModal ] = useState(false);
  const [ reviewText, setReviewText ] = useState("");
  const [ rating, setRating ] = useState(0);
  
  // Function to submit review
  const submitReview = async ()=>{
    const res = await fetch("/api/review",{
      method : "POST",
      headers :{
        "Content-Type": "application/json",
      },
      body : JSON.stringify({
        modelId : contract.modelId,
        clientId : contract.clientId,
        contractId  : contract.id,
        comment : reviewText,
        rating : rating,
        type : "modelReview"
      })
    });

    if(res.ok){
      const body = await res.json();
      console.log("Review submitted successfully:", body);
      setReviewModal(false);
      setReviewText("");
      setRating(0);
    } else {
      console.error("Failed to submit review");
    }
  }


  return (
    <div className="flex flex-col md:flex-row justify-between bg-white shadow-md rounded-xl p-4 border border-gray-200 hover:shadow-lg transition-all w-full mb-4">
      {/* Left - Model Image & Details */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full">
        <div className="w-full sm:w-[140px] h-[140px] flex items-center justify-center overflow-hidden rounded-full border">
          {contract.model.mediaInfo.mainImage ? (
            <Image
              src={contract.model.mediaInfo.mainImage}
              alt="Model"
              className="object-cover w-full h-full rounded-full"
              height={140}
              width={140}
            />
          ) : (
            <div className="text-gray-400 text-sm">No Image</div>
          )}
        </div>

        <div className="flex flex-col w-full">
          <h2 className="text-2xl font-bold text-gray-900">
            {contract.model.basicInfo.firstname} {contract.model.basicInfo.lastname}
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            <span className="font-semibold text-black">Job Title:</span> {contract.job.title}
          </p>
          <p className="text-sm text-gray-600 mt-1"><span className="font-semibold text-black">Budget:</span> {contract.job.budget} Won</p>
          <p className="text-sm text-gray-600 mt-1">
            <span className="font-semibold text-black">Status:</span> {contract.status ? "Completed" : "In Progress"}
          </p>
        </div>
      </div>

      {/* Right - Button */}
      <div className="flex flex-col justify-center items-end mt-4 md:mt-0 md:ml-4 min-w-[180px] space-y-1">
        <button
          onClick={() => router.push(`/viewContract/${contract.id}`)}
          className="px-5 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-500 transition font-medium text-sm text-start"
        >
          View Contract
        </button>
        {contract.status && (
          <button
            onClick={() => setReviewModal(true)}
            className="px-5 py-2 text-yellow-600 rounded-lg font-semibold text-sm text-start border-1 border-yellow-600"
          >
            Write a Review
          </button>
        )}
      </div>

      {/* Review Modal */}
      {reviewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Write a Review</h2>
            <textarea
              className="w-full h-24 p-2 border border-gray-300 rounded-md mb-4"
              placeholder="Write your review here..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
            />  
            <div className="flex-col justify-between items-center mb-4">
              <div className="flex items-center space-x-2">
                <span className="mr-2">Rating:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className={`text-lg ${rating >= star ? "text-yellow-500" : "text-gray-400"}`}
                >
                  ★
                </button>
                ))} 
              </div>
              <div className="flex justify-between items-center mt-4">
                <button 
                  onClick={()=>{
                              submitReview(contract.id, reviewText, rating);
                              setReviewModal(false); setReviewText(""); setRating(0);
                  }}    
                   className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition">
                   Submit Review
                </button>
                <button 
                  className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-500 transition"
                  onClick={()=>{setReviewModal(false); setReviewText(""); setRating(0);}}>
                    Close
                </button>
              </div>
            </div>
       </div>
      </div>)}

    </div>
)}

// Page Component
export default function ContractStatus() {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [contracts, setContracts] = useState([]);

  // Fetch contracts
  useEffect(() => {
    const getContracts = async () => {
      const res = await fetch("/api/contract");
      const body = await res.json();
      setContracts(body.contracts);
    };
    getContracts();
  }, []);

  function toggleSortOrder() {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  }

  return (
    <div className="p-6 w-full">
      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 flex flex-col items-center">
          <h1 className="text-lg font-semibold text-gray-700">Total Contract Amount</h1>
          <span className="text-2xl font-bold text-teal-400">0</span>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 flex flex-col items-center">
          <h1 className="text-lg font-semibold text-gray-700">Contracts in Progress</h1>
          <span className="text-2xl font-bold text-teal-400">{contracts.length}</span>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 flex flex-col items-center">
          <h1 className="text-lg font-semibold text-gray-700">Completed Contracts</h1>
          <span className="text-2xl font-bold text-teal-400">
            {contracts.filter((contract) => contract.status === true).length}
          </span>
        </div>
      </div>

      {/* Filter & Sort */}
      <div className="mb-4">
        <h1 className="text-xl font-bold mb-3">All Contracts</h1>
        <div className="flex flex-col sm:flex-row gap-4 items-center w-full">
          <Input
            classNames={{
              base: "w-full sm:max-w-[16rem] h-10",
              mainWrapper: "h-full",
              input: "text-small",
              inputWrapper: "h-full font-normal text-default-500 bg-default-400/20 dark:bg-default-500/20",
            }}
            placeholder="Type to search..."
            size="sm"
            startContent={<SearchIcon size={18} />}
            type="search"
          />

          <button
            onClick={toggleSortOrder}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition"
          >
            Start Date {sortOrder === "asc" ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      {/* Cards List */}
      <div className="flex flex-col">
        {contracts.map((contract, index) => (
          <ContractCard key={index} contract={contract} />
        ))}
      </div>

    </div>
  );
}
function async(modelId: any, clientId: any, id: any, reviewText: string, rating: number) {
  throw new Error("Function not implemented.");
}

