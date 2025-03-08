'use client'

import { useState, useRef, useEffect } from 'react'
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@heroui/button"
import  { ScrollArea } from '@/components/ui/scrollarea'
import  Badge  from "@/components/ui/badge"
import  Input  from "@/components/ui/input"
import { Pencil, Trash2, Plus, ArrowLeft, Check } from 'lucide-react'

interface Question {
  id: string
  text: string
  isExpertRecommended?: boolean
}

interface QuestionSummary {
  id: string
  text: string
}

const sampleQuestions: Question[] = [
  {
    id: '1',
    text: 'Are you able to prepare for basic makeup and styling? ',
    isExpertRecommended: true
  },
  {
    id: '2',
    text: 'Are you proficient in Korean to the extent that you can participate in the shooting? ',
    isExpertRecommended: true
  },
  {
    id: '3',
    text: 'Do you have any skin sensitivities or allergies related to special makeup?',
  },
  {
    id: '4',
    text: 'Do you have any other ongoing contracts related to advertisement or promotion?',
  },
  {
    id: '5',
    text: 'Do you have any tattoos or piercings on your face or body?',
  },
  {
    id: '6',
    text: 'Are you available for night shoots?',
  },
  {
    id: '7',
    text: 'Are you available for early morning shoots?',
  },
  {
    id: '8',
    text: 'Are you available for long continuous shoots?',
  },
  {
    id: '9',
    text: 'What beverages should be prepared for you?',
  },
  {
    id: '10',
    text: 'Do you have experience with underwater shooting?',
  },
  {
    id: '11',
    text: 'Are you comfortable shooting with animals?',
  },
  {
    id: '12',
    text: 'Are you able to perform Korean dialogues?',
  },
  {
    id: '13',
    text: 'Are you comfortable shooting with children?',
  },
  {
    id: '14',
    text: 'Are you experienced in portraying either laughter or serious emotions?',
  },
  {
    id: '15',
    text: 'Are you confident in performing facial expressions during shooting?',
  },
  {
    id: '16',
    text: 'Are you available for overseas shoots?',
  },
  {
    id: '17',
    text: 'Do you have penalties if the shooting is cancelled or postponed?',
  },
  {
    id: '18',
    text: 'Can you provide the outfit? A jacket is required.',
  },
  {
    id: '19',
    text: 'Can you provide the shoes?',
  },
  {
    id: '20',
    text: 'Can you provide skin-tone undergarments?',
  },
  {
    id: '21',
    text: 'Can you travel to the shooting location by yourself?',
  },
  {
    id: '22',
    text: 'Do you have experience with live shooting (broadcast)?',
  },
  {
    id: '23',
    text: 'Are you able to participate in interview-style shoots?',
  },
  {
    id: '24',
    text: 'Do you have any difficulty acting in shoots with a script?',
  },
  {
    id: '25',
    text: 'Are you available for a fitting test? Are there additional costs?',
  },
]

const popularCategories = [
  'Actor', 'Model', 'Singer', 'Dancer', 'Presenter'
]

