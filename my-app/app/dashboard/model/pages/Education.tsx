"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Trash2, Edit, Plus } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

interface EducationEntry {
  id: string
  schoolName: string
  schoolLocation: string
  degree: string
  fieldOfStudy: string
  fromYear: string
  toYear: string
}

const initialEducationData: EducationEntry[] = [
  {
    id: "1",
    schoolName: "University of San Carlos",
    schoolLocation: "Cebu City, Cebu, Philippines",
    degree: "Bachelor's",
    fieldOfStudy: "Computer Science",
    fromYear: "2015",
    toYear: "2019",
  },
  {
    id: "2",
    schoolName: "Cebu Institute of Technology",
    schoolLocation: "Cebu City, Cebu, Philippines",
    degree: "Master's",
    fieldOfStudy: "Information Technology",
    fromYear: "2020",
    toYear: "2022",
  },
]

export default function EducationEdit() {
  const [isEditing, setIsEditing] = useState(false)
  const [educationEntries, setEducationEntries] = useState<EducationEntry[]>(initialEducationData)
  const [editingEntry, setEditingEntry] = useState<EducationEntry | null>(null)

  useEffect(() => {
    const savedEntries = localStorage.getItem("educationEntries")
    if (savedEntries) {
      setEducationEntries(JSON.parse(savedEntries))
    }
  }, [])

  const handleSave = () => {
    localStorage.setItem("educationEntries", JSON.stringify(educationEntries))
    setIsEditing(false)
  }

  const handleFieldChange = (id: string, field: keyof EducationEntry, value: string) => {
    setEducationEntries((entries) => entries.map((entry) => (entry.id === id ? { ...entry, [field]: value } : entry)))
  }

  const addEducationEntry = (newEntry: Omit<EducationEntry, "id">) => {
    const entry: EducationEntry = {
      ...newEntry,
      id: Date.now().toString(),
    }
    setEducationEntries([...educationEntries, entry])
  }

  const deleteEducationEntry = (id: string) => {
    setEducationEntries((entries) => entries.filter((entry) => entry.id !== id))
  }

  const EducationEntryForm = ({
    entry,
    onSave,
    onCancel,
  }: { entry: EducationEntry | null; onSave: (entry: EducationEntry) => void; onCancel: () => void }) => {
    const [formData, setFormData] = useState<EducationEntry>(
      entry || {
        id: "",
        schoolName: "",
        schoolLocation: "",
        degree: "",
        fieldOfStudy: "",
        fromYear: "",
        toYear: "",
      },
    )

    const handleChange = (field: keyof EducationEntry, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }))
    }

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      onSave(formData)
    }

    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="schoolName">School Name *</Label>
          <Input
            id="schoolName"
            value={formData.schoolName}
            onChange={(e) => handleChange("schoolName", e.target.value)}
            placeholder="e.g. University of San Carlos"
            required
          />
        </div>
        <div>
          <Label htmlFor="schoolLocation">School Location</Label>
          <Input
            id="schoolLocation"
            value={formData.schoolLocation}
            onChange={(e) => handleChange("schoolLocation", e.target.value)}
            placeholder="e.g. Cebu City, Cebu, Philippines"
          />
        </div>
        <div>
          <Label htmlFor="degree">Degree</Label>
          <Select value={formData.degree} onValueChange={(value) => handleChange("degree", value)}>
            <SelectTrigger id="degree">
              <SelectValue placeholder="Select degree" />
            </SelectTrigger>
            <SelectContent className="bg-white shadow-lg rounded-md">
              <SelectItem value="Bachelor's">Bachelor's</SelectItem>
              <SelectItem value="Master's">Master's</SelectItem>
              <SelectItem value="PhD">PhD</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="fieldOfStudy">Field of Study</Label>
          <Input
            id="fieldOfStudy"
            value={formData.fieldOfStudy}
            onChange={(e) => handleChange("fieldOfStudy", e.target.value)}
            placeholder="e.g. Computer Science"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="fromYear">From Year</Label>
            <Input
              id="fromYear"
              value={formData.fromYear}
              onChange={(e) => handleChange("fromYear", e.target.value)}
              placeholder="Year"
            />
          </div>
          <div>
            <Label htmlFor="toYear">To Year</Label>
            <Input
              id="toYear"
              value={formData.toYear}
              onChange={(e) => handleChange("toYear", e.target.value)}
              placeholder="Year"
            />
          </div>
        </div>
        <div className="flex justify-end space-x-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit"className="bg-black text-white hover:bg-[#343231]">Save Changes</Button>
        </div>
      </form>
    )
  }

  if (!isEditing) {
    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl font-semibold text-purple-900">Education Information</h2>
            <Button variant="ghost" onClick={() => setIsEditing(true)}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Education
            </Button>
          </div>

          {educationEntries.map((entry) => (
            <Card key={entry.id} className="mb-4">
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2">{entry.schoolName}</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label className="text-gray-500">Location</Label>
                    <p>{entry.schoolLocation || "Not specified"}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500">Degree</Label>
                    <p>{entry.degree || "Not specified"}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500">Field of Study</Label>
                    <p>{entry.fieldOfStudy || "Not specified"}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500">Period</Label>
                    <p>
                      {entry.fromYear} - {entry.toYear}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-purple-900">Edit Education Information</h2>
          <Button variant="ghost" onClick={() => setIsEditing(false)}>
            Cancel
          </Button>
        </div>

        {educationEntries.map((entry) => (
          <Card key={entry.id} className="mb-4">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-semibold text-lg">{entry.schoolName}</h3>
                <div className="flex space-x-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit Education Entry</DialogTitle>
                      </DialogHeader>
                      <EducationEntryForm
                        entry={entry}
                        onSave={(updatedEntry) => {
                          setEducationEntries((entries) =>
                            entries.map((e) => (e.id === updatedEntry.id ? updatedEntry : e)),
                          )
                          handleSave()
                        }}
                        onCancel={() => {}}
                      />
                    </DialogContent>
                  </Dialog>
                  <Button variant="ghost" size="sm" onClick={() => deleteEducationEntry(entry.id)}>
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="text-gray-500">Location</Label>
                  <p>{entry.schoolLocation || "Not specified"}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Degree</Label>
                  <p>{entry.degree || "Not specified"}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Field of Study</Label>
                  <p>{entry.fieldOfStudy || "Not specified"}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Period</Label>
                  <p>
                    {entry.fromYear} - {entry.toYear}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full mt-4 bg-black text-white hover:bg-[#343231]">
              <Plus className="h-4 w-4 mr-2" />
              Add New Education Entry
            </Button>
          </DialogTrigger>
          <DialogContent >
            <DialogHeader >
              <DialogTitle>Add New Education Entry</DialogTitle>
            </DialogHeader>
            <EducationEntryForm
              entry={null}
              onSave={(newEntry) => {
                addEducationEntry(newEntry)
                handleSave()
              }}
              onCancel={() => {}}
            />
          </DialogContent>
        </Dialog>

        <Button onClick={handleSave} className="mt-6 bg-black text-white hover:bg-[#343231]">
          Save All Changes
        </Button>
      </CardContent>
    </Card>
  )
}

