'use client'
import { useState } from "react";
import { Slider } from "@nextui-org/slider";
import {CheckboxGroup, Checkbox} from "@heroui/checkbox";
import { DatePicker } from "@nextui-org/date-picker";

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

// Slider Section Component
const SliderSection = ({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit: string;
}) => (
  <div className="w-full">
    <div className="p-2 flex flex-col items-start justify-center gap-4">
      <label className="text-sm font-bold">
        {label}
      </label>
      <div className="flex w-full space-x-2 items-center">
        <span className="text-gray-700 text-sm font-medium">{min}</span>
        <Slider
          classNames={{
            base: "max-w-md",
            filler: "bg-black",
            thumb: ["bg-black hover:scale-110 transition-transform"],
            step: "data-[in-range=true]:bg-black/30",
          }}
          defaultValue={value}
          value={value}
          maxValue={max}
          minValue={min}
          step={step}
          onChange={(value) => onChange(value as number)}
        />
        <span className="text-gray-700 text-sm font-medium">{max}</span>
      </div>
      <div className="text-sm text-gray-600">
        {value} {unit}
      </div>
    </div>
  </div>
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
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 space-y-6 bg-white rounded-xl shadow-lg">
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
        <div>
          <label className="text-sm font-bold block mb-2">Expected Shooting Date</label>
          <input
            type="date"
            className="w-full p-2 border rounded-lg"
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => updateFormData('expectedDate', new Date(e.target.value))}
          />
        </div>
        <div>
          <label className="text-sm font-bold block mb-2">Deadline for Recruitment</label>
          <input
            type="date"
            className="w-full p-2 border rounded-lg"
            min={new Date().toISOString().split('T')[0]}
            max={formData.expectedDate?.toISOString().split('T')[0]}
            onChange={(e) => updateFormData('deadlineDate', new Date(e.target.value))}
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        className="w-full py-3 px-4 bg-[#82E0D4] text-black rounded-lg
          hover:bg-[#6BC4B8] transition-colors duration-200
          focus:outline-none focus:ring-2 focus:ring-[#82E0D4] focus:ring-offset-2"
      >
        Inquire Now
      </button>
    </div>
  );
}