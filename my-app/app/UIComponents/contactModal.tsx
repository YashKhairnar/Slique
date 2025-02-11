'use client'

import { useState, useRef, useEffect } from 'react'
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scrollarea"
import  Badge  from "@/components/ui/badge"
import  Input  from "@/components/ui/input"
import { Pencil, Trash2, Plus, ArrowLeft, Check } from 'lucide-react'

// Interface defining the structure of a contract detail
interface ContractDetail {
  id: number
  text: string
  isExpertRecommended?: boolean
}

// Interface defining the summarized structure of a contract detail
interface ContractDetailSummary {
  id: number
  text: string
}

// Sample contract details
const sampleContractDetails: ContractDetail[] = [
  { id: 101, text: 'Contract duration', isExpertRecommended: true },
  { id: 102, text: 'Compensation and payment methods', isExpertRecommended: true },
  { id: 103, text: 'Scope of work and responsibilities' },
  { id: 104, text: 'Intellectual property rights' },
  { id: 105, text: 'Confidentiality clauses' },
  // Add more contract details as needed...
]

// Popular contract detail suggestions
const popularContractDetails = [
  'Contract duration', 'Compensation', 'Scope of work', 'Intellectual property', 'Confidentiality'
]

// Props for the ContractModal component
interface ContractModalProps {
  isOpen: boolean
  onClose: () => void
  onComplete: (details: ContractDetailSummary[]) => void
}

