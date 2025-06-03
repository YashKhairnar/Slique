'use client'
import { Input } from "@heroui/input";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
import {useRouter} from 'next/navigation'
import { useSession } from "next-auth/react"
import Image from "next/image";

export const SearchIcon = ({ size = 24, strokeWidth = 1.5, width, height, ...props }) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height={height || size}
      role="presentation"
      viewBox="0 0 24 24"
      width={width || size}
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



const ContractCard = ({ contract }) => {
  const [ reviewModal, setReviewModal ] = useState(false);
  const [ reviewText, setReviewText ] = useState("");
  const [ rating, setRating ] = useState(0);
  const router = useRouter()

  const submitReview = async()=>{
    const res = await fetch('/api/review',{
      method : "POST",
      headers : {
        'Content-Type' : 'application/json'
      },
      body  : JSON.stringify({
        modelId : contract.modelId,
        clientId : contract.clientId,
        contractId  : contract.id,
        comment : reviewText,
        rating : rating,
        type :  "clientReview",
      })
      });

      if(res.ok){
        const body = await res.json();
        if(body.success){
          alert("Review submitted successfully");
        }else{
          alert("Failed to submit review");
        }
        setReviewModal(false);
        setReviewText("");
        setRating(0);
      }
  }

  return (
    <div className="flex items-center justify-between bg-gray-50 shadow-md rounded-lg p-4 border border-gray-200 w-full h-[150px] m-1">
     {/* left  */}
      <div className="flex items-center space-x-4 h-full">
         {/* Model Image */}
        <div className="w-[100px] h-[100px] bg-gray-200 rounded-full flex items-center justify-center">
          {contract.model.mediaInfo.mainImage ? (
            <Image
              src={contract.client.logo || "https://img.icons8.com/parakeet-line/48/agreement.png"}
              alt="client Logo"
              className="object-cover rounded-full"
              width={50}
              height={50}
            />
          ) : (
            <span className="text-gray-400">No Image</span>
          )}
        </div>

        {/* Middle - Contract Details */}
        <div className="flex flex-col space-y-2">
          <h1 className="text-2xl font-bold">{contract.client.companyName}</h1>
          <p className="text-md">Budget : {contract.job.budget} Won</p>
          <p className="text-md">Status: {contract.status ? "Completed" : "In Progress"}</p>
          <a href={contract.client.companyWebsite} target="_blank" className="text-md text-blue-500 font-semibold">{contract.client.companyWebsite}</a>
        </div>
      </div>

      {/* Right - Action Buttons */}
      <div className="flex flex-col space-y-3">
        <button className="px-5 py-2 text-white rounded-lg font-semibold text-sm bg-black hover:bg-gray-500 transition"
                onClick={()=>{
                              router.push(`/viewModelContract/${contract.id}`)}
                              }>View contract
        </button>
        {contract.status && (
          <button
            onClick={() => setReviewModal(true)}
            className="px-5 py-2 text-yellow-600 rounded-lg font-semibold text-sm border-1 border-yellow-600"
          >
            Write a Review
          </button>
        )}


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
                   className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-600 transition">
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
    </div>
  );
};





export default function ContractStatus() {
  const {data:session} = useSession()
  const modelId = session?.user?.id
  
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [contracts, setContracts] = useState([])

  //fetch the contracts first
  useEffect(()=>{
    const getContracts = async() =>{
      const res = await fetch(`/api/getAllContracts?id=${modelId}`)
      const body = await res.json()
      setContracts(body.contracts)
    }

    getContracts()
  },[modelId])


  function toggleSortOrder() {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  }

  return (
    <div className="p-6 w-full">
      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 flex flex-col items-center">
          <h1 className="text-lg font-semibold text-black">Total Contract Amount</h1>
          <span className="text-2xl font-bold text-gray-700">NA</span>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 flex flex-col items-center">
          <h1 className="text-lg font-semibold  text-black">Contracts in Progress</h1>
          <span className="text-2xl font-bold text-gray-700">{contracts.length}</span>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 flex flex-col items-center">
          <h1 className="text-lg font-semibold  text-black">Completed Contracts</h1>
          <span className="text-2xl font-bold text-gray-700">{contracts.filter((contract) => contract.status === true).length}</span>
        </div>
      </div>

      {/* Filters Section */}
      <div className="mt-6 w-full">
        <h1 className="text-xl font-bold mb-3">All Contracts</h1>
        <div className="flex flex-col sm:flex-row gap-4 items-center w-full">
          {/* Search Bar */}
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
          {/* Sort Button */}
          <button
            onClick={toggleSortOrder}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition"
          >
            Start Date {sortOrder === "asc" ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      {/* contract cards */}
      <div className="flex flex-col mt-4">
        {contracts.map((contract,index)=>(
          <ContractCard contract={contract} key={index}/>
        ))}
      </div>
    </div>
  );
}
