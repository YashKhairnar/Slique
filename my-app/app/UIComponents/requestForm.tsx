'use client'
import { useState } from "react";
<<<<<<< HEAD
import {Slider} from "@heroui/slider";
import {CheckboxGroup, Checkbox} from "@heroui/checkbox";
import {RangeCalendar} from "@heroui/calendar";
import {today, getLocalTimeZone} from "@internationalized/date";

// Constants
const FORM_CONFIG = {
  shootingType: ['Photo', 'Video', 'Film', 'Other'],
  countryOfUse: ['Domestic', 'International'],
  shootingLocation: ['Seoul', 'Gyeonggi/Metropolitan', 'Province', 'Other'],
  usage: {
    options: [
      { label: "Digital", value: "digital" },
      { label: "Sponsored Ads", value: "sponsored-ads" },
      { label: "Print", value: "print" },
      { label: "Social Media", value: "social-media" },
      { label: "Television", value: "television" }
    ]
  },
  hours: {
    min: 4,
    max: 12,
    default: 5
  },
  period: {
    min: 3,
    max: 12,
    step: 3,
    default: 3
  }
} as const;

// Types
interface FormData {
  shootingHours: number;
  shootingType: string[];
  usagePurpose: string[];
  usagePeriod: number;
  countryOfUse: string[];
  shootingLocation: string[];
  expectedDate: Date | null;
  deadlineDate: Date | null;
}

// Button Component
const SelectionButton = ({ 
  label, 
  isSelected, 
  onClick 
}: { 
  label: string; 
  isSelected: boolean; 
  onClick: () => void; 
}) => (
  <button
    onClick={onClick}
    className={`
      p-2 m-1 border rounded-lg transition-all duration-200
      ${isSelected 
        ? 'bg-black text-white' 
        : 'bg-white text-black hover:bg-black hover:text-white'}
      focus:outline-none focus:ring-2 focus:ring-blue-300
    `}
  >
    {label}
  </button>
);


const SliderSection = ({
  label,
  value,
  min,
  max,
  step = 1,
  unit
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
}) => (
  <>
  <Slider
    className="w-full font-bold"
    color="foreground"
    defaultValue={min}
    label= {label}
    maxValue={max}
    minValue={min}
    showSteps={true}
    size="md"
    step={step}
    getValue={(hours) => `${hours} ${unit}`}
    />
  </>
);

// Usage Selection Component
const UsageSelection = ({ 
  selectedUsage, 
  onUsageChange 
}: { 
  selectedUsage: string[],
  onUsageChange: (values: string[]) => void 
}) => {
  return (
      <CheckboxGroup
        label="Usage Purpose"
        color="primary"
        value={selectedUsage}
        onValueChange={onUsageChange}
        orientation="horizontal"
        className="gap-1 font-bold"
      >
        {FORM_CONFIG.usage.options.map((option) => (
          <Checkbox 
            key={option.value} 
            value={option.value}
            className="font-normal text-sm"
          >
            {option.label}
          </Checkbox>
        ))}
      </CheckboxGroup>
  );
};

