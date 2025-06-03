'use client';
import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from 'date-fns';
import "../styles/sliderStyles.css";

// Type definitions
type QuestionOption = {
  value: string;
  label: string;
  icon: string;
};

type Question = {
  type: 'text' | 'textarea' | 'static' | 'options' | 'slider' | 'date';
  question: string;
  key: string;
  icon: string;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  options?: QuestionOption[];
  formatValue?: (value: any) => string;
  minDate?: string;
};

// Questions configuration
const questions: Question[] = [
  {
    type: "text",
    question: "What is the job title?",
    key: "title",
    icon: "📝"
  },
  {
    type: "textarea",
    question: "Describe the job in detail",
    key: "description",
    icon: "📝"
  },
  {
    type: "static",
    question: "Purpose of the job ?",
    options: [
      { value: "music_video", label: "Music Video", icon: "🎵" },
      { value: "advertising", label: "Advertising / PR", icon: "📢" },
      { value: "photo_shoot", label: "Photo Shoot", icon: "📸" },
      { value: "youtube", label: "YouTube", icon: "▶️" },
      { value: "drama_movie", label: "Drama / Movie", icon: "🎬" },
      { value: "etc", label: "Other", icon: "📝" }
    ],
    key: "shootingType",
    icon: "🎥"
  },
  {
    type: "slider",
    question: "Daily working hours ?",
    min: 1,
    max: 10,
    step: 1,
    unit: "hour(s)",
    key: "hours",
    icon: "⏱️",
    formatValue: (value) => `${value} hour${value > 1 ? 's' : ''}`
  },
  {
    type: "slider",
    question: "How many models required?",
    min: 1,
    max: 10,
    step: 1,
    unit: "model(s)",
    key: "modelsRequired",
    icon: "👗",
    formatValue: (value) => `${value} model${value > 1 ? 's' : ''}`
  },
  {
    type: "options",
    question: "Where is the country of use?",
    options: [
      { value: "domestic", label: "Domestic", icon: "🏠" },
      { value: "international", label: "International", icon: "✈️" }
    ],
    key: "scope",
    icon: "🌍"
  },
  {
    type: "date",
    question: "When is the expected shooting start date?",
    key: "expected_shooting_start_date",
    icon: "📅",
    minDate: new Date().toISOString().split('T')[0], // Today's date as minimum
    formatValue: (value) => format(new Date(value), 'yyyy-MM-dd')
  },
  {
    type: "date",
    question: "When is the expected shooting end date?",
    key: "expected_shooting_end_date",
    icon: "📅",
    minDate: new Date().toISOString().split('T')[0], // Today's date as minimum
    formatValue: (value) => format(new Date(value), 'yyyy-MM-dd')
  },
  {
    type: "date",
    question: "What is the application deadline?",
    key: "deadline",
    icon: "⌛",
    minDate: new Date().toISOString().split('T')[0], // Today's date as minimum
    formatValue: (value) => format(new Date(value), 'yyyy-MM-dd')
  },
  {
    type: "options",
    question: "What is the recruitment gender?",
    options: [
      { value: "male", label: "Male", icon: "👨" },
      { value: "female", label: "Female", icon: "👩" },
      { value: "both", label: "Male + Female", icon: "👥" },
      { value: "others", label: "Others", icon: "⭐" }
    ],
    key: "gender",
    icon: "👤"
  },
  {
    type: "slider",
    question: "What is the budget range?",
    min: 1000,
    max: 100000,
    step: 1000,
    unit: "Won",
    key: "budget",
    icon: "💰",
    formatValue: (value) => `${value.toLocaleString()} Won`
  },
  {
    type: "options",
    question: "Will there be exposure?",
    options: [
      { value: "true", label: "Yes", icon: "✔️" },
      { value: "false", label: "No", icon: "❌" }
    ],
    key: "exposure",
    icon: "🌟"
  },
  {
    type: "AdditionalInfo",
    question: "Additional Information",
    key: "additionalInfo",
    icon: "📝"
  }
];

