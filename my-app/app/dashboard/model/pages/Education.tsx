"use client"

import type React from "react"
import { useState } from "react"
import { Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"

interface EducationEntry {
  id: string
  schoolName: string
  schoolLocation: string
  degree: string
  fieldOfStudy: string
  fromYear: string
  toYear: string
}

interface EducationEditProps {
  onSave: (educationEntries: EducationEntry[]) => void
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

export default function EducationEdit({ onSave }: EducationEditProps) {
  const [educationEntries, setEducationEntries] = useState<EducationEntry[]>(initialEducationData)

  const handleFieldChange = (id: string, field: keyof EducationEntry, value: string) => {
    setEducationEntries((entries) => entries.map((entry) => (entry.id === id ? { ...entry, [field]: value } : entry)))
  }

  const addEducationEntry = () => {
    const newEntry: EducationEntry = {
      id: Date.now().toString(),
      schoolName: "",
      schoolLocation: "",
      degree: "",
      fieldOfStudy: "",
      fromYear: "",
      toYear: "",
    }
    setEducationEntries([...educationEntries, newEntry])
  }

  const deleteEducationEntry = (id: string) => {
    setEducationEntries((entries) => entries.filter((entry) => entry.id !== id))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(educationEntries)
  }

  return (
    <div className="space-y-6 p-6 bg-white w-full">
      <h2 className="text-2xl font-semibold text-purple-900">Edit Education Information</h2>
      <p className="text-gray-600">
        Update your education experience, including current studies or incomplete degrees.
      </p>
      <form onSubmit={handleSubmit} className="space-y-6">
        {educationEntries.map((entry, index) => (
          <Card key={entry.id}>
            <CardContent className="p-4 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-purple-800">Education {index + 1}</h3>
                <Button type="button" variant="ghost" size="icon" onClick={() => deleteEducationEntry(entry.id)}>
                  <Trash2 className="h-5 w-5 text-red-500" />
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor={`schoolName-${entry.id}`}>School Name *</Label>
                  <Input
                    id={`schoolName-${entry.id}`}
                    placeholder="e.g. University of San Carlos"
                    value={entry.schoolName}
                    onChange={(e) => handleFieldChange(entry.id, "schoolName", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor={`schoolLocation-${entry.id}`}>School Location</Label>
                  <Input
                    id={`schoolLocation-${entry.id}`}
                    placeholder="e.g. Cebu City, Cebu, Philippines"
                    value={entry.schoolLocation}
                    onChange={(e) => handleFieldChange(entry.id, "schoolLocation", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor={`degree-${entry.id}`}>Degree</Label>
                  <Select value={entry.degree} onValueChange={(value) => handleFieldChange(entry.id, "degree", value)}>
                    <SelectTrigger id={`degree-${entry.id}`}>
                      <SelectValue placeholder="Select degree" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Bachelor's">Bachelor's</SelectItem>
                      <SelectItem value="Master's">Master's</SelectItem>
                      <SelectItem value="PhD">PhD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor={`fieldOfStudy-${entry.id}`}>Field of Study</Label>
                  <Input
                    id={`fieldOfStudy-${entry.id}`}
                    placeholder="e.g. Computer Science"
                    value={entry.fieldOfStudy}
                    onChange={(e) => handleFieldChange(entry.id, "fieldOfStudy", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor={`fromYear-${entry.id}`}>From Year</Label>
                  <Input
                    id={`fromYear-${entry.id}`}
                    placeholder="Year"
                    value={entry.fromYear}
                    onChange={(e) => handleFieldChange(entry.id, "fromYear", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor={`toYear-${entry.id}`}>To Year</Label>
                  <Input
                    id={`toYear-${entry.id}`}
                    placeholder="Year"
                    value={entry.toYear}
                    onChange={(e) => handleFieldChange(entry.id, "toYear", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        <Button type="button" variant="outline" onClick={addEducationEntry} className="w-full">
          + Add another Education
        </Button>
        <div className="flex justify-end">
          <Button type="submit" variant="default">
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  )
}

