'use client'
import { useState, useRef, useEffect } from 'react'
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Pencil, Trash2, Plus, ArrowLeft, Check } from 'lucide-react'
import { DialogTitle } from '@radix-ui/react-dialog'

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
      text: 'If basic makeup and styling are required, can you prepare it yourself?',
      isExpertRecommended: true
    },
    {
      id: '2',
      text: 'Do you speak Korean fluently enough for the shoot?',
      isExpertRecommended: true
    },
    {
      id: '3',
      text: 'Do you have skin sensitivities or allergies to special makeup?',
    },
    {
      id: '4',
      text: 'Do you have any other contracts related to advertisements or promotions?',
    },
    {
      id: '5',
      text: 'Do you have tattoos or piercings on your face or body?',
    },
    {
      id: '6',
      text: 'Are you available for night shoots?',
    },
    {
      id: '7',
      text: 'Can you work on early morning shooting schedules?',
    },
    {
      id: '8',
      text: 'Can you handle long consecutive hours of shooting?',
    },
    {
      id: '9',
      text: 'What kind of beverage should we prepare for you?',
    },
    {
      id: '10',
      text: 'Do you have experience with underwater shoots?',
    },
    {
      id: '11',
      text: 'Can you shoot with animals?',
    },
    {
      id: '12',
      text: 'There are Korean lines to be delivered; is that okay for you?',
    },
    {
      id: '13',
      text: 'Can you work on shoots involving children?',
    },
    {
      id: '14',
      text: 'Are you comfortable portraying laughter or serious emotions?',
    },
    {
      id: '15',
      text: 'Do you feel confident when facial expressions are critical during a shoot?',
    },
    {
      id: '16',
      text: 'Are you open to shooting overseas?',
    },
    {
      id: '17',
      text: 'If the shoot is canceled or postponed, is there a penalty?',
    },
    {
      id: '18',
      text: 'Can you provide your own clothing? A jacket is required.',
    },
    {
      id: '19',
      text: 'Can you provide your own shoes?',
    },
    {
      id: '20',
      text: 'Can you provide nude-colored underwear?',
    },
    {
      id: '21',
      text: 'Can you travel to the shooting location on your own?',
    },
    {
      id: '22',
      text: 'Do you have experience with live (broadcast) shoots?',
    },
    {
      id: '23',
      text: 'Can you handle interview-style shoots?',
    },
    {
      id: '24',
      text: 'Are you comfortable acting in shoots with a script?',
    },
    {
      id: '25',
      text: 'Is a fitting test possible? Is there an additional cost for it?',
    },
  ]
  

const popularCategories = ['Actor', 'Model', 'Singer', 'Dancer', 'Host']


interface QuestionModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (questions: QuestionSummary[]) => void
  initialQuestions: QuestionSummary[]
}

export function QuestionModal({ isOpen, onClose, onSave, initialQuestions }: QuestionModalProps) {
  const [selectedQuestions, setSelectedQuestions] = useState<QuestionSummary[]>(initialQuestions)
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
    setSelectedQuestions(prev => {
      const isAlreadySelected = prev.some(q => q.id === question.id);
      if (isAlreadySelected) {
        return prev.filter(q => q.id !== question.id);
      } else {
        return [...prev, { id: question.id, text: question.text }];
      }
    });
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

  const handleComplete = () => {
    onSave(selectedQuestions)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose} >
      <DialogTitle>Question toolbox</DialogTitle>
      <DialogContent className="max-w-7xl h-[90vh] flex flex-col p-0">
        <div className="flex flex-col items-start p-6 border-b">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose}
            className="text-blue-600"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>

          <div className='flex justify-between w-full items-end'>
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
                onClick={handleComplete}
              >
                Complete
              </Button>
              </div>
          </div>

        <div className="flex flex-1 min-h-0 p-6 gap-6">
          {/*popular jobs */}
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
              placeholder="Search questions..."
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
                        className={`mt-1 rounded-full ${
                          isSelected 
                            ? 'bg-green-600 hover:bg-green-700 text-white border-green-600' 
                            : 'bg-[#1a237e] text-white hover:bg-[#0d47a1]'
                        } h-8 w-8`}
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

          {/* Summary */}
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
                              rows={3}
                            />
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setEditingId(null)}
                              >
                                취소
                              </Button>
                              <Button
                                variant="default"
                                size="sm"
                                onClick={handleEditSave}
                              >
                                저장
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-start justify-between">
                            <p className="text-sm pr-16">{question.text}</p>
                            <div className="absolute top-4 right-4 flex gap-2">
                              <button
                                onClick={() => handleEditStart(question)}
                                className="text-blue-600 hover:text-blue-800"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteQuestion(question.id)}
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
            {isAddingNewQuestion ? (
              <div className="space-y-2">
                <textarea
                  value={newQuestionText}
                  onChange={(e) => setNewQuestionText(e.target.value)}
                  className="w-full p-2 border rounded-md"
                  rows={3}
                  placeholder="Please enter a new question..."
                />
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsAddingNewQuestion(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={handleAddNewQuestion}
                  >
                    Add
                  </Button>
                </div>
              </div>
            ) : (
              <button 
                className="w-full p-4 border border-dashed rounded-lg text-blue-600 hover:bg-blue-50 flex items-center justify-center gap-2"
                onClick={() => setIsAddingNewQuestion(true)}
              >
                <Plus className="h-4 w-4" />
                Add new question
              </button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

