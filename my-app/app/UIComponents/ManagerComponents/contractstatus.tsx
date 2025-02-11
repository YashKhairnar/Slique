import { useState } from "react";
import { Badge, Search, SlidersHorizontal } from "lucide-react";
import {Input} from "@heroui/input";
import {format} from 'date-fns'

const sampleContract = [
  {
    id: "1",
    modelName: "Jackie Park",
    projectName: "Seeking 30s male and female sub-models for milk",
    amount: 1500000,
    location: "Seoul",
    shootingDate: "January 1, 2025",
    status: "active",
    imageUrl: "/placeholder.svg",
  },
  {
    id: "2",
    modelName: "Eva",
    projectName: "[Dog Toothpaste Expert Concept] Seeking trustw30",
    amount: 2500000,
    location: "Seoul",
    shootingDate: "February 4, 2024",
    status: "ended",
    rating: 5.0,
    imageUrl: "/placeholder.svg",
  },
  {
    id: "3",
    modelName: "Stefan",
    projectName: "Google Play Store Commercial",
    amount: 500000,
    location: "Seoul",
    shootingDate: "October 1, 2024",
    status: "ended",
    rating: 5.0,
    imageUrl: "/placeholder.svg",
  },
  {
    id: "4",
    modelName: "Hendrick",
    projectName: "Direct Model Request",
    amount: 1500000,
    location: "Seoul",
    shootingDate: "November 11, 2024",
    status: "ended",
    rating: 5.0,
    imageUrl: "/placeholder.svg",
  },
];



export default function ContractStatus({
  onViewApplicants,
  onViewContract,
  onViewContractProcess,
  onViewConfirmedApplicants,
  jobs
}) {
  const [currentTab, setCurrentTab] = useState<"all-jobs" | "all-contracts">("all-jobs");
  const [contracts, setContracts] = useState(sampleContract);
  const [jobPosts, setJobPosts] = useState(jobs);
  const [searchTerm, setSearchTerm] = useState("");
  
  const totalValue = contracts.reduce((sum, contract) => sum + contract.amount, 0);
  const activeContracts = contracts.filter((contract) => contract.status === "active").length;
  const pendingContracts = contracts.filter((contract) => contract.status === "ended").length;

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    if (currentTab === "all-jobs") {
      setJobPosts(
        sampleJobPosts.filter((post) =>
          post.title.toLowerCase().includes(value.toLowerCase())
        )
      );
    } else {
      setContracts(
        sampleContracts.filter((contract) =>
          contract.modelName.toLowerCase().includes(value.toLowerCase())
        )
      );
    }
  };


  
  return (
    <div className="p-6 space-y-6">
      <div className="grid gap-4 md:grid-cols-3">

        <div className="flex flex-col justify-between border rounded-lg p-4">
          <div className="flex justify-between space-y-0 pb-2">
            <span className="text-lg font-medium">Total Contract Amount</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-green-500">{totalValue.toLocaleString()} KRW</div>
          </div>
        </div>

        <div className="flex flex-col justify-between border rounded-lg p-4">
          <div className="flex justify-between space-y-0 pb-2">
            <span className="text-lg font-medium">Ongoing Contracts</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-blue-500">{activeContracts}</div>
          </div>
        </div>

        <div className="flex flex-col justify-between border rounded-lg p-4">
          <div className="flex justify-between space-y-0 pb-2">
            <span className="text-lg font-medium">Pending Agreements</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-orange-500">{pendingContracts}</div>
          </div>
        </div>
      </div>

      {/* job and contract posts  */}
      <div className="space-y-4">
        {/* job and contract toggle  */}
        <div className="flex gap-1">
          <button
            className={`px-4 py-2 rounded w-full md:w-auto ${
              currentTab === "all-jobs" ? "bg-black text-white" : "bg-gray-200"
            }`}
            onClick={() => setCurrentTab("all-jobs")}
          >
            All Job Posts
          </button>
          <button
            className={`px-4 py-2 rounded w-full md:w-auto ${
              currentTab === "all-contracts" ? "bg-black text-white" : "bg-gray-200"
            }`}
            onClick={() => setCurrentTab("all-contracts")}
          >
            All Contracts
          </button>
        </div>

        {/* filter and search bar */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">

            <div className="relative flex-1 bg-gray">
              <Search className="absolute left-4 top-3 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder={`Search ${
                  currentTab === "all-jobs" ? "job postings" : "by contract, freelancer, or agency name"
                }`}
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-12 py-3 text-base h-10 w-full border rounded-md"
              />
            </div>
            <button  className="flex items-center">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Filters
            </button>

            <div className="flex items-center gap-2">
                <select className="rounded-md border p-2 text-sm">
                  <option>Start date</option>
                </select>
                <select className="rounded-md border p-2 text-sm">
                  <option>Descending</option>
                </select>
              </div>
            </div>
          </div>

          {currentTab === "all-jobs" ? (
            <div className="space-y-4">
              {jobPosts.map((post) => (
                <div key={post.id} className="flex items-center justify-between border-b py-4">

                  <div>
                    <h3 className="font-medium">{post.title}</h3>
                    <p className="text-sm text-gray-500">Created: {format(new Date(post.createdAt), 'dd/MM/yyyy')}</p>
                  </div>
              
                  <div className="flex justify-evenly items-center gap-10">
                    <div className="flex flex-col items-center gap-4">
                      <button
                        onClick={() => onViewApplicants(post.jobId)}
                        className="font-medium text-blue-600 hover:underline"
                      >
                        {post.applicants.length}
                      </button>
                      <span className="text-sm">Number of applicants</span>
                    </div> {/* Fixed div closing tag */}
                
                    <div className="flex flex-col items-center gap-4">
                      <button
                        onClick={() => onViewConfirmedApplicants(post.id)}
                        className="font-medium text-blue-600 hover:underline"
                      >
                        #hired
                      </button>
                      <span className="text-sm">Hired</span>
                    </div> {/* Fixed div closing tag */}

                    <div className={post.status === "Open" ? "bg-green-300 px-2 text-black rounded-lg" : "bg-gray-100 px-2 text-black rounded-lg"}>
                        {post.status}
                    </div>

                    <button 
                        className="border border-black px-2 py-1 rounded-md"
                        onClick={() => onViewContract(post.jobId)}>
                        See Contract
                    </button>
                  </div>

                </div>

              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {contracts.map((contract) => (
                <div key={contract.id} className="flex gap-4 rounded-lg border p-4">
                  <img
                    src={contract.imageUrl}
                    alt={contract.modelName}
                    className="h-32 w-32 rounded-md object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{contract.modelName}</h3>
                    <p className="text-green-600">KRW {contract.amount.toLocaleString()} Won</p>
                    <p>Shooting Location: {contract.location}</p>
                    <p>Shooting Date: {contract.shootingDate}</p>
                    <h4 className="mt-2">{contract.projectName}</h4>
                    <div className="flex items-center gap-2 mt-2">
                      {/* <Badge variant={contract.status === "active" ? "default" : "secondary"}>
                        {contract.status === "active" ? "Active" : "Ended"}
                      </Badge> */}
                      {contract.rating && (
                        <div className="flex items-center gap-1">
                          {"★".repeat(Math.floor(contract.rating))}
                          <span>{contract.rating.toFixed(1)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                     
                      onClick={() => onViewContractProcess(contract.id)}
                    >
                      See Contract
                    </button>
                    <button >
                      Rehire
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    
  );
}
