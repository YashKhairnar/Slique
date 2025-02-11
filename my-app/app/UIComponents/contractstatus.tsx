import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Input from "@/components/ui/input";
import Badge from "@/components/ui/badge";

interface JobPost {
  id: string;
  jobId: number;
  title: string;
  createdAt: string;
  proposals: {
    total: number;
  };
  hired: number;
  messaged: number;
  status: "active" | "ended";
}

interface Contract {
  id: string;
  modelName: string;
  projectName: string;
  amount: number;
  location: string;
  shootingDate: string;
  status: "active" | "ended";
  rating?: number;
  imageUrl: string;
}

const sampleJobPosts: JobPost[] = [
  {
    id: "1",
    jobId: 1,
    title: "Seeking 30s male and female sub-models for milk",
    createdAt: "October 21, 2024",
    proposals: { total: 15 },
    hired: 1,
    messaged: 0,
    status: "active",
  },
  {
    id: "2",
    jobId: 2,
    title: "[Dog Toothpaste Expert Concept] Seeking trustw30",
    createdAt: "October 21, 2024",
    proposals: { total: 8 },
    hired: 0,
    messaged: 7,
    status: "ended",
  },
  {
    id: "3",
    jobId: 3,
    title: "Google Play Store Commercial",
    createdAt: "October 21, 2024",
    proposals: { total: 25 },
    hired: 1,
    messaged: 0,
    status: "ended",
  },
  {
    id: "4",
    jobId: 4,
    title: "Direct Model Request",
    createdAt: "October 21, 2024",
    proposals: { total: 20 },
    hired: 2,
    messaged: 0,
    status: "ended",
  },  
];

const sampleContracts: Contract[] = [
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

interface ContractStatusProps {
  onViewApplicants: (jobId: number) => void;
  onViewContract: (jobId: number) => void;
  onViewContractProcess: (contractId: string) => void;
  onViewConfirmedApplicants: (jobId: number) => void;
}

export default function ContractStatus({
  onViewApplicants,
  onViewContract,
  onViewContractProcess,
  onViewConfirmedApplicants,
}: ContractStatusProps) {
  const [currentTab, setCurrentTab] = useState<"all-jobs" | "all-contracts">("all-jobs");
  const [contracts, setContracts] = useState<Contract[]>(sampleContracts);
  const [jobPosts, setJobPosts] = useState<JobPost[]>(sampleJobPosts);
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
        <Card className="flex flex-col justify-between">
          <CardHeader className="flex justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Contract Amount</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div className="text-2xl font-bold">{totalValue.toLocaleString()} KRW</div>
          </CardContent>
        </Card>
        <Card className="flex flex-col justify-between">
          <CardHeader className="flex justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ongoing Contracts</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div className="text-2xl font-bold">{activeContracts}</div>
          </CardContent>
        </Card>
        <Card className="flex flex-col justify-between">
          <CardHeader className="flex justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Agreements</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div className="text-2xl font-bold">{pendingContracts}</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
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

        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 ">
              <Search className="absolute left-4 top-3 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder={`Search ${
                  currentTab === "all-jobs" ? "job postings" : "by contract, freelancer, or agency name"
                }`}
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-12 py-3 text-base h-10 w-full border border-gray-300 rounded-md"
              />
            </div>
            <Button variant="outline" size="sm" className="flex-shrink-0">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Filters
            </Button>
            <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 text-muted-foreground">Sort by</span>
                <select className="rounded-md border p-2 text-sm">
                  <option>Start date</option>
                </select>
                <select className="rounded-md border p-2 text-sm">
                  <option>Descending</option>
                </select>
              </div>
              <span className="text-sm text-gray-500 text-muted-foreground">13 total</span>
            </div>
          </div>

          {currentTab === "all-jobs" ? (
            <div className="space-y-4">
              {jobPosts.map((post) => (
                <div key={post.id} className="flex items-center justify-between border-b py-4">
                  <div>
                    <h3 className="font-medium">{post.title}</h3>
                    <p className="text-sm text-gray-500">Created: {post.createdAt}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Button
                      variant="link"
                      onClick={() => onViewApplicants(post.jobId)}
                      className="font-medium text-blue-600 hover:underline"
                    >
                      {post.proposals.total}
                    </Button>
                    <Button
                      variant="link"
                      onClick={() => onViewConfirmedApplicants(post.jobId)}
                      className="font-medium text-blue-600 hover:underline"
                    >
                      {post.hired}
                    </Button>
                    <Badge variant={post.status === "active" ? "default" : "secondary"}>
                      {post.status === "active" ? "Active" : "Ended"}
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onViewContract(post.jobId)}
                    >
                      See Contract
                    </Button>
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
                      <Badge variant={contract.status === "active" ? "default" : "secondary"}>
                        {contract.status === "active" ? "Active" : "Ended"}
                      </Badge>
                      {contract.rating && (
                        <div className="flex items-center gap-1">
                          {"★".repeat(Math.floor(contract.rating))}
                          <span>{contract.rating.toFixed(1)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onViewContractProcess(contract.id)}
                    >
                      See Contract
                    </Button>
                    <Button variant="outline" size="sm">
                      Rehire
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    
  );
}
