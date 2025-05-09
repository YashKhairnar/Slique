"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Calendar, Edit } from "lucide-react"
import type React from "react"

interface ModelAgencyInfo {
  hasAgency: string
  agencyName: string
  contractStartDate: string
  contractEndDate: string
  exclusiveContract: string
  agencyLocation: string
  agencyContactPerson: string
  agencyContactEmail: string
  agencyContactPhone: string
  modelType: string
  specialties: string
  portfolioUrl: string
}

const initialAgencyInfo: ModelAgencyInfo = {
  hasAgency: "yes",
  agencyName: "Elite Model Management",
  contractStartDate: "2023-01-01",
  contractEndDate: "2024-01-01",
  exclusiveContract: "yes",
  agencyLocation: "Seoul, South Korea",
  agencyContactPerson: "John Smith",
  agencyContactEmail: "john.smith@elitemodel.com",
  agencyContactPhone: "+82 10-1234-5678",
  modelType: "fashion",
  specialties: "Runway, Editorial, Commercial",
  portfolioUrl: "https://portfolio.elitemodel.com/model123",
}

export default function ModelAgencyEdit() {
  const [isEditing, setIsEditing] = useState(false)
  const [agencyInfo, setAgencyInfo] = useState<ModelAgencyInfo>(initialAgencyInfo)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setAgencyInfo((prev) => ({ ...prev, [name]: value }))
  }

  const handleRadioChange = (name: string) => (value: string) => {
    setAgencyInfo((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string) => (value: string) => {
    setAgencyInfo((prev) => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    setIsEditing(false)
    // Here you would typically save the data to your backend
    console.log("Saving:", agencyInfo)
  }

  if (!isEditing) {
    return (
      <Card className="border-none shadow-xl bg-white w-full max-w-4xl mx-auto">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-xl font-semibold text-purple-900">Agency Information</h2>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Calendar className="h-4 w-4" />
                Contract Period: {agencyInfo.contractStartDate} to {agencyInfo.contractEndDate}
              </div>
            </div>
            <Button variant="ghost" onClick={() => setIsEditing(true)}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Details
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-6">
            <div className="space-y-2">
              <Label className="text-gray-500">Agency Status</Label>
              <p className="font-medium">
                {agencyInfo.hasAgency === "yes" ? "Currently Represented" : "Not Represented"}
              </p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Agency Name</Label>
              <p className="font-medium">{agencyInfo.agencyName}</p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Contract Type</Label>
              <p className="font-medium">{agencyInfo.exclusiveContract === "yes" ? "Exclusive" : "Non-exclusive"}</p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Location</Label>
              <p className="font-medium">{agencyInfo.agencyLocation}</p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Contact Person</Label>
              <p className="font-medium">{agencyInfo.agencyContactPerson}</p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Contact Email</Label>
              <p className="font-medium">{agencyInfo.agencyContactEmail}</p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Contact Phone</Label>
              <p className="font-medium">{agencyInfo.agencyContactPhone}</p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Model Type</Label>
              <p className="font-medium capitalize">{agencyInfo.modelType}</p>
            </div>

            <div className="col-span-2 space-y-2">
              <Label className="text-gray-500">Specialties</Label>
              <p className="font-medium">{agencyInfo.specialties}</p>
            </div>

            <div className="col-span-2 space-y-2">
              <Label className="text-gray-500">Portfolio URL</Label>
              <p className="font-medium text-purple-600 hover:underline">
                <a href={agencyInfo.portfolioUrl} target="_blank" rel="noopener noreferrer">
                  {agencyInfo.portfolioUrl}
                </a>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-none shadow-xl bg-white w-full max-w-4xl mx-auto">
      <CardContent className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-purple-900">Edit Agency Information</h2>
          <Button variant="ghost" onClick={() => setIsEditing(false)}>
            Cancel
          </Button>
        </div>

        <div>
          <Label className="text-sm font-medium text-gray-700">Do you currently have an agency?</Label>
          <RadioGroup
            value={agencyInfo.hasAgency}
            onValueChange={handleRadioChange("hasAgency")}
            className="flex gap-4 mt-2"
          >
            <Label className="flex items-center gap-2">
              <RadioGroupItem value="yes" /> Yes
            </Label>
            <Label className="flex items-center gap-2">
              <RadioGroupItem value="no" /> No
            </Label>
          </RadioGroup>
        </div>

        <Input
          name="agencyName"
          placeholder="Enter agency name"
          className="border-gray-200"
          disabled={agencyInfo.hasAgency === "no"}
          value={agencyInfo.agencyName}
          onChange={handleInputChange}
        />

        <div className="grid grid-cols-2 gap-4">
          {" "}
          {/* Changed to grid-cols-2 */}
          <div>
            <Label>Contract Start Date</Label>
            <Input
              name="contractStartDate"
              type="date"
              placeholder="Enter your start date"
              className="border-gray-200"
              value={agencyInfo.contractStartDate}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <Label>Contract End Date</Label>
            <Input
              name="contractEndDate"
              type="date"
              placeholder="Enter your end date"
              className="border-gray-200"
              value={agencyInfo.contractEndDate}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div>
          <Label className="text-sm font-medium text-gray-700">Is this an exclusive contract?</Label>
          <RadioGroup
            value={agencyInfo.exclusiveContract}
            onValueChange={handleRadioChange("exclusiveContract")}
            className="flex gap-4 mt-2"
          >
            <Label className="flex items-center gap-2">
              <RadioGroupItem value="yes" /> Yes
            </Label>
            <Label className="flex items-center gap-2">
              <RadioGroupItem value="no" /> No
            </Label>
          </RadioGroup>
        </div>

        <Input
          name="agencyLocation"
          placeholder="Agency Location"
          className="border-gray-200"
          value={agencyInfo.agencyLocation}
          onChange={handleInputChange}
        />

        <Input
          name="agencyContactPerson"
          placeholder="Agency Contact Person"
          className="border-gray-200"
          value={agencyInfo.agencyContactPerson}
          onChange={handleInputChange}
        />

        <Input
          name="agencyContactEmail"
          type="email"
          placeholder="Agency Contact Email"
          className="border-gray-200"
          value={agencyInfo.agencyContactEmail}
          onChange={handleInputChange}
        />

        <Input
          name="agencyContactPhone"
          placeholder="Agency Contact Phone"
          className="border-gray-200"
          value={agencyInfo.agencyContactPhone}
          onChange={handleInputChange}
        />

        <div>
          <Label>Model Type</Label>
          <Select onValueChange={handleSelectChange("modelType")} value={agencyInfo.modelType}>
            <SelectTrigger>
              <SelectValue placeholder="Select model type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fashion">Fashion</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
              <SelectItem value="fitness">Fitness</SelectItem>
              <SelectItem value="parts">Parts</SelectItem>
              <SelectItem value="promotional">Promotional</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label>Specialties</Label>
          <Textarea
            name="specialties"
            placeholder="Enter your modeling specialties"
            className="border-gray-200"
            value={agencyInfo.specialties}
            onChange={handleInputChange}
          />
        </div>

        <div>
          <Label>Portfolio URL</Label>
          <Input
            name="portfolioUrl"
            placeholder="Enter your portfolio URL"
            className="border-gray-200"
            value={agencyInfo.portfolioUrl}
            onChange={handleInputChange}
          />
        </div>

        <div>
          <Label>Upload Contract (PDF)</Label>
          <Button variant="outline" className="flex items-center gap-2">
            <Upload className="h-4 w-4" /> Choose File
          </Button>
        </div>

        <Button onClick={handleSave} className="w-full bg-purple-600 hover:bg-purple-700 text-white">
          Save Changes
        </Button>
      </CardContent>
    </Card>
  )
}

