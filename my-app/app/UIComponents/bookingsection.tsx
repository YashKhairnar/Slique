'use client'
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Calendar, Crown, X } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CalendarModal } from "./calender-modal"
import { format } from "date-fns"
import { Slider } from "@/components/ui/slider"
import { useRouter } from 'next/navigation'

const usagePurposes = [
  "Digital", "Digital + Sponsored Ads", "Outdoor Ads", "TV Home Shopping",
  "Magazine", "Portrait", "TV Commercial"
]

export function BookingSection() {
  const router = useRouter()

  const handleSubmit = () => {
    const bookingData = {
      shootingTime,
      shootingType,
      usagePeriod,
      country,
      selectedPurposes,
      location,
      otherOptions,
      selectedDate: selectedDate ? {
        from: selectedDate.from.toISOString(),
        to: selectedDate.to.toISOString()
      } : null,
      recruitmentDeadline: recruitmentDeadline ? recruitmentDeadline.toISOString() : null,
    }
    const queryString = encodeURIComponent(JSON.stringify(bookingData))
    router.push(`/model-recruitment-summary?bookingData=${queryString}`)
  }

  const [selectedPurposes, setSelectedPurposes] = useState<string[]>([])
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState<{ from: Date; to: Date } | undefined>()
  const [recruitmentDeadline, setRecruitmentDeadline] = useState<Date | undefined>()
  const [isDeadlineCalendarOpen, setIsDeadlineCalendarOpen] = useState(false)
  const [shootingTime, setShootingTime] = useState(5)
  const [shootingType, setShootingType] = useState<string[]>([])
  const [usagePeriod, setUsagePeriod] = useState(6)
  const [country, setCountry] = useState<string[]>([])
  const [location, setLocation] = useState<string[]>([])
  const [otherOptions, setOtherOptions] = useState<string[]>([])

  const toggleSelection = (array: string[], setArray: React.Dispatch<React.SetStateAction<string[]>>, item: string) => {
    setArray(prev => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    )
  }

  return (
    <div className="bg-white rounded-lg p-6 space-y-4">
      {/* 기존 코드 유지 */}
      
      <div className="space-y-3">
        <div>
          <h4 className="font-medium mb-2">Shooting Time</h4>
          <Slider
            min={3}
            max={10}
            step={1}
            value={[shootingTime]}
            onValueChange={(value) => setShootingTime(value[0])}
          />
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>3시간</span>
            <span>{shootingTime}시간</span>
            <span>10시간</span>
          </div>
        </div>

        <div>
          <h4 className="font-medium mb-2">Shooting Type</h4>
          <div className="grid grid-cols-4 gap-2">
            {['Photo', 'Video', 'Film', 'Other'].map((type) => (
              <Button
                key={type}
                variant={shootingType.includes(type) ? "default" : "outline"}
                onClick={() => toggleSelection(shootingType, setShootingType, type)}
                className="w-full"
              >
                {type}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium mb-2">Usage Period</h4>
          <Slider
            min={1}
            max={12}
            step={1}
            value={[usagePeriod]}
            onValueChange={(value) => setUsagePeriod(value[0])}
          />
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>months</span>
            <span>{usagePeriod}months</span>
            <span>12 months</span>
          </div>
        </div>

        <div>
          <h4 className="font-medium mb-2">Country of Use</h4>
          <div className="flex gap-2">
            {['Domestic', 'International'].map((c) => (
              <Button
                key={c}
                variant={country.includes(c) ? "default" : "outline"}
                onClick={() => toggleSelection(country, setCountry, c)}
              >
                {c}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium mb-2">Usage Purpose (Multiple Selection Possible)</h4>
          <Select
            value={selectedPurposes.join(',')}
            onValueChange={(value) => setSelectedPurposes(value.split(','))}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Purpose of Use" />
            </SelectTrigger>
            <SelectContent>
              {usagePurposes.map((purpose) => (
                <SelectItem key={purpose} value={purpose}>
                  {purpose}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {selectedPurposes.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {selectedPurposes.map((purpose) => (
                <span key={purpose} className="bg-gray-100 px-2 py-1 rounded-lg text-sm flex items-center gap-1">
                  {purpose}
                  <button onClick={() => setSelectedPurposes(prev => prev.filter(p => p !== purpose))}>
                    <X className="h-4 w-4" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div>
          <h4 className="font-medium mb-2">Shooting Location</h4>
          <div className="grid grid-cols-2 gap-3">
            {['Seoul', 'Gyeonggi/Metropolitan', 'Province', 'Other'].map((loc) => (
              <Button
                key={loc}
                variant={location.includes(loc) ? "default" : "outline"}
                onClick={() => toggleSelection(location, setLocation, loc)}
              >
                {loc}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium mb-2">Other Options</h4>
          <div className="flex flex-wrap gap-2">
            {['No Exposure', 'Multiple Brands'].map((option) => (
              <Button
                key={option}
                variant={otherOptions.includes(option) ? "default" : "outline"}
                onClick={() => toggleSelection(otherOptions, setOtherOptions, option)}
              >
                {option}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium mb-2">Expected Shooting Date</h4>
          <Button
            variant="outline"
            className="w-full flex items-center gap-2 px-4 py-3"
            onClick={() => setIsCalendarOpen(true)}
          >
            <Calendar className="h-5 w-5" />
            <span>
              {selectedDate
                ? selectedDate.to && selectedDate.to !== selectedDate.from
                  ? `${format(selectedDate.from, 'yyyy-MM-dd')} ~ ${format(selectedDate.to, 'yyyy-MM-dd')}`
                  : format(selectedDate.from, 'yyyy-MM-dd')
                : 'Select dates'}
            </span>
          </Button>
        </div>

        <div>
          <h4 className="font-medium mb-2">Deadline for Recruitment</h4>
          <Button
            variant="outline"
            className="w-full flex items-center gap-2 px-4 py-3"
            onClick={() => setIsDeadlineCalendarOpen(true)}
          >
            <Calendar className="h-5 w-5" />
            <span>
              {recruitmentDeadline
                ? format(recruitmentDeadline, 'yyyy-MM-dd')
                : 'Select date'}
            </span>
          </Button>
        </div>

        <div>
          <Button 
            className="w-full py-4 text-base bg-[#2DD4BF] hover:bg-[#14B8A6] text-white"
            onClick={handleSubmit}
          >
            Inquire Now
          </Button>
        </div>
      </div>
      <CalendarModal
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
        onSelect={(date) => {
          setSelectedDate(date as { from: Date; to: Date })
          setIsCalendarOpen(false)
        }}
        selectedDate={selectedDate}
      />
      <CalendarModal
        isOpen={isDeadlineCalendarOpen}
        onClose={() => setIsDeadlineCalendarOpen(false)}
        onSelect={(date) => {
          if (date && 'from' in date) {
            setRecruitmentDeadline(date.from)
            setIsDeadlineCalendarOpen(false)
          }
        }}
        selectedDate={recruitmentDeadline ? { from: recruitmentDeadline, to: recruitmentDeadline } : undefined}
        type="single-calendar"
      />
    </div>
  )
}

