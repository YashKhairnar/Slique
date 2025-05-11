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

  return (
    <div className="flex flex-col md:flex-row justify-between bg-white shadow-md rounded-xl p-4 border border-gray-200 hover:shadow-lg transition-all w-full mb-4">
      {/* Left - Model Image & Details */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full">
        <div className="w-full sm:w-[140px] h-[100px] flex items-center justify-center overflow-hidden rounded-lg border">
          {contract.model.mediaInfo.mainImage ? (
            <Image
              src={contract.model.mediaInfo.mainImage}
              alt="Model"
              className="object-cover w-full h-full"
              height={100}
              width={140}
            />
          ) : (
            <div className="text-gray-400 text-sm">No Image</div>
          )}
        </div>

        <div className="flex flex-col w-full">
          <h2 className="text-xl font-semibold text-gray-900">
            {contract.model.basicInfo.firstname} {contract.model.basicInfo.lastname}
          </h2>
          <p className="text-sm text-gray-600 mt-1"><span className="font-medium">Budget:</span> {contract.job.budget} Won</p>
          <p className="text-sm text-gray-600"><span className="font-medium">Location:</span> {contract.job.location}</p>
          <p className="text-sm text-gray-600"><span className="font-medium">Date:</span> {contract.job.date}</p>
          <p className="text-sm text-gray-700 mt-2 line-clamp-2"><span className="font-medium">Description:</span> {contract.job.description}</p>
        </div>
      </div>

      {/* Right - Button */}
      <div className="flex justify-end items-center mt-4 md:mt-0 md:ml-4">
        <button
          onClick={() => router.push(`/viewContract/${contract.id}`)}
          className="px-5 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition font-medium"
        >
          View Contract
        </button>
      </div>
    </div>
  );
};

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
          <span className="text-2xl font-bold text-violet-600">0</span>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 flex flex-col items-center">
          <h1 className="text-lg font-semibold text-gray-700">Contracts in Progress</h1>
          <span className="text-2xl font-bold text-violet-600">{contracts.length}</span>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 flex flex-col items-center">
          <h1 className="text-lg font-semibold text-gray-700">Completed Contracts</h1>
          <span className="text-2xl font-bold text-violet-600">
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
