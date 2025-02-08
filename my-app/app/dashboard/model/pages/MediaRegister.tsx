"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Trash2, Edit } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

interface MediaData {
  mainImage: File | null
  detailedImages: File[]
  videos: File[]
}

export default function MediaManagement() {
  const [isEditing, setIsEditing] = useState(false)
  const [mediaData, setMediaData] = useState<MediaData>({
    mainImage: null,
    detailedImages: [],
    videos: [],
  })

  useEffect(() => {
    const savedMedia = localStorage.getItem("mediaData")
    if (savedMedia) {
      // We can't store File objects in localStorage, so we'll need to handle this differently in a real app
      // For now, we'll just use the saved data to show the structure
      console.log("Saved media data:", JSON.parse(savedMedia))
    }
  }, [])

  const handleSave = (updatedMedia: MediaData) => {
    setMediaData(updatedMedia)
    // In a real app, you'd want to send this data to your server
    localStorage.setItem("mediaData", JSON.stringify(updatedMedia))
    setIsEditing(false)
  }

  const handleDeleteMainImage = () => setMediaData((prev) => ({ ...prev, mainImage: null }))
  const handleDeleteDetailedImage = (index: number) => {
    setMediaData((prev) => ({
      ...prev,
      detailedImages: prev.detailedImages.filter((_, i) => i !== index),
    }))
  }
  const handleDeleteVideo = (index: number) => {
    setMediaData((prev) => ({
      ...prev,
      videos: prev.videos.filter((_, i) => i !== index),
    }))
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, type: "main" | "detailed" | "video") => {
    const files = event.target.files
    if (files) {
      if (type === "main") {
        setMediaData((prev) => ({ ...prev, mainImage: files[0] }))
      } else if (type === "detailed") {
        setMediaData((prev) => ({ ...prev, detailedImages: [...prev.detailedImages, ...Array.from(files)] }))
      } else if (type === "video") {
        setMediaData((prev) => ({ ...prev, videos: [...prev.videos, ...Array.from(files)] }))
      }
    }
  }

  if (!isEditing) {
    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl font-semibold text-purple-900">Media Management</h2>
            <Button variant="ghost" onClick={() => setIsEditing(true)}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Media
            </Button>
          </div>

          <div className="space-y-6">
            <div>
              <Label className="text-gray-500">Main Image</Label>
              {mediaData.mainImage ? (
                <div className="mt-2 relative group">
                  <img
                    src={URL.createObjectURL(mediaData.mainImage) || "/placeholder.svg"}
                    alt="Main"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={handleDeleteMainImage}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <p className="text-gray-500 mt-2">No main image uploaded</p>
              )}
            </div>

            <div>
              <Label className="text-gray-500">Detailed Images</Label>
              <div className="grid grid-cols-3 gap-4 mt-2">
                {mediaData.detailedImages.length > 0 ? (
                  mediaData.detailedImages.map((img, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={URL.createObjectURL(img) || "/placeholder.svg"}
                        alt={`Detailed ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => handleDeleteDetailedImage(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 col-span-3">No detailed images uploaded</p>
                )}
              </div>
            </div>

            <div>
              <Label className="text-gray-500">Videos</Label>
              <div className="space-y-2 mt-2">
                {mediaData.videos.length > 0 ? (
                  mediaData.videos.map((video, index) => (
                    <div key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                      <span className="text-sm text-gray-600">{video.name}</span>
                      <Button variant="destructive" size="icon" onClick={() => handleDeleteVideo(index)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No videos uploaded</p>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-purple-900">Edit Media</h2>
          <Button variant="ghost" onClick={() => setIsEditing(false)}>
            Cancel
          </Button>
        </div>

        <div className="space-y-6">
          <div>
            <Label htmlFor="mainImage">Main Image</Label>
            <Input id="mainImage" type="file" accept="image/*" onChange={(e) => handleFileUpload(e, "main")} />
          </div>

          <div>
            <Label htmlFor="detailedImages">Detailed Images</Label>
            <Input
              id="detailedImages"
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => handleFileUpload(e, "detailed")}
            />
          </div>

          <div>
            <Label htmlFor="videos">Videos</Label>
            <Input id="videos" type="file" accept="video/*" multiple onChange={(e) => handleFileUpload(e, "video")} />
          </div>

          <Button onClick={() => handleSave(mediaData)}>Save Changes</Button>
        </div>
      </CardContent>
    </Card>
  )
}

