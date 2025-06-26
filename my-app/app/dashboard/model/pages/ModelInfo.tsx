"use client"

import type React from "react"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Edit } from "lucide-react"

interface ModelInfo {
  hairColor: string
  eyeColor: string
  height: string
  bust: string
  waist: string
  hips: string
  topSize: string
  bottomSize: string
  shoeSize: string
  hasTattoos: boolean
  tattooDescription: string
}

const hairColors = [
  { name: "Black", color: "bg-black" },
  { name: "Brown", color: "bg-amber-800" },
  { name: "Blonde", color: "bg-yellow-300" },
  { name: "Dark Blonde", color: "bg-amber-200" },
  { name: "Platinum", color: "bg-gray-200" },
  { name: "Red", color: "bg-red-500" },
  { name: "Blue", color: "bg-blue-500" },
  { name: "Grey", color: "bg-gray-500" },
  { name: "Bold", color: "bg-pink-200" },
]

const eyeColors = [
  { name: "Black", color: "bg-black" },
  { name: "Brown", color: "bg-amber-800" },
  { name: "Grey", color: "bg-gray-400" },
  { name: "Hazel", color: "bg-amber-600" },
  { name: "Green", color: "bg-green-600" },
  { name: "Blue", color: "bg-blue-500" },
]

const initialModelInfo: ModelInfo = {
  hairColor: "Brown",
  eyeColor: "Blue",
  height: "175",
  bust: "34",
  waist: "26",
  hips: "36",
  topSize: "36",
  bottomSize: "38",
  shoeSize: "250",
  hasTattoos: true,
  tattooDescription: "Small butterfly on left ankle",
}

