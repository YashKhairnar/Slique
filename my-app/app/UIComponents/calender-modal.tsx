// "use client"

// // import { Button } from "@/components/ui/button"
// import { Calendar } from "@/components/ui/calendar"
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"
// import { useState } from "react"
// import { DateRange } from "react-day-picker"
// import { format, isValid } from "date-fns"

// interface CalendarModalProps {
//   isOpen: boolean
//   onClose: () => void
//   onSelect: (date: DateRange | undefined) => void
//   selectedDate?: DateRange
//   type?: string
// }

// export function CalendarModal({
//   isOpen,
//   onClose,
//   onSelect,
//   selectedDate,
//   type,
// }: CalendarModalProps) {
//   const [selected, setSelected] = useState<DateRange | undefined>(selectedDate)
//   const [formattedDate, setFormattedDate] = useState<string>("")

//   return (
//     <Dialog open={isOpen} onOpenChange={() => onClose()}>
//       <DialogContent className="sm:max-w-[800px]">
//         <DialogHeader>
//           <DialogTitle>
//             {type === 'single-calendar' ? 'Deadline Date' : 'Shooting Date'}
//           </DialogTitle>
//         </DialogHeader>
//         <div className="grid gap-4">
//           <div className="flex justify-center space-x-4">
//             <Calendar
//               mode={type === 'single-calendar' ? "single" : "range"}
//               selected={selected}
//               onSelect={(date) => {
//                 if (type === 'single-calendar') {
//                   if (date) {
//                     setSelected({ from: date, to: date });
//                     setFormattedDate(format(date, 'yyyy-MM-dd'));
//                   }
//                 } else {
//                   // 기존 range 선택 로직
//                   if (date && date.from && isValid(date.from)) {
//                     const formattedDate = date.to && isValid(date.to) && date.to !== date.from
//                       ? { from: date.from, to: date.to }
//                       : { from: date.from, to: date.from };
//                     setSelected(formattedDate);
//                     setFormattedDate(
//                       formattedDate.to && formattedDate.to !== formattedDate.from
//                         ? `${format(formattedDate.from, 'yyyy-MM-dd')} ~ ${format(formattedDate.to, 'yyyy-MM-dd')}`
//                         : format(formattedDate.from, 'yyyy-MM-dd')
//                     );
//                   } else {
//                     setSelected(undefined);
//                     setFormattedDate("");
//                   }
//                 }
//               }}
//               className="rounded-md border [&_.rdp-day_focus]:bg-gray-100 [&_.rdp-day_range_middle]:!bg-blue-100 [&_.rdp-day_range_end]:!bg-blue-500 [&_.rdp-day_range_start]:!bg-blue-500 [&_.rdp-day_range_middle]:!text-blue-700"
//               numberOfMonths={2}
//               disabled={(date) => date < new Date()}
//             />
//           </div>
//           {formattedDate && (
//             <div className="text-center font-medium">
//               {formattedDate}
//             </div>
//           )}
//           <Button 
//             onClick={() => {
//               if (selected && isValid(selected.from)) {
//                 onSelect(selected);
//                 onClose();
//               }
//             }}
//             className="w-full bg-black text-white"
//           >
//             Select
//           </Button>
//         </div>
//       </DialogContent>
//     </Dialog>
//   )
// }

