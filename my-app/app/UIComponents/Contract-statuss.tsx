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
  requestDetails: {
    expectedShootingDate: string;
    shootingTime: string;
    shootingType: string;
    usagePeriod: string;
  };
  customerReview?: string;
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
    customerReview: '4.5/5',
    requestDetails:{
      expectedShootingDate: "2025/01/01",
      shootingTime: "5 hours",
      shootingType: "Video",
      usagePeriod: "6 months"
    }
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
    customerReview: '5/5',
    requestDetails:{
      expectedShootingDate: "2024/02/04",
      shootingTime: "9 hours",
      shootingType: "Photo",
      usagePeriod: "3 months"
    }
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
    customerReview: '4.8/5',
    requestDetails:{
      expectedShootingDate: "2024/07/08",
      shootingTime: "7 hours",
      shootingType: "Video",
      usagePeriod: "3 months"
    }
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
    customerReview: '4/5',
    requestDetails:{
      expectedShootingDate: "2024/05/017",
      shootingTime: "5 hours",
      shootingType: "Photo",
      usagePeriod: "6 months"
    }
  },
];

interface ContractStatusProps {
  onViewApplicants: (jobId: string) => void;
  onViewContract: (jobId: string) => void;
  onViewContractProcess: (contractId: string) => void;
  onViewConfirmedApplicants: (jobId: number) => void;
  onMoveToContractProcess: (contractId: string) => void;
}

export default function ContractStatus({
  onViewApplicants,
  onViewContract,
  onViewContractProcess,
  onViewConfirmedApplicants,
  onMoveToContractProcess
}: ContractStatusProps) {
  const [currentTab, setCurrentTab] = useState<"all-jobs" | "all-contracts">("all-jobs");
  const [contracts, setContracts] = useState<Contract[]>(sampleContracts);
  const [jobPosts, setJobPosts] = useState<JobPost[]>(sampleJobPosts);
  const totalValue = contracts.reduce((sum, contract) => sum + contract.amount, 0);
  const activeContracts = contracts.filter(contract => contract.status === 'active').length;
  const pendingContracts = contracts.filter(contract => contract.status === 'ended').length;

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
            Applied Jobs
          </button>
          <button
            className={`px-4 py-2 rounded w-full md:w-auto ${
              currentTab === "all-contracts" ? "bg-black text-white" : "bg-gray-200"
            }`}
            onClick={() => setCurrentTab("all-contracts")}
          >
            Company Requests
          </button>
        </div>

          {currentTab === "all-jobs" ? (
            <>
             <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search job postings" className="pl-12 py-3 text-base h-10 w-full border border-gray-300 rounded-md"
                id={""} name={""} />
              </div>
              <Button variant="outline" size="sm">
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                Filters
              </Button>
            </div>

            <div className="space-y-4">
  {jobPosts.map((post) => (
    <div key={post.id} className="flex items-center justify-between border-b py-4">
      <div className="space-y-1">
        <h3 className="font-medium">{post.title}</h3>
        <p className="text-sm text-gray-500">Created: {post.createdAt}</p>
      </div>
      <div className="flex items-center gap-8">
        <div className="text-center">
          <div className="text-sm text-gray-500">Hired</div>
        </div>
        <Badge variant={post.status === 'active' ? 'default' : 'secondary'} className="min-w-20 text-center rounded-full">
          {post.status === 'active' ? 'Active' : 'Ended'}
        </Badge>
        <Button className="hover:bg-gray-100" variant="outline" size="sm" onClick={() => onMoveToContractProcess(post.jobId)}>
          See contract
        </Button>
      </div>
    </div>
  ))}
</div>
</>
):(
  <div className="space-y-4">
    <div className="flex items-center justify-between gap-4">
      <div className="relative flex-1">
        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by contract, freelancer, or agency name" className="pl-12 py-3 text-base h-10 w-full border border-gray-300 rounded-md" id={""} name={""} />
      </div>
      <Button variant="outline" size="sm">
        <SlidersHorizontal className="mr-2 h-4 w-4" />
        Filters
      </Button>
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Sort by</span>
        <select className="rounded-md border p-2 text-sm">
          <option>Start date</option>
        </select>
        <select className="rounded-md border p-2 text-sm">
          <option>Descending</option>
        </select>
      </div>
      <span className="text-sm text-muted-foreground">13 total</span>
    </div>

    {currentTab === 'all-contracts' && (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="px-4 py-2 text-left">Company Name</th>
                <th className="px-4 py-2 text-left">Customer Review</th>
                <th className="px-4 py-2 text-left">Expected Shooting Date</th>
                <th className="px-4 py-2 text-left">Shooting Time</th>
                <th className="px-4 py-2 text-left">Shooting Type</th>
                <th className="px-4 py-2 text-left">Usage Period</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {contracts.map((contract) => (
                <tr key={contract.id} className="border-b">
                  <td className="px-4 py-2">{contract.modelName}</td>
                  <td className="px-4 py-2">{contract.customerReview || 'N/A'}</td>
                  <td className="px-4 py-2">{contract.requestDetails.expectedShootingDate}</td>
                  <td className="px-4 py-2">{contract.requestDetails.shootingTime}</td>
                  <td className="px-4 py-2">{contract.requestDetails.shootingType}</td>
                  <td className="px-4 py-2">{contract.requestDetails.usagePeriod}</td>
                  <td className="px-4 py-2">
                    <Badge variant={contract.status === 'active' ? 'default' : 'secondary'} className="min-w-20 text-center rounded-full">
                      {contract.status === 'active' ? 'Active' : 'Ended'}
                    </Badge>
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex gap-2">
                      <Button
                       className="hover:bg-gray-100"
                        variant="outline" 
                        size="sm"
                        onClick={() => onMoveToContractProcess(contract.id)}
                      >
                        See contract
                      </Button>
                      <Button className="hover:bg-gray-100" variant="outline" size="sm">
                        Rehire
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )}
  </div>
)}
  </div>
  </div>
  
)}


          
            