export default function ModelInfoEdit() {
  const [isEditing, setIsEditing] = useState(false)
  const [modelInfo, setModelInfo] = useState<ModelInfo>(initialModelInfo)
  const [hasChanges, setHasChanges] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    const newValue = type === "radio" ? value === "yes" : value
    setModelInfo((prev) => ({ ...prev, [name]: newValue }))
    setHasChanges(true)
  }

  const handleColorSelect = (type: "hairColor" | "eyeColor", color: string) => {
    setModelInfo((prev) => ({ ...prev, [type]: color }))
    setHasChanges(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Saving changes:", modelInfo)
    setHasChanges(false)
    setIsEditing(false)
  }

  const handleReset = () => {
    setModelInfo(initialModelInfo)
    setHasChanges(false)
  }

  if (!isEditing) {
    return (
      <Card className="border-none shadow-xl bg-white w-full max-w-4xl mx-auto">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-xl font-semibold text-purple-900">Model Information</h2>
            <Button variant="ghost" onClick={() => setIsEditing(true)}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Details
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-6">
            <div className="space-y-2">
              <Label className="text-gray-500">Hair Color</Label>
              <div
                className={`h-8 w-8 rounded-full ${hairColors.find((c) => c.name === modelInfo.hairColor)?.color}`}
              />
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Eye Color</Label>
              <div className={`h-8 w-8 rounded-full ${eyeColors.find((c) => c.name === modelInfo.eyeColor)?.color}`} />
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Height</Label>
              <p className="font-medium">{modelInfo.height} cm</p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Bust</Label>
              <p className="font-medium">{modelInfo.bust} inch</p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Waist</Label>
              <p className="font-medium">{modelInfo.waist} inch</p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Hips</Label>
              <p className="font-medium">{modelInfo.hips} inch</p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Top Size</Label>
              <p className="font-medium">{modelInfo.topSize} cm</p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Bottom Size</Label>
              <p className="font-medium">{modelInfo.bottomSize} cm</p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Shoe Size</Label>
              <p className="font-medium">{modelInfo.shoeSize} mm</p>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-500">Tattoos</Label>
              <p className="font-medium">{modelInfo.hasTattoos ? "Yes" : "No"}</p>
            </div>

            {modelInfo.hasTattoos && (
              <div className="col-span-2 space-y-2">
                <Label className="text-gray-500">Tattoo Description</Label>
                <p className="font-medium">{modelInfo.tattooDescription}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-none shadow-xl bg-white w-full max-w-4xl mx-auto">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-purple-900">Edit Model Information</h2>
            <Button variant="ghost" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
          </div>

          {/* Hair Color Selection */}
          <div>
            <Label className="mb-2 block text-sm font-medium text-gray-700">Hair Color</Label>
            <div className="flex flex-wrap gap-4">
              {hairColors.map(({ name, color }) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => handleColorSelect("hairColor", name)}
                  className={`h-8 w-8 rounded-full ${color} ${
                    modelInfo.hairColor === name ? "ring-2 ring-offset-2 ring-blue-500" : ""
                  }`}
                >
                  <span className="sr-only">{name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Eye Color Selection */}
          <div>
            <Label className="mb-2 block text-sm font-medium text-gray-700">Eye Color</Label>
            <div className="flex flex-wrap gap-4">
              {eyeColors.map(({ name, color }) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => handleColorSelect("eyeColor", name)}
                  className={`h-8 w-8 rounded-full ${color} ${
                    modelInfo.eyeColor === name ? "ring-2 ring-offset-2 ring-blue-500" : ""
                  }`}
                >
                  <span className="sr-only">{name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Measurements Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="height">Height</Label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <Input type="number" name="height" id="height" value={modelInfo.height} onChange={handleInputChange} />
                <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
                  cm
                </span>
              </div>
            </div>

            <div>
              <Label htmlFor="bust">Bust</Label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <Input type="number" name="bust" id="bust" value={modelInfo.bust} onChange={handleInputChange} />
                <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
                  inch
                </span>
              </div>
            </div>

            <div>
              <Label htmlFor="waist">Waist</Label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <Input type="number" name="waist" id="waist" value={modelInfo.waist} onChange={handleInputChange} />
                <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
                  inch
                </span>
              </div>
            </div>

            <div>
              <Label htmlFor="hips">Hips</Label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <Input type="number" name="hips" id="hips" value={modelInfo.hips} onChange={handleInputChange} />
                <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
                  inch
                </span>
              </div>
            </div>

            <div>
              <Label htmlFor="topSize">Top Size</Label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <Input
                  type="number"
                  name="topSize"
                  id="topSize"
                  value={modelInfo.topSize}
                  onChange={handleInputChange}
                />
                <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
                  cm
                </span>
              </div>
            </div>

            <div>
              <Label htmlFor="bottomSize">Bottom Size</Label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <Input
                  type="number"
                  name="bottomSize"
                  id="bottomSize"
                  value={modelInfo.bottomSize}
                  onChange={handleInputChange}
                />
                <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
                  cm
                </span>
              </div>
            </div>

            <div>
              <Label htmlFor="shoeSize">Shoe Size</Label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <Input
                  type="number"
                  name="shoeSize"
                  id="shoeSize"
                  value={modelInfo.shoeSize}
                  onChange={handleInputChange}
                />
                <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
                  mm
                </span>
              </div>
            </div>
          </div>

          {/* Tattoos Section */}
          <div className="space-y-4">
            <Label>Do you have Tattoos?</Label>
            <RadioGroup
              value={modelInfo.hasTattoos ? "yes" : "no"}
              onValueChange={(value) =>
                handleInputChange({
                  target: { name: "hasTattoos", value, type: "radio" },
                } as React.ChangeEvent<HTMLInputElement>)
              }
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="yes" id="yes" />
                <Label htmlFor="yes">Yes</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="no" id="no" />
                <Label htmlFor="no">No</Label>
              </div>
            </RadioGroup>

            {modelInfo.hasTattoos && (
              <div className="mt-4">
                <Label htmlFor="tattooDescription">Tattoo Description</Label>
                <Textarea
                  id="tattooDescription"
                  name="tattooDescription"
                  rows={4}
                  value={modelInfo.tattooDescription}
                  onChange={handleInputChange}
                  placeholder="Please describe your tattoos (location, size, design, etc.)"
                />
              </div>
            )}
          </div>

          <div className="flex justify-between">
            <Button type="button" variant="outline" onClick={handleReset}>
              Reset Changes
            </Button>
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