export default function RequestForm() {
  const [formData, setFormData] = useState<FormData>({
    shootingHours: FORM_CONFIG.hours.default,
    shootingType: [],
    usagePurpose: [],
    usagePeriod: FORM_CONFIG.period.default,
    countryOfUse: [],
    shootingLocation: [],
    expectedDate: null,
    deadlineDate: null
  });

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleSelection = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }));
  };

  const handleSubmit = async () => {
    try {
      // Add validation
      if (formData.shootingType.length === 0) {
        alert('Please select at least one shooting type');
        return;
      }
      if (formData.usagePurpose.length === 0) {
        alert('Please select at least one usage purpose');
        return;
      }
      if (!formData.expectedDate) {
        alert('Please select an expected shooting date');
        return;
      }
      if (!formData.deadlineDate) {
        alert('Please select a deadline date');
        return;
      }

      console.log('Form submitted:', formData);
      // Add your API call here
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error submitting form. Please try again.');
    }
=======

export default function RequestForm() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleModalOpen = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = () => {
    console.log("Submitted message:", message);
    setIsModalOpen(false);
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 space-y-6 bg-white rounded-xl shadow-lg">
<<<<<<< HEAD
      {/* Shooting Hours Slider */}
      <SliderSection
        label="Shooting Hours"
        value={formData.shootingHours}
        onChange={(value) => updateFormData('shootingHours', value)}
        min={FORM_CONFIG.hours.min}
        max={FORM_CONFIG.hours.max}
        unit="hours"
      />

      {/* Shooting Type Selection */}
      <div className="space-y-2">
        <label className="text-sm font-bold">Shooting Type</label>
        <div className="flex flex-wrap gap-2">
          {FORM_CONFIG.shootingType.map((type) => (
            <SelectionButton
              key={type}
              label={type}
              isSelected={formData.shootingType.includes(type)}
              onClick={() => toggleSelection('shootingType', type)}
            />
          ))}
        </div>
      </div>

      {/* Usage Selection */}
      <UsageSelection
        selectedUsage={formData.usagePurpose}
        onUsageChange={(selected) => updateFormData('usagePurpose', selected)}
      />

      {/* Usage Period Slider */}
      <SliderSection
        label="Usage Period"
        value={formData.usagePeriod}
        onChange={(value) => updateFormData('usagePeriod', value)}
        min={FORM_CONFIG.period.min}
        max={FORM_CONFIG.period.max}
        step={FORM_CONFIG.period.step}
        unit="months"
      />

      {/* Country of Use Selection */}
      <div className="space-y-2">
        <label className="text-sm font-bold">Country of Use</label>
        <div className="flex flex-wrap gap-2">
          {FORM_CONFIG.countryOfUse.map((country) => (
            <SelectionButton
              key={country}
              label={country}
              isSelected={formData.countryOfUse.includes(country)}
              onClick={() => toggleSelection('countryOfUse', country)}
            />
          ))}
        </div>
      </div>

      {/* Shooting Location Selection */}
      <div className="space-y-2">
        <label className="text-sm font-bold">Shooting Location</label>
        <div className="flex flex-wrap gap-2">
          {FORM_CONFIG.shootingLocation.map((location) => (
            <SelectionButton
              key={location}
              label={location}
              isSelected={formData.shootingLocation.includes(location)}
              onClick={() => toggleSelection('shootingLocation', location)}
            />
          ))}
        </div>
      </div>

      {/* Date Selection */}
      <div className="space-y-4">
          <label className="text-sm font-bold block mb-2">Expected Shooting Date</label>
          <RangeCalendar aria-label="Date (No Selection)" />
      
          <label className="text-sm font-bold block mb-2">Deadline for Recruitment</label>
          <div className="flex gap-x-4">
          <RangeCalendar
            aria-label="Date (Uncontrolled)"
            defaultValue={{
              start: today(getLocalTimeZone()),
              end: today(getLocalTimeZone()).add({weeks: 1}),
            }}
          />
    </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
=======
      <button
        onClick={handleModalOpen}
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
        className="w-full py-3 px-4 bg-[#82E0D4] text-black rounded-lg
          hover:bg-[#6BC4B8] transition-colors duration-200
          focus:outline-none focus:ring-2 focus:ring-[#82E0D4] focus:ring-offset-2"
      >
<<<<<<< HEAD
        Inquire Now
      </button>
    </div>
  );
}
=======
        Invite Model
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-lg w-full">
            <h2 className="text-xl font-bold mb-4">Write a Message to the Company</h2>
            <textarea
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#82E0D4] focus:outline-none"
              placeholder="Type your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <div className="flex justify-end gap-4 mt-4">
              <button
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded"
                onClick={handleModalClose}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded"
                onClick={handleSubmit}
              >
                Submit Application
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
