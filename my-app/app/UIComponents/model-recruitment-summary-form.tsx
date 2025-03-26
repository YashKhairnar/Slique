// 'use client'

// import { useState, useEffect, useCallback, useMemo } from 'react'
// import { Button } from "@/components/ui/button"
// import { Textarea } from "@/components/ui/textarea"
// import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
// import { Pencil, Plus, Trash2 } from 'lucide-react'
// import { ModelEditModal } from "./model-edit-modal"
// import { useRouter } from 'next/navigation'
// import { useSearchParams } from 'next/navigation'
// import { QuestionModal } from './question-modal'

// interface JobDetail {
//   question: string
//   answer: string | string[] | Date
//   type: string
//   options?: string[]
//   min?: number
//   max?: number
//   step?: number
//   unit?: string
// }

// export function ModelRecruitmentSummaryForm() {
//   const router = useRouter()
//   const searchParams = useSearchParams()
//   const [additionalInfo, setAdditionalInfo] = useState("")
//   const [editingField, setEditingField] = useState<number | null>(null)
//   const [jobDetails, setJobDetails] = useState<JobDetail[]>([])
//   const [preQuestions, setPreQuestions] = useState<{ id: string; question: string; answer: string }[]>([])
//   const [isAddQuestionModalOpen, setIsAddQuestionModalOpen] = useState(false)
//   const [showSuccess, setShowSuccess] = useState(false);
  

//   const bookingDataParam = useMemo(() => searchParams.get('bookingData'), [searchParams])

//   useEffect(() => {
//     if (bookingDataParam) {
//       try {
//         const bookingData = JSON.parse(decodeURIComponent(bookingDataParam))
//         const newJobDetails = [
//           { question: "Shooting Time", answer: `${bookingData.shootingTime} hours`, type: "range", min: 3, max: 10, step: 1, unit: "hours" },
//           { question: "Shooting Type", answer: bookingData.shootingType, type: "buttons", options: ["Photo", "Video", "Film", "Other"] },
//           { question: "Usage Period", answer: `${bookingData.usagePeriod} months`, type: "range", min: 1, max: 12, step: 1, unit: "months" },
//           { question: "Country of Use", answer: bookingData.country, type: "buttons", options: ["Domestic", "International"] },
//           { question: "Usage Purpose", answer: bookingData.selectedPurposes, type: "buttons", options: ["Digital", "Digital + Sponsored Ads", "Outdoor Ads", "TV Home Shopping", "Magazine", "Portrait", "TV Commercial"] },
//           { question: "Shooting Location", answer: bookingData.location, type: "buttons", options: ["Seoul", "Gyeonggi/Metropolitan", "Province", "Other"] },
//           { question: "Other Options", answer: bookingData.otherOptions, type: "buttons", options: ["No Exposure", "Multiple Brands"] },
//           { question: "Expected Shooting Date", answer: bookingData.selectedDate ? new Date(bookingData.selectedDate.from).toLocaleDateString() : "", type: "calendar" },
//           { question: "Deadline for Recruitment", answer: bookingData.recruitmentDeadline ? new Date(bookingData.recruitmentDeadline) : new Date(), type: "single-calendar" },
//         ]
//         setJobDetails(newJobDetails)
//       } catch (error) {
//         console.error('Error parsing booking data:', error)
//       }
//     }
//   }, [bookingDataParam])

//   const handleEditSave = useCallback((index: number, newValue: any) => {
//     setJobDetails(prev => prev.map((detail, i) => 
//       i === index ? { 
//         ...detail, 
//         answer: detail.type === 'single-calendar' ? new Date(newValue) : newValue 
//       } : detail
//     ))
//     setEditingField(null)
//   }, [])

//   const handleSubmit = useCallback((e: React.FormEvent) => {
//     e.preventDefault();
//     console.log('Form submitted:', jobDetails);
//     setShowSuccess(true);
//     setTimeout(() => {
//       router.push('/');
//     }, 2000);
//   }, [jobDetails, router]);

//   const handleAddQuestion = (newQuestions: { id: string; text: string }[]) => {
//     const updatedQuestions = newQuestions.map(q => ({
//       id: q.id,
//       question: q.text,
//       answer: ""
//     }))
//     setPreQuestions(updatedQuestions)
//     setIsAddQuestionModalOpen(false)
//   }

