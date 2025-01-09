import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { CalendarModal } from "./calender-modal"
import { format } from 'date-fns'
import { CalendarIcon } from 'lucide-react'
import { cn } from "@/lib/utils"

interface JobDetail {
  question: string;
  answer: any;
  type: string;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  options?: string[];
}

interface ModelEditModalProps {
  isOpen: boolean
  onClose: () => void
  detail: JobDetail
  onSave: (value: any) => void
}

export function ModelEditModal({ isOpen, onClose, detail, onSave }: ModelEditModalProps) {
  if (!detail) {
    return null;
  }
  const [editedValue, setEditedValue] = useState(detail?.answer ?? '')
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)


  useEffect(() => {
    if (isOpen) {
      if (detail?.type === 'calendar' && detail?.answer) {
        const date = new Date(detail.answer);
        if (!isNaN(date.getTime())) {
          setEditedValue({ from: date, to: date });
        } else {
          setEditedValue(null);
        }
      } else if (detail?.type === 'single-calendar' && detail?.answer) {
        const date = new Date(detail.answer);
        if (!isNaN(date.getTime())) {
          setEditedValue(date);
        } else {
          setEditedValue(null);
        }
      } else {
        setEditedValue(detail?.answer ?? '');
      }
    }
  }, [isOpen, detail]);

  const handleSave = () => {
    onSave(editedValue)
    onClose()
  }

  const renderInput = () => {
    switch (detail.type) {
      case 'range':
        return (
          <div className="space-y-2">
            <Slider
              min={detail.min}
              max={detail.max}
              step={detail.step || 1}
              value={[typeof editedValue === 'number' ? editedValue : detail.min || 0]}
              onValueChange={(value) => setEditedValue(value[0])}
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>{detail.min} {detail.unit}</span>
              <span>{editedValue} {detail.unit}</span>
              <span>{detail.max} {detail.unit}</span>
            </div>
          </div>
        )
      case 'calendar':
        return (
          <CalendarModal
            isOpen={true}
            onClose={onClose}
            onSelect={(date) => {
              setEditedValue(date.from)
              onSave(format(date.from, 'yyyy-MM-dd'))
            }}
            selectedDate={editedValue ? { from: new Date(editedValue), to: new Date(editedValue) } : undefined}
          />
        )
      case 'single-calendar':
        return (
          <CalendarModal
            isOpen={true}
            onClose={onClose}
            onSelect={(date) => {
              if (date && 'from' in date) {
                setEditedValue(date.from);
                onSave(format(date.from, 'yyyy-MM-dd'));
              }
            }}
            selectedDate={editedValue instanceof Date ? { from: editedValue, to: editedValue } : undefined}
            type="single-calendar"
          />
        )
      case 'buttons':
        return (
          <div className="flex flex-wrap gap-2">
            {detail.options?.map((option) => (
              <Button
                key={option}
                variant={Array.isArray(editedValue) && editedValue.includes(option) ? "default" : "outline"}
                onClick={() => {
                  if (Array.isArray(editedValue)) {
                    if (editedValue.includes(option)) {
                      setEditedValue(editedValue.filter((v: string) => v !== option))
                    } else {
                      setEditedValue([...editedValue, option])
                    }
                  } else {
                    setEditedValue([option])
                  }
                }}
              >
                {option}
              </Button>
            ))}
          </div>
        )
      default:
        return (
          <Input
            value={editedValue as string}
            onChange={(e) => setEditedValue(e.target.value)}
          />
        )
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={detail.type === 'calendar' || detail.type === 'single-calendar' ? 'sm:max-w-[600px]' : 'sm:max-w-[425px]'}>
        {detail.type !== 'calendar' && detail.type !== 'single-calendar' && (
          <DialogHeader>
            <DialogTitle>{detail.question}</DialogTitle>
          </DialogHeader>
        )}
        <div className={detail.type === 'calendar' || detail.type === 'single-calendar' ? '' : 'py-4'}>
          {renderInput()}
        </div>
        {detail.type !== 'calendar' && detail.type !== 'single-calendar' && (
          <DialogFooter>
            <Button onClick={handleSave}>저장</Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}

