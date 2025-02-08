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

interface Experience {
  id: number
  year: string
  title: string
  type: string
  role: string
  company: string
  location: string
}

export default function EntertainmentExperience() {
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null)

  useEffect(() => {
    const savedExperiences = JSON.parse(localStorage.getItem("entertainmentExperiences") || "[]")
    setExperiences(savedExperiences.length > 0 ? savedExperiences : [])
  }, [])

  const handleInputChange = (id: number, field: keyof Experience, value: string) => {
    setExperiences((prev) => prev.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)))
  }

  const addExperience = (newExperience: Omit<Experience, "id">) => {
    const newId = experiences.length > 0 ? Math.max(...experiences.map((exp) => exp.id)) + 1 : 1
    setExperiences([...experiences, { ...newExperience, id: newId }])
  }

  const removeExperience = (id: number) => {
    setExperiences((prev) => prev.filter((exp) => exp.id !== id))
  }

  const handleSave = () => {
    localStorage.setItem("entertainmentExperiences", JSON.stringify(experiences))
  }

  const ExperienceForm = ({
    experience,
    onSave,
    onCancel,
  }: { experience: Experience | null; onSave: (exp: Experience) => void; onCancel: () => void }) => {
    const [formData, setFormData] = useState<Experience>(
      experience || { id: 0, year: "", title: "", type: "", role: "", company: "", location: "" },
    )

    const handleChange = (field: keyof Experience, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }))
    }

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      onSave(formData)
    }

    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="title">Filming Title *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => handleChange("title", e.target.value)}
            placeholder="e.g. Squid Game"
            required
          />
        </div>
        <div>
          <Label htmlFor="type">Content Type *</Label>
          <Input
            id="type"
            value={formData.type}
            onChange={(e) => handleChange("type", e.target.value)}
            placeholder="e.g. Drama, Movie, Entertainment"
            required
          />
        </div>
        <div>
          <Label htmlFor="role">Role</Label>
          <Input
            id="role"
            value={formData.role}
            onChange={(e) => handleChange("role", e.target.value)}
            placeholder="e.g. Lead, Supporting, Minor Role"
          />
        </div>
        <div>
          <Label htmlFor="year">Filming Year *</Label>
          <Select value={formData.year} onValueChange={(value) => handleChange("year", value)}>
  <SelectTrigger>
    <SelectValue placeholder="Select year" />
  </SelectTrigger>
  <SelectContent className="bg-white shadow-lg rounded-md">
    {Array.from({ length: 50 }, (_, i) => new Date().getFullYear() - i).map((year) => (
      <SelectItem key={year} value={year.toString()}>
        {year}
      </SelectItem>
    ))}
  </SelectContent>
</Select>

        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            value={formData.company}
            onChange={(e) => handleChange("company", e.target.value)}
            placeholder="e.g. Netflix"
          />
        </div>
        <div>
          <Label htmlFor="location">Filming Location</Label>
          <Input
            id="location"
            value={formData.location}
            onChange={(e) => handleChange("location", e.target.value)}
            placeholder="e.g. Seoul, South Korea"
          />
        </div>
        <div className="flex justify-end space-x-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    )
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-semibold text-purple-900">Entertainment Experience</h2>
          <Dialog>
            <DialogTrigger asChild>
            <Button className="bg-black text-white hover:bg-[rgb(52,50,49)]">
                <Plus className="h-4 w-4 mr-2" />
                Add New Experience
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Entertainment Experience</DialogTitle>
              </DialogHeader>
              <ExperienceForm
                experience={null}
                onSave={(newExp) => {
                  addExperience(newExp)
                  handleSave()
                }}
                onCancel={() => {}}
              />
            </DialogContent>
          </Dialog>
        </div>

        {experiences.map((exp) => (
          <Card key={exp.id} className="mb-4">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-semibold">{exp.title || `Experience ${exp.id}`}</h3>
                <div className="flex space-x-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit Entertainment Experience</DialogTitle>
                      </DialogHeader>
                      <ExperienceForm
                        experience={exp}
                        onSave={(updatedExp) => {
                          setExperiences(experiences.map((e) => (e.id === updatedExp.id ? updatedExp : e)))
                          handleSave()
                        }}
                        onCancel={() => {}}
                      />
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      removeExperience(exp.id)
                      handleSave()
                    }}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="text-gray-500">Content Type</Label>
                  <p>{exp.type || "Not specified"}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Role</Label>
                  <p>{exp.role || "Not specified"}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Filming Year</Label>
                  <p>{exp.year || "Not specified"}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Company</Label>
                  <p>{exp.company || "Not specified"}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Filming Location</Label>
                  <p>{exp.location || "Not specified"}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {experiences.length > 0 && (
          <Button onClick={handleSave} className="mt-4">
            Save Changes
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

