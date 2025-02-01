"use client"

import type React from "react"
import { useState } from "react"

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

export default function ModelEditForm() {
  // In a real application, this would be populated with existing data
  const [modelInfo, setModelInfo] = useState<ModelInfo>({
    hairColor: "Black",
    eyeColor: "Brown",
    height: "",
    bust: "",
    waist: "",
    hips: "",
    topSize: "",
    bottomSize: "",
    shoeSize: "",
    hasTattoos: false,
    tattooDescription: "",
  })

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
    // Handle form submission here
    console.log("Saving changes:", modelInfo)
    setHasChanges(false)
  }

  const handleReset = () => {
    // In a real application, this would reset to the original data
    setModelInfo({
      hairColor: "Black",
      eyeColor: "Brown",
      height: "",
      bust: "",
      waist: "",
      hips: "",
      topSize: "",
      bottomSize: "",
      shoeSize: "",
      hasTattoos: false,
      tattooDescription: "",
    })
    setHasChanges(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 rounded-lg bg-white p-6 shadow">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Edit Model Information</h1>
        {hasChanges && (
          <div className="flex gap-4">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-md bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
            >
              Reset Changes
            </button>
            <button
              type="submit"
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Hair Color Selection */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">Hair Color</label>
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
        <label className="mb-2 block text-sm font-medium text-gray-700">Eye Color</label>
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
          <label htmlFor="height" className="block text-sm font-medium text-gray-700">
            Height
          </label>
          <div className="mt-1 flex rounded-md shadow-sm">
            <input
              type="number"
              name="height"
              id="height"
              value={modelInfo.height}
              onChange={handleInputChange}
              className="block w-full rounded-l-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
            <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
              cm
            </span>
          </div>
        </div>

        <div>
          <label htmlFor="bust" className="block text-sm font-medium text-gray-700">
            Bust
          </label>
          <div className="mt-1 flex rounded-md shadow-sm">
            <input
              type="number"
              name="bust"
              id="bust"
              value={modelInfo.bust}
              onChange={handleInputChange}
              className="block w-full rounded-l-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
            <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
              inch
            </span>
          </div>
        </div>

        <div>
          <label htmlFor="waist" className="block text-sm font-medium text-gray-700">
            Waist
          </label>
          <div className="mt-1 flex rounded-md shadow-sm">
            <input
              type="number"
              name="waist"
              id="waist"
              value={modelInfo.waist}
              onChange={handleInputChange}
              className="block w-full rounded-l-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
            <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
              inch
            </span>
          </div>
        </div>

        <div>
          <label htmlFor="hips" className="block text-sm font-medium text-gray-700">
            Hips
          </label>
          <div className="mt-1 flex rounded-md shadow-sm">
            <input
              type="number"
              name="hips"
              id="hips"
              value={modelInfo.hips}
              onChange={handleInputChange}
              className="block w-full rounded-l-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
            <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
              inch
            </span>
          </div>
        </div>

        <div>
          <label htmlFor="topSize" className="block text-sm font-medium text-gray-700">
            Top Size
          </label>
          <div className="mt-1 flex rounded-md shadow-sm">
            <input
              type="number"
              name="topSize"
              id="topSize"
              value={modelInfo.topSize}
              onChange={handleInputChange}
              className="block w-full rounded-l-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
            <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
              cm
            </span>
          </div>
        </div>

        <div>
          <label htmlFor="bottomSize" className="block text-sm font-medium text-gray-700">
            Bottom Size
          </label>
          <div className="mt-1 flex rounded-md shadow-sm">
            <input
              type="number"
              name="bottomSize"
              id="bottomSize"
              value={modelInfo.bottomSize}
              onChange={handleInputChange}
              className="block w-full rounded-l-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
            <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
              cm
            </span>
          </div>
        </div>

        <div>
          <label htmlFor="shoeSize" className="block text-sm font-medium text-gray-700">
            Shoe Size
          </label>
          <div className="mt-1 flex rounded-md shadow-sm">
            <input
              type="number"
              name="shoeSize"
              id="shoeSize"
              value={modelInfo.shoeSize}
              onChange={handleInputChange}
              className="block w-full rounded-l-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
            <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-gray-500 sm:text-sm">
              mm
            </span>
          </div>
        </div>
      </div>

      {/* Tattoos Section */}
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-700">Do you have Tattoos?</label>
        <div className="flex gap-4">
          <div className="flex items-center">
            <input
              type="radio"
              name="hasTattoos"
              value="yes"
              checked={modelInfo.hasTattoos}
              onChange={handleInputChange}
              className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="hasTattoos" className="ml-2 text-sm text-gray-700">
              YES
            </label>
          </div>
          <div className="flex items-center">
            <input
              type="radio"
              name="hasTattoos"
              value="no"
              checked={!modelInfo.hasTattoos}
              onChange={handleInputChange}
              className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="hasTattoos" className="ml-2 text-sm text-gray-700">
              NO
            </label>
          </div>
        </div>

        {/* Tattoo Description - Only shown when hasTattoos is true */}
        {modelInfo.hasTattoos && (
          <div className="mt-4">
            <label htmlFor="tattooDescription" className="block text-sm font-medium text-gray-700">
              Tattoo Description
            </label>
            <div className="mt-1">
              <textarea
                id="tattooDescription"
                name="tattooDescription"
                rows={4}
                value={modelInfo.tattooDescription}
                onChange={handleInputChange}
                placeholder="Please describe your tattoos (location, size, design, etc.)"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              />
            </div>
          </div>
        )}
      </div>
    </form>
  )
}