const ShootingForm: React.FC = () => {
  // State management
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [answeredQuestions, setAnsweredQuestions] = useState<any[]>([]);
  const [isValid, setIsValid] = useState(false);
  const [showError, setShowError] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [aiResponses, setAiResponses] = useState<Record<string, string>>({});

  // Validate current step
  useEffect(() => {
    const currentQuestion = questions[currentStep];
    if (!currentQuestion) return;

    const value = formData[currentQuestion.key];
    setIsValid(value !== undefined && value !== '');
  }, [currentStep, formData]);

  // Track answered questions
  useEffect(() => {
    const answered = questions
      .filter(q => formData[q.key] !== undefined && formData[q.key] !== '')
      .map(q => ({
        key: q.key,
        question: q.question,
        answer: formData[q.key]
      }));
    setAnsweredQuestions(answered);
  }, [formData]);

  // Fetch AI-generated content
  const fetchJobDescription = useCallback(async (draft: string) => {
    if (!draft.trim()) return null;

    try {
      const response = await fetch('/api/fetchGenAi', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          context: draft,
          prompt: 'Generate a small job description using the draft provided (no emoji, no bold text, 1-2 lines) '
         })
      });

      if (!response.ok) {
        throw new Error('Failed to fetch AI response');
      }

      const data = await response.json();
      return data.generatedText || null;
    } catch (error) {
      console.error('AI Generation Error:', error);
      return null;
    }
  }, []);

  //Fetch AI-generated additional Info
  const fetchAdditionalInfo = useCallback(async (formData: Record<string, any>) => {
    if (!formData || Object.keys(formData).length === 0) return null;
  
    try {
      // Construct a comprehensive prompt using all form data
      const prompt = `
        Generate a professional and concise summary based on the following job details:
  
        Job Title: ${formData.title || 'Not specified'}
        Job Description: ${formData.description || 'No description provided'}
        
        Shooting Details:
        - Type of Shooting: ${formData.shootingType || 'Not specified'}
        - Content Type: ${formData.contentType || 'Not specified'}
        - Shooting Duration: ${formData.hours ? `${formData.hours} hour(s)` : 'Not specified'}
        - Number of Models: ${formData.modelsRequired || 'Not specified'}
        
        Scope and Logistics:
        - Usage Scope: ${formData.scope || 'Not specified'}
        - Expected Shooting Date: ${formData.expected_start_date || 'Not specified'}
        - Expected Shooting End Date: ${formData.expected_end_date || 'Not specified'}
        - Deadline: ${formData.deadline || 'Not specified'}
        
        Talent Requirements:
        - Gender Preference: ${formData.gender || 'Not specified'}
        
        Budget and Exposure:
        - Budget: ${formData.budget ? `${formData.budget.toLocaleString()} Won` : 'Not specified'}
        - Exposure Opportunity: ${formData.exposure === 'true' ? 'Yes' : 'No'}
        
        Additional Context:
        ${formData.additionalInfo || 'No additional information provided'}
  
        Please generate a professional, concise summary that highlights the key aspects of this job, focusing on the most important details and potential opportunities.
      `;
  
      const response = await fetch('/api/fetchGenAi', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          prompt: prompt,
          context: 'Generate a professional job summary'
        })
      });
  
      if (!response.ok) {
        throw new Error('Failed to fetch AI-generated additional info');
      }
  
      const data = await response.json();
      return data.generatedText || null;
    } catch (error) {
      console.error('Error generating additional info:', error);
      return null;
    }
  }, []);

  // Handle AI content generation
  const handleAIGeneration = async (key: string, currentInput: string) => {
    try {
      setLoading(prev => ({ ...prev, [key]: true }));
      
      const generatedText = await fetchJobDescription(currentInput);
      
      if (generatedText) {
        setAiResponses(prev => ({ ...prev, [key]: generatedText }));
      } else {
        throw new Error('Failed to generate AI suggestion');
      }
    } catch (error) {
      console.error('AI Generation Error:', error);
      alert('An error occurred while generating AI suggestion');
    } finally {
      setLoading(prev => {
        const newLoading = { ...prev };
        delete newLoading[key];
        return newLoading;
      });
    }
  };

  //handle additional info generation

  const generateAdditionalInfo = async () => {
    try {
      setLoading(prev => ({ ...prev, additionalInfo: true }));

      const aiGeneratedSummary = await fetchAdditionalInfo(formData);

      if (aiGeneratedSummary) {
        setAiResponses(prev => ({
          ...prev,
          additionalInfo: aiGeneratedSummary
        }));
      } else {
        throw new Error('Could not generate AI summary');
      }
    } catch (error) {
      console.error('Additional Info Generation Error:', error);
      alert('Failed to generate additional information summary');
    } finally {
      setLoading(prev => {
        const newLoading = { ...prev };
        delete newLoading.additionalInfo;
        return newLoading;
      });
    }
  };

  // Handle form submission
  const handleSubmit = async () => {
    try {
      const submissionData = {
        ...formData,
        submittedAt: new Date().toISOString()
      };

      const response = await fetch('/api/submitJob', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(submissionData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Submission failed');
      }

      // Move to success step
      setCurrentStep(questions.length);
    } catch (error) {
      console.error('Submission error:', error);
      setSubmissionError(error instanceof Error ? error.message : 'An unknown error occurred');
    }
  };

  // Handle next step navigation
  const handleNext = () => {
    if (!isValid) {
      setShowError(true);
      return;
    }

    if (currentStep === questions.length - 1) {
      handleSubmit();
    } else {
      setCurrentStep(prev => prev + 1);
      setShowError(false);
    }
  };

  // Custom Slider Component
  const CustomSlider: React.FC<{
    question: Question;
    value: number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  }> = ({ question, value, onChange }) => {
    const percentage = ((value - (question.min || 0)) / ((question.max || 1) - (question.min || 0))) * 100;

    return (
      <div className="w-full">
        <div className="relative">
          <input
            type="range"
            min={question.min}
            max={question.max}
            value={value}
            onChange={onChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #3B82F6 ${percentage}%, #E5E7EB ${percentage}%)`
            }}
          />
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
            <span className="bg-blue-500 text-white px-2 py-1 rounded text-sm">
              {question.formatValue ? question.formatValue(value) : value}
            </span>
          </div>
        </div>
        <div className="flex justify-between mt-4 text-sm text-gray-500">
          <span>{question.min} {question.unit}</span>
          <span>{question.max} {question.unit}</span>
        </div>
      </div>
    );
  };

  // Render question based on type
  const renderQuestion = (question: Question) => {
    switch (question.type) {
      case "slider":
        return (
          <CustomSlider
            question={question}
            value={(formData[question.key] as number) || (question.min || 1)}
            onChange={(e) => setFormData({
              ...formData,
              [question.key]: parseInt(e.target.value)
            })}
          />
        );

      case "static":
      case "options":
        return (
          <div className="grid grid-cols-2 gap-4">
            {question.options?.map((option) => (
              <button
                key={option.value}
                onClick={() => setFormData({
                  ...formData,
                  [question.key]: option.label
                })}
                className={`
                  p-4 rounded-lg border-2 transition-all
                  ${formData[question.key] === option.value
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-200'}
                `}
              >
                <span className="text-lg mb-2">{option.icon}</span>
                <span className="block text-sm font-medium">{option.label}</span>
              </button>
            ))}
          </div>
        );

      case "date":
        return (
          <input
            type="date"
            value={formData[question.key] || ''}
            min={format(new Date(), 'yyyy-MM-dd')}
            onChange={(e) => setFormData({
              ...formData,
              [question.key]: e.target.value
            })}
            className="w-full p-3 border-2 rounded-lg focus:border-blue-500 outline-none"
            aria-label={question.question}
          />
        );

      case "textarea":
        return (
          <div className="relative">
            <textarea
              value={formData[question.key] || ''}
              onChange={(e) => setFormData({
                ...formData,
                [question.key]: e.target.value
              })}
              className="w-full p-3 border-2 rounded-lg focus:border-blue-500 outline-none"
              rows={4}
              aria-label={question.question}
            />

            <button
              onClick={() => handleAIGeneration(question.key, formData[question.key])}
              className={`mt-2 px-2 py-1 flex items-center gap-2 rounded-lg transition-colors border-2 border-teal-400
                ${loading[question.key] ? "bg-teal-400 cursor-not-allowed" : "bg-teal-100"} text-black`}
              disabled={loading[question.key]}
              aria-label="Improve text with AI"
            >
              {loading[question.key] ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8z"
                    />
                  </svg>
                  Improving...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Improve with AI
                  <img
                    width="14"
                    height="14"
                    src="https://img.icons8.com/forma-light-filled/24/fantasy.png"
                    alt="magic wand icon"
                  />
                </span>
              )}
            </button>


            {aiResponses[question.key] && (
              <p className="mt-2 text-sm text-gray-600 bg-gray-100 p-2 rounded flex space-x-2">
                <span>
                  <strong>AI Suggestion:</strong> {aiResponses[question.key]}
                </span>

                <button
                  onClick={() => navigator.clipboard.writeText(aiResponses[question.key])}
                  aria-label="Copy AI suggestion"
                >
                  <img width="24" height="24" src="https://img.icons8.com/fluency-systems-regular/48/copy--v1.png" alt="copy--v1"/>
                </button>
              </p>
            )}
          </div>
        );

        case "AdditionalInfo":
          return (
            <div className="relative">
              <textarea
                value={formData[question.key] || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  [question.key]: e.target.value
                })}
                className="w-full p-3 border-2 rounded-lg focus:border-blue-500 outline-none"
                rows={4}
                aria-label={question.question}
              />
  
              <button
              onClick={() => generateAdditionalInfo()}
              className={`mt-2 px-2 py-1 flex items-center gap-2 rounded-lg transition-colors border-2 border-teal-400
                ${loading[question.key] ? "bg-teal-400 cursor-not-allowed" : "bg-teal-100"} text-black`}
              disabled={loading[question.key]}
              aria-label="Generate with AI"
            >
              {loading[question.key] ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8z"
                    />
                  </svg>
                  Generating...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Generate with AI
                  <img
                    width="24"
                    height="24"
                    src="https://img.icons8.com/forma-light-filled/24/fantasy.png"
                    alt="magic wand icon"
                  />
                </span>
              )}
            </button>
  
              {aiResponses[question.key] && (
                <p className="mt-2 text-sm text-gray-600 bg-gray-100 p-2 rounded flex space-x-2">
                <span>
                  <strong>AI Suggestion:</strong> {aiResponses[question.key]}
                </span>

                <button
                  onClick={() => navigator.clipboard.writeText(aiResponses[question.key])}
                  aria-label="Copy AI suggestion"
                >
                  <img width="24" height="24" src="https://img.icons8.com/fluency-systems-regular/48/copy--v1.png" alt="copy--v1"/>
                </button>
              </p>
              )}
            </div>
          );

      case "text":
        return (
          <input
            type="text"
            value={formData[question.key] || ''}
            onChange={(e) => setFormData({
              ...formData,
              [question.key]: e.target.value
            })}
            className="w-full p-3 border-2 rounded-lg focus:border-blue-500 outline-none"
            aria-label={question.question}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-3/4 h-full mx-auto border border-gray-800 rounded-2xl">
      <AnimatePresence mode="wait">
        {currentStep < questions.length ? (
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            {/* Progress bar */}
            <div className="mb-8">
              <div className="h-2 bg-gray-200 rounded-full">
                <div
                  className="h-full bg-green-500 rounded-full transition-all"
                  style={{ width: `${(currentStep / questions.length) * 100}%` }}
                />
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Question {currentStep + 1} of {questions.length}
              </p>
            </div>

            {/* Question */}
            <h2 className="text-xl font-semibold mb-6">
              {questions[currentStep].icon} {questions[currentStep].question}
            </h2>

            {/* Question content */}
            {renderQuestion(questions[currentStep])}

            {/* Error message */}
            {showError && (
              <p className="text-red-500 text-sm mt-2">
                Please select an option to continue
              </p>
            )}

            {/* Submission error message */}
            {submissionError && (
              <p className="text-red-500 text-sm mt-2">
                {submissionError}
              </p>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="px-6 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-600 hover:text-white"
                  aria-label="Previous question"
                >
                  Back
                </button>
              )}
              <button
                onClick={handleNext}
                className="ml-auto px-6 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-600 hover:text-white transition-colors"
                aria-label={currentStep === questions.length - 1 ? 'Submit form' : 'Next question'}
              >
                {currentStep === questions.length - 1 ? 'Submit' : 'Next'}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-8 bg-white rounded-2xl shadow-xl"
          >
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="text-2xl font-semibold mb-4">Thank you!</h2>
            <p className="text-gray-600">Your job has been submitted successfully.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ShootingForm;