// Main modal component
export function ContractModal({ isOpen, onClose, onComplete }: ContractModalProps) {
  const [selectedDetails, setSelectedDetails] = useState<ContractDetailSummary[]>([])
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editText, setEditText] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [newDetailText, setNewDetailText] = useState('')
  const [isAddingNewDetail, setIsAddingNewDetail] = useState(false)
  const [nextId, setNextId] = useState(106) // ID for new contract details

  const scrollAreaRef = useRef<HTMLDivElement>(null)

  // Automatically scroll to the bottom when a new detail is added
  useEffect(() => {
    if (scrollAreaRef.current && selectedDetails.length > 0) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        setTimeout(() => {
          scrollContainer.scrollTop = scrollContainer.scrollHeight;
        }, 100);
      }
    }
  }, [selectedDetails.length]);

  const isDetailSelected = (id: number) => {
    return selectedDetails.some(d => d.id === id)
  }

  const handleAddDetail = (detail: ContractDetail) => {
    setSelectedDetails(prev => 
      prev.some(d => d.id === detail.id)
        ? prev.filter(d => d.id !== detail.id)
        : [...prev, { id: detail.id, text: detail.text }]
    )
  }

  const handleDeleteDetail = (id: number) => {
    setSelectedDetails(prev => prev.filter(d => d.id !== id))
  }

  const handleEditStart = (detail: ContractDetailSummary) => {
    setEditingId(detail.id)
    setEditText(detail.text)
  }

  const handleEditSave = () => {
    if (editingId) {
      setSelectedDetails(prev =>
        prev.map(d => d.id === editingId ? { ...d, text: editText } : d)
      )
      setEditingId(null)
      setEditText('')
    }
  }

  const handleAddNewDetail = () => {
    if (newDetailText.trim()) {
      const newDetail: ContractDetailSummary = {
        id: nextId,
        text: newDetailText.trim()
      }
      setSelectedDetails(prev => [...prev, newDetail])
      setNewDetailText('')
      setIsAddingNewDetail(false)
      setNextId(prevId => prevId + 1)
    }
  }

  const handleComplete = () => {
    onComplete(selectedDetails)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl h-[90vh] flex flex-col p-0">
        <div className="flex items-center p-6 border-b">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose}
            className="text-blue-600"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
          <div className="flex-1 ml-4">
            <h2 className="text-2xl font-bold">Please add your contract details.</h2>
            <p className="text-gray-600 mt-1">
              What essential questions should be addressed upfront to optimize the contract process?
            </p>
          </div>
          <Button 
            variant="default" 
            size="lg"
            className="bg-[#1a237e] hover:bg-[#0d47a1] text-white px-8"
            onClick={handleComplete}
          >
            Complete
          </Button>
        </div>

        <div className="flex flex-1 min-h-0 p-6 gap-6">
          {/* Left Panel */}
          <div className="w-1/2 flex flex-col">
            <div className="mb-6">
              <h3 className="font-semibold mb-3">Popular contract details</h3>
              <div className="flex flex-wrap gap-2">
                {popularContractDetails.map((detail) => (
                  <Badge 
                    key={detail} 
                    variant="secondary"
                    className="bg-blue-50 text-blue-600 hover:bg-blue-100"
                  >
                    {detail}
                  </Badge>
                ))}
              </div>
            </div>

            <Input
              placeholder="Search contract details"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="mb-4"
            />

            <ScrollArea className="flex-1 border rounded-lg">
              <div className="space-y-2 p-4">
                {sampleContractDetails.map((detail) => {
                  const isSelected = isDetailSelected(detail.id)
                  return (
                    <div
                      key={detail.id}
                      className={`flex items-start gap-4 p-4 hover:bg-gray-50 rounded-lg border transition-colors cursor-pointer
                        ${isSelected ? 'bg-gray-50' : ''}`}
                      onClick={() => handleAddDetail(detail)}
                    >
                      <Button
                        variant="outline"
                        size="icon"
                        className={`mt-1 rounded-full ${
                          isSelected 
                            ? 'bg-green-600 hover:bg-green-700 text-white border-green-600' 
                            : 'bg-[#1a237e] text-white hover:bg-[#0d47a1]'
                        } h-8 w-8`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddDetail(detail);
                        }}
                      >
                        {isSelected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </Button>
                      <div className="flex-1">
                        {detail.isExpertRecommended && (
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-red-500">★</span>
                            <span className="text-gray-600 text-sm italic">Expert Recommended</span>
                          </div>
                        )}
                        <p className={`text-sm ${isSelected ? 'text-gray-500' : ''}`}>
                          {detail.text}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </ScrollArea>
          </div>

          {/* Right Panel */}
          <div className="w-1/2 flex flex-col">
            <h3 className="font-semibold mb-4">Contract summary</h3>
            <ScrollArea 
              className="flex-1 border rounded-lg mb-4"
              ref={scrollAreaRef}
            >
              <div className="p-4 space-y-4">
                {selectedDetails.map((detail, index) => (
                  <div 
                    key={detail.id} 
                    className="p-4 rounded-lg border bg-white relative group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-sm text-gray-600">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        {editingId === detail.id ? (
                          <div className="space-y-2">
                            <textarea
                              value={editText}
                              onChange={(e) => setEditText(e.target.value)}
                              className="w-full p-2 border rounded-md"
                              rows={3}
                            />
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setEditingId(null)}
                              >
                                Cancel
                              </Button>
                              <Button
                                variant="default"
                                size="sm"
                                onClick={handleEditSave}
                              >
                                Save
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-start justify-between">
                            <p className="text-sm pr-16">{detail.text}</p>
                            <div className="absolute top-4 right-4 flex gap-2">
                              <button
                                onClick={() => handleEditStart(detail)}
                                className="text-blue-600 hover:text-blue-800"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteDetail(detail.id)}
                                className="text-blue-600 hover:text-blue-800"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            {isAddingNewDetail ? (
              <div className="space-y-2">
                <textarea
                  value={newDetailText}
                  onChange={(e) => setNewDetailText(e.target.value)}
                  className="w-full p-2 border rounded-md"
                  rows={3}
                  placeholder="Enter new contract detail..."
                />
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsAddingNewDetail(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={handleAddNewDetail}
                  >
                    Add
                  </Button>
                </div>
              </div>
            ) : (
              <button 
                className="w-full p-4 border border-dashed rounded-lg text-blue-600 hover:bg-blue-50 flex items-center justify-center gap-2"
                onClick={() => setIsAddingNewDetail(true)}
              >
                <Plus className="h-4 w-4" />
                Add new contract detail
              </button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
