'use client'

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ModelCompCard from "@/app/UIComponents/pdf/resume/ModelCompCard";
import dynamic from "next/dynamic";

// Dynamically import PDFViewer
const PDFViewer = dynamic(
  () => import('@react-pdf/renderer').then((m) => m.PDFViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-screen items-center justify-center bg-gray-900">
        <span className="text-white text-xl">Loading PDF preview...</span>
      </div>
    ),
  },
);

export default function CompCard() {
  const { modelId } = useParams();
  const [modelDetails, setModelDetails] = useState(null);

  useEffect(() => {
    const getModelDetails = async () => {
      try {
        const res = await fetch(`/api/getModelDetails/${modelId}`);
        if (!res.ok) throw new Error('Failed to fetch data');
        const data = await res.json();
        setModelDetails(data.ModelDetails || {});
      } catch (error) {
        console.error(error);
      }
    };
    getModelDetails();
  }, [modelId]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-semibold text-gray-800 mb-6">Model Comp Card Preview</h1>

      {modelDetails ? (
        <div className="w-full max-w-5xl border shadow-lg rounded overflow-hidden">
          <PDFViewer
            showToolbar={true}
            style={{ width: '100%', height: '75vh' }}
            className="rounded"
          >
            <ModelCompCard modelDetails={modelDetails} />
          </PDFViewer>
        </div>
      ) : (
        <p className="text-gray-600 mt-10 text-lg">Fetching model details...</p>
      )}
    </div>
  );
}
