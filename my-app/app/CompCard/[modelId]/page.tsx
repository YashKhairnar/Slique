"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import ModelCompCard from "@/app/UIComponents/pdf/resume/ModelCompCard"
import dynamic from "next/dynamic"

// Dynamically import PDFViewer
const PDFViewer = dynamic(() => import("@react-pdf/renderer").then((m) => m.PDFViewer), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <span className="text-gray-800 text-xl">Loading PDF preview...</span>
    </div>
  ),
})

export default function CompCard() {
  const { modelId } = useParams()
  const [modelDetails, setModelDetails] = useState(null)

  useEffect(() => {
    const getModelDetails = async () => {
      try {
        const res = await fetch(`/api/getModelDetails/${modelId}`)
        if (!res.ok) throw new Error("Failed to fetch data")
        const data = await res.json()
        setModelDetails(data.ModelDetails || {})
      } catch (error) {
        console.error(error)
      }
    }
    getModelDetails()
  }, [modelId])

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-5xl">
        <h1 className="text-3xl font-semibold text-gray-800 mb-8 text-center">Model Comp Card Preview</h1>

        <div className="w-full bg-white border border-gray-200 shadow-lg rounded-lg overflow-hidden">
          {modelDetails ? (
            <PDFViewer showToolbar={true} style={{ width: "100%", height: "80vh" }} className="rounded-lg">
              <ModelCompCard modelDetails={modelDetails} />
            </PDFViewer>
          ) : (
            <div className="flex items-center justify-center h-80vh py-20">
              <div className="flex flex-col items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900 mb-4"></div>
                <p className="text-gray-600 text-lg">Fetching model details...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
