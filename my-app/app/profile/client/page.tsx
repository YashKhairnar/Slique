"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"

interface CustomerInfo {
  country: string
  companyName: string
  businessRegistrationNumber: string
  email: string
  contactPerson: string
  contactNumber: string
  businessRegistrationCertificate: File | null
  companyWebsite: string
  instagram: string
  companyDescription: string
  businessRegistrationCertificateUrl?: string
}

export default function CustomerInfoCard() {
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    country: "",
    companyName: "",
    businessRegistrationNumber: "",
    email: "",
    contactPerson: "",
    contactNumber: "",
    businessRegistrationCertificate: null,
    companyWebsite: "",
    instagram: "",
    companyDescription: "",
  })
  const [editingField, setEditingField] = useState<keyof CustomerInfo | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { data: session } = useSession()

  useEffect(() => {
    const fetchCustomerInfo = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch("/api/clientInfo")
        
        if (response.ok) {
          const data = await response.json()
          console.log("Fetched client data:", data)
          setCustomerInfo(prevState => ({
            ...prevState,
            ...data,
            // Keep the File object null as API can't return it
            businessRegistrationCertificate: null
          }))
        } else {
          const errorData = await response.json()
          setError(errorData.error || "Failed to fetch client info")
          console.error("Failed to fetch client info:", errorData)
        }
      } catch (error) {
        setError("Error connecting to server")
        console.error("Error fetching client info:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchCustomerInfo()
  }, [])

  const handleEdit = (field: keyof CustomerInfo) => {
    setEditingField(field)
  }

  const handleChange = (field: keyof CustomerInfo, value: string | File | null) => {
    setCustomerInfo((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = async (field: keyof CustomerInfo) => {
    setIsSaving(true)
    try {
      let dataToUpdate: any = {};
      
      // Handle file upload separately if it's a file field
      if (field === "businessRegistrationCertificate" && customerInfo.businessRegistrationCertificate instanceof File) {
        const formData = new FormData()
        formData.append("file", customerInfo.businessRegistrationCertificate)
        
        // Upload file first to your file upload API
        const uploadResponse = await fetch("/api/updateInfo", {
          method: "POST",
          body: formData,
        })
        
        if (!uploadResponse.ok) {
          const errorData = await uploadResponse.json()
          throw new Error(errorData.error || "Failed to upload file")
        }
        
        const { fileUrl } = await uploadResponse.json()
        
        // Set the URL for updating in client info
        dataToUpdate.businessRegistrationCertificateUrl = fileUrl
      } else if (field === "all") {
        // Update all fields except the file field
        const { businessRegistrationCertificate, ...dataWithoutFile } = customerInfo
        dataToUpdate = dataWithoutFile
      } else {
        // Update a single field
        dataToUpdate[field] = customerInfo[field]
      }
      
      // Send the update request
      const response = await fetch("/api/clientInfo", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToUpdate),
      })

      if (response.ok) {
        const result = await response.json()
        console.log("Update successful:", result)
        setEditingField(null)
        // Refresh data after update
        if (field === "all" || field === "businessRegistrationCertificate") {
          const refreshResponse = await fetch("/api/clientInfo")
          if (refreshResponse.ok) {
            const refreshedData = await refreshResponse.json()
            setCustomerInfo(prevState => ({
              ...prevState,
              ...refreshedData,
              businessRegistrationCertificate: null
            }))
          }
        }
      } else {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to update customer info")
      }
    } catch (error) {
      console.error("Error updating customer info:", error)
      setError(error instanceof Error ? error.message : "Error updating information")
    } finally {
      setIsSaving(false)
    }
  }

  const renderEditDialog = (field: keyof CustomerInfo) => {
    return editingField === field ? (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white p-4 rounded shadow-lg w-96">
          <h2 className="text-xl font-semibold mb-4">
            Edit {field.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
          </h2>
          {field === "country" ? (
            <select
              className="border rounded p-2 w-full mb-4"
              value={customerInfo[field]}
              onChange={(e) => handleChange(field, e.target.value)}
            >
              <option value="">Select a country</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
            </select>
          ) : field === "companyDescription" ? (
            <textarea
              className="border rounded p-2 w-full mb-4"
              value={customerInfo[field]}
              onChange={(e) => handleChange(field, e.target.value)}
              rows={4}
            />
          ) : field === "businessRegistrationCertificate" ? (
            <input
              className="border rounded p-2 w-full mb-4"
              type="file"
              onChange={(e) => handleChange(field, e.target.files?.[0] || null)}
            />
          ) : (
            <input
              className="border rounded p-2 w-full mb-4"
              type={field === "email" ? "email" : "text"}
              value={customerInfo[field] as string}
              onChange={(e) => handleChange(field, e.target.value)}
            />
          )}
          <button
            onClick={() => handleSave(field)}
            disabled={isSaving}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
          <button
            onClick={() => setEditingField(null)}
            className="ml-2 bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    ) : (
      <button onClick={() => handleEdit(field)} className="text-blue-500 hover:text-blue-700">
        Edit
      </button>
    )
  }

  return (
    <>
      <div className="w-full max-w-4xl mx-auto shadow-lg mt-4 mb-8 p-6 bg-white rounded-md">
        <h2 className="text-3xl font-semibold text-purple-900 mb-6">Client Information</h2>
        
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-900"></div>
          </div>
        ) : error ? (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <p>{error}</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {(Object.keys(customerInfo) as Array<keyof CustomerInfo>)
                // Filter out internal fields and null values
                .filter(key => key !== 'businessRegistrationCertificateUrl')
                .map((field) => (
                <div key={field} className="space-y-2">
                  <label className="text-sm font-medium text-gray-500">
                    {field.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
                  </label>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                    <p className="font-medium text-gray-900">
                      {field === "businessRegistrationCertificate"
                        ? customerInfo.businessRegistrationCertificateUrl
                          ? "File uploaded"
                          : "No file uploaded"
                        : customerInfo[field] || "Not specified"}
                    </p>
                    {renderEditDialog(field)}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button 
                onClick={() => handleSave("all")} 
                disabled={isSaving} 
                className="bg-black hover:bg-gray-900 text-white font-bold py-2 px-4 rounded"
              >
                {isSaving ? "Saving All Changes..." : "Save All Changes"}
              </button>
            </div>
          </>
        )}
      </div>
    </>
  )
}