//   const handleDeleteQuestion = (id: string) => {
//     setPreQuestions(prev => prev.filter(q => q.id !== id))
//   }

//   const handleAdditionalInfoChange = (newValue: string) => {
//     setAdditionalInfo(newValue)
//   }

//   const handleEmptyAreaClick = () => {
//     setIsAddQuestionModalOpen(true);
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <div className="space-y-6">
//         <div>
//           <h1 className="text-2xl font-bold mb-1">Model Request Summary</h1>
//           <p className="text-gray-500">Review and confirm the details of your model request</p>
//         </div>

//         <Card className="p-6">
//           <div className="space-y-6">
//             <div className="bg-gray-100 p-4 rounded-lg">
//               <h2 className="text-xl font-semibold mb-4">Request Details</h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {jobDetails.map((detail, index) => (
//                   <div key={index} className="bg-white p-3 rounded shadow relative">
//                     <p className="text-sm text-gray-600">{detail.question}</p>
//                     <p className="font-medium mt-1">
//                       {Array.isArray(detail.answer) ? detail.answer.join(', ') : 
//                        detail.answer instanceof Date ? detail.answer.toLocaleDateString() : 
//                        detail.answer}
//                       {detail.unit && ` ${detail.unit}`}
//                     </p>
//                     <Button
//                       variant="ghost"
//                       size="sm"
//                       className="absolute top-2 right-2"
//                       onClick={(e) => {
//                         e.preventDefault()
//                         setEditingField(index)
//                       }}
//                     >
//                       <Pencil className="h-4 w-4" />
//                     </Button>
//                     <ModelEditModal
//                       isOpen={editingField === index}
//                       onClose={() => setEditingField(null)}
//                       detail={detail}
//                       onSave={(value) => handleEditSave(index, value)}
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="space-y-2">
//               <h3 className="font-medium">Additional Information</h3>
//               <Textarea
//                 placeholder="Please wirte Additional Information ex) Brand name , website , Role , Concept, Type of shooting, ect"
//                 value={additionalInfo}
//                 onChange={(e) => handleAdditionalInfoChange(e.target.value)}
//                 rows={4}
//               />
//             </div>

//             <h3 className="font-medium">Pre-question Q&A</h3>
//             <Card onClick={handleEmptyAreaClick}>
//               <CardContent>
//                 <div className="space-y-4">
//                   {preQuestions.length === 0 ? (
//                     <p className="text-gray-500 text-medium">Ask a question</p>
//                   ) : (
//                     preQuestions.map((item, index) => (
//                       <div key={index} className="flex items-center justify-between border-b pb-4 last:border-b-0 last:pb-0">
//                         <div>
//                           <h4 className="font-medium mb-2">Q: {item.question}</h4>
//                           <p className="text-gray-600">A: {item.answer}</p>
//                         </div>
//                         <Button
//                           variant="ghost"
//                           size="icon"
//                           onClick={() => handleDeleteQuestion(item.id)}
//                           className="text-red-500 hover:text-red-600"
//                         >
//                           <Trash2 className="h-5 w-5" />
//                         </Button>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               </CardContent>
//             </Card>

//             <QuestionModal
//               isOpen={isAddQuestionModalOpen}
//               onClose={() => setIsAddQuestionModalOpen(false)}
//               onSave={handleAddQuestion}
//               initialQuestions={preQuestions.map(q => ({ id: q.id, text: q.question }))}
//             />

//             <Button 
//               type="submit"
//               className="w-full bg-[#2DD4BF] hover:bg-[#14B8A6] text-white py-6 text-lg"
//               onClick={(e) => {
//                 e.preventDefault();
//                 handleSubmit(e);
//               }}
//             >
//               Submit a modelling request !
//             </Button>
//           </div>
//         </Card>
//         {showSuccess && (
//           <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//             <div className="bg-white p-6 rounded-lg shadow-xl">
//               <h2 className="text-2xl font-bold mb-4">Success!</h2>
//               <p>Your model request has been submitted successfully.</p>
//             </div>
//           </div>
//         )}
//       </div>
//     </form>
//   )
// }