interface QuestionModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function QuestionModal({ isOpen, onClose }: QuestionModalProps) {
  const [selectedQuestions, setSelectedQuestions] = useState<QuestionSummary[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editText, setEditText] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [newQuestionText, setNewQuestionText] = useState('')
  const [isAddingNewQuestion, setIsAddingNewQuestion] = useState(false)
  
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollAreaRef.current && selectedQuestions.length > 0) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        setTimeout(() => {
          scrollContainer.scrollTop = scrollContainer.scrollHeight;
        }, 100);
      }
    }
  }, [selectedQuestions.length]);

  const isQuestionSelected = (id: string) => {
    return selectedQuestions.some(q => q.id === id)
  }

  const handleAddQuestion = (question: Question) => {
    setSelectedQuestions(prev => 
      prev.some(q => q.id === question.id)
        ? prev.filter(q => q.id !== question.id)
        : [...prev, { id: question.id, text: question.text }]
    )
  }

  const handleDeleteQuestion = (id: string) => {
    setSelectedQuestions(prev => prev.filter(q => q.id !== id))
  }

  const handleEditStart = (question: QuestionSummary) => {
    setEditingId(question.id)
    setEditText(question.text)
  }

  const handleEditSave = () => {
    if (editingId) {
      setSelectedQuestions(prev =>
        prev.map(q => q.id === editingId ? { ...q, text: editText } : q)
      )
      setEditingId(null)
      setEditText('')
    }
  }

  const handleAddNewQuestion = () => {
    if (newQuestionText.trim()) {
      const newQuestion: QuestionSummary = {
        id: Date.now().toString(),
        text: newQuestionText.trim()
      }
      setSelectedQuestions(prev => [...prev, newQuestion])
      setNewQuestionText('')
      setIsAddingNewQuestion(false)
    }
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
            <h2 className="text-2xl font-bold">What is your question?</h2>
            <p className="text-gray-600 mt-1">
              Please suggest the necessary preliminary questions to ensure the contract process proceeds efficiently.
            </p>
          </div>
          <Button 
            variant="default" 
            size="lg"
            className="bg-[#1a237e] hover:bg-[#0d47a1] text-white px-8"
          >
            Complete
          </Button>
        </div>

        <div className="flex flex-1 min-h-0 p-6 gap-6">
          {/* Left Panel */}
          <div className="w-1/2 flex flex-col">
            <div className="mb-6">
              <h3 className="font-semibold mb-3">Popular Job Titles</h3>
              <div className="flex flex-wrap gap-2">
                {popularCategories.map((category) => (
                  <Badge 
                    key={category} 
                    variant="secondary"
                    className="bg-blue-50 text-blue-600 hover:bg-blue-100"
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            </div>

            <Input
              placeholder="Showing results for E-E"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="mb-4"
            />

            <ScrollArea className="flex-1 border rounded-lg">
              <div className="space-y-2 p-4">
                {sampleQuestions.map((question) => {
                  const isSelected = isQuestionSelected(question.id)
                  return (
                    <div
                      key={question.id}
                      className={`flex items-start gap-4 p-4 hover:bg-gray-50 rounded-lg border transition-colors cursor-pointer
                        ${isSelected ? 'bg-gray-50' : ''}`}
                      onClick={() => handleAddQuestion(question)}
                    >
                      <Button
                        variant="outline"
                        size="icon"
                        className={`mt-1 rounded-full ${isSelected ? 'bg-green-600 hover:bg-green-700 text-white border-green-600' : 'bg-[#1a237e] text-white hover:bg-[#0d47a1]'} h-8 w-8`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddQuestion(question);
                        }}
                      >
                        {isSelected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </Button>
                      <div className="flex-1">
                        {question.isExpertRecommended && (
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-red-500">★</span>
                            <span className="text-gray-600 text-sm italic">Expert Recommended</span>
                          </div>
                        )}
                        <p className={`text-sm ${isSelected ? 'text-gray-500' : ''}`}>
                          {question.text}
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
            <h3 className="font-semibold mb-4">Question summary</h3>
            <ScrollArea 
              className="flex-1 border rounded-lg mb-4"
              ref={scrollAreaRef}
            >
              <div className="p-4 space-y-4">
                {selectedQuestions.map((question, index) => (
                  <div 
                    key={question.id} 
                    className="p-4 rounded-lg border bg-white relative group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-sm text-gray-600">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        {editingId === question.id ? (
                          <div className="space-y-2">
                            <textarea
                              value={editText}
                              onChange={(e) => setEditText(e.target.value)}
                              className="w-full p-2 border rounded-md"
                            />
                            <div className="flex gap-2 mt-2">
                              <Button
                                variant="outline"
                                onClick={() => setEditingId(null)}
                                className="text-gray-600"
                              >
                                Cancel
                              </Button>
                              <Button
                                variant="default"
                                onClick={handleEditSave}
                                className="bg-blue-600 hover:bg-blue-700 text-white"
                              >
                                Save
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex justify-between">
                            <p>{question.text}</p>
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => handleEditStart(question)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => handleDeleteQuestion(question.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {!isAddingNewQuestion ? (
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => setIsAddingNewQuestion(true)}
              >
                Add New Question
              </Button>
            ) : (
              <div className="flex gap-4 mt-4">
                <Input
                  placeholder="New question"
                  value={newQuestionText}
                  onChange={(e) => setNewQuestionText(e.target.value)}
                  className="flex-1"
                />
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleAddNewQuestion}
                >
                  Add
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsAddingNewQuestion(false)}
                >
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
