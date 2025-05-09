"use client"

import { useState, useEffect } from "react"
import { Edit } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import Navbar from "@/app/UIComponents/navigation/Navbar"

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

  useEffect(() => {
    const fetchCustomerInfo = async () => {
      try {
        const response = await fetch("/api/customerInfoClient")
        if (response.ok) {
          const data = await response.json()
          setCustomerInfo(data)
        } else {
          console.error("Failed to fetch customer info")
        }
      } catch (error) {
        console.error("Error fetching customer info:", error)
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
      const formData = new FormData()
      formData.append(field, customerInfo[field] as string | Blob)

      const response = await fetch("/api/customerInfoClient", {
        method: "POST",
        body: formData,
      })

      if (response.ok) {
        setEditingField(null)
        console.log("Customer information updated successfully")
      } else {
        throw new Error("Failed to update customer info")
      }
    } catch (error) {
      console.error("Error updating customer info:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const renderEditDialog = (field: keyof CustomerInfo) => {
    return (
      
      
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="ghost" size="sm" onClick={() => handleEdit(field)}>
            <Edit className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit {field.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}</DialogTitle>
          </DialogHeader>
          {field === "country" ? (
            <Select value={customerInfo[field]} onValueChange={(value) => handleChange(field, value)}>
              <SelectTrigger className="bg-white"> {/* Ensures white background */}
                <SelectValue placeholder="Select a country" />
              </SelectTrigger>
              <SelectContent className="bg-white"> {/* White background for dropdown */}
                <SelectItem value="India">India</SelectItem>
                <SelectItem value="USA">USA</SelectItem>
                <SelectItem value="UK">UK</SelectItem>
              </SelectContent>
            </Select>
          ) : field === "companyDescription" ? (
            <Textarea value={customerInfo[field]} onChange={(e) => handleChange(field, e.target.value)} rows={4} />
          ) : field === "businessRegistrationCertificate" ? (
            <Input type="file" onChange={(e) => handleChange(field, e.target.files?.[0] || null)} />
          ) : (
            <Input
              type={field === "email" ? "email" : "text"}
              value={customerInfo[field] as string}
              onChange={(e) => handleChange(field, e.target.value)}
            />
          )}
          <Button onClick={() => handleSave(field)} disabled={isSaving} className="bg-black hover:bg-gray-900 text-white">
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </DialogContent>
      </Dialog>
      
    )
  }

  return (
    <><Navbar />
    <Card className="w-full max-w-4xl mx-auto shadow-lg mt-4 mb-8">
      <CardContent className="p-6">
        <h2 className="text-2xl font-semibold text-purple-900 mb-6">Customer Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(Object.keys(customerInfo) as Array<keyof CustomerInfo>).map((field) => (
            <div key={field} className="space-y-2">
              <Label className="text-sm font-medium text-gray-500">
                {field.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
              </Label>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <p className="font-medium text-gray-900">
                  {field === "businessRegistrationCertificate"
                    ? customerInfo[field]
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
          <Button onClick={() => handleSave("all")} disabled={isSaving} className="bg-black hover:bg-gray-900 text-white">
            {isSaving ? "Saving All Changes..." : "Save All Changes"}
          </Button>
        </div>
      </CardContent>
    </Card>
    </>
  )
}
