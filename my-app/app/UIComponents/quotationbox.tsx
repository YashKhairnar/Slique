'use client';
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from 'date-fns';
import "../styles/sliderStyles.css";
import { FaCalendarAlt } from 'react-icons/fa'; // Import calendar icon
import CustomDatePicker from '../UIComponents/CalendarSelect'; // Make sure the correct path is provided
import QuotationSum from './QuotationSum';

const ShootingForm = () => {
  const [showShootingForm, setShowShootingForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [showCustomDatePicker, setShowCustomDatePicker] = useState(false);

  const questions = [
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
      question: "What were you shooting?",
      options: [
        { value: "music_video", label: "Music Video", icon: "🎵" },
        { value: "advertising", label: "Advertising / PR", icon: "📢" },
        { value: "photo_shoot", label: "Photo Shoot", icon: "📸" },
        { value: "youtube", label: "YouTube", icon: "▶️" },
        { value: "drama_movie", label: "Drama / Movie", icon: "🎬" },
        { value: "etc", label: "Etc", icon: "📝" }
      ],
      key: "shootingType",
      icon: "🎥"
    },
    {
      type: "static",
      question: "What's the type of shooting?",
      options: [
        { value: "photo", label: "Photo", icon: "📷" },
        { value: "video", label: "Video", icon: "🎥" },
        { value: "film", label: "Film", icon: "🎬" },
        { value: "etc", label: "Etc", icon: "📝" }
      ],
      key: "contentType",
      icon: "🎯"
    },
    {
      type: "slider",
      question: "How long is the shooting time?",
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
      question: "When is the expected date?",
      key: "expected_shooting_data_range",
      icon: "📅",
      minDate: new Date().toISOString().split('T')[0], // Today's date as minimum
      formatValue: (value) => format(new Date(value), 'yyyy-MM-dd')
    },
    {
      type: "date",
      question: "What is the deadline?",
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
      type: "textarea",
      question: "Additional Information",
      key: "additionalInfo",
      icon: "📝"
    }
  ];

<<<<<<< HEAD
  const initialSliderValues = questions
    .filter((q) => q.type === "slider")
    .reduce((acc, q) => {
      acc[q.key] = q.min;
      return acc;
    }, {});

  const [currentStep, setCurrentStep] = useState(0);
  const [chatLog, setChatLog] = useState([]);
  const [sliderValues, setSliderValues] = useState(initialSliderValues);
  const [selectedOptions, setSelectedOptions] = useState({});
=======
  // State management
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [showError, setShowError] = useState(false);
  const [submissionError, setSubmissionError] = useState(null); // New state for submission errors
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d

  // Validate current step
  useEffect(() => {
    const currentQuestion = questions[currentStep];
    if (!currentQuestion) return;

    const value = formData[currentQuestion.key];
    setIsValid(!!value);
  }, [currentStep, formData]);

  // Handle form submission
  const handleSubmit = async () => {
    try {
      // Add timestamp and user info
      const submissionData = {
        ...formData,
      };
      console.log(submissionData)
      // Send the data to the API endpoint
      const response = await fetch('/api/submitJob', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(submissionData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Network response was not ok');
      }

      // Show success message
      setCurrentStep(questions.length);
    } catch (error) {
      console.error('Submission error:', error);
      setSubmissionError(error.message);
    }
  };

  // Handle next step
  const handleNext = () => {
    if (!isValid) {
      setShowError(true);
      return;
    }

<<<<<<< HEAD
    if (currentQuestion.type === "slider") {
      const percentage = ((sliderValues[currentQuestion.key] - currentQuestion.min) / (currentQuestion.max - currentQuestion.min)) * 100;
=======
    if (currentStep === questions.length - 1) {
      handleSubmit();
    } else {
      setCurrentStep(prev => prev + 1);
      setShowError(false);
    }
  };
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d

  // Custom Slider Component
  const CustomSlider = ({ question, value, onChange }) => {
    const percentage = ((value - question.min) / (question.max - question.min)) * 100;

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
              {question.formatValue(value)}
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
  const renderQuestion = (question) => {
    switch (question.type) {
      case "slider":
        return (
          <CustomSlider
            question={question}
            value={formData[question.key] || question.min}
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
            {question.options.map((option) => (
              <button
                key={option.value}
                onClick={() => setFormData({
                  ...formData,
                  [question.key]: option.value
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
<<<<<<< HEAD
        </div>
      );
    } else if (currentQuestion.type === "date") {
      return (
        <div>
          <p className="text-sm font-normal text-gray-800 bg-[#f3f3f3] p-4 rounded-lg text-left inline-block">
            {currentQuestion.question}
          </p>
          <div className="mt-4 flex items-center space-x-4">
            <input
              type="text"
              value={selectedDate}
              readOnly
              placeholder="Select a date"
              className="border border-gray-300 rounded-lg p-2 w-full"
            />
            <button
              onClick={() => setShowCustomDatePicker(true)} // Show the CustomDatePicker
              className="p-2 bg-gray-200 rounded-lg text-gray-600"
            >
              <FaCalendarAlt /> {/* Calendar icon */}
            </button>
          </div>

          {showCustomDatePicker && (
            <CustomDatePicker
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              closeDatePicker={() => setShowCustomDatePicker(false)}
            />
          )}
        </div>
      );
    }
=======
        );
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d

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
          />
        );

      case "textarea":
        return (
          <textarea
            value={formData[question.key] || ''}
            onChange={(e) => setFormData({
              ...formData,
              [question.key]: e.target.value
            })}
            className="w-full p-3 border-2 rounded-lg focus:border-blue-500 outline-none"
            rows={4}
          />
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
          />
        );

      default:
        return null;
    }
  };

  return (
<<<<<<< HEAD
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      {/* Render only when there are questions left */}
      {currentStep < questions.length && (
        <div className="mb-6 p-4 bg-white rounded-lg shadow-inner flex flex-col space-y-4">
          {/* Display chat log */}
          {chatLog.map((log, index) => (
            <div key={index}>
              <div>
                <p className="text-sm font-normal text-gray-800 bg-[#f3f3f3] p-4 rounded-lg text-left inline-block">
                  {log.question}
                </p>
              </div>
              <div className="mt-2 flex justify-end">
                <p className="text-sm font-normal text-gray-800 bg-[#dbeafe] p-4 rounded-lg text-left inline-block">
                  {log.answer}
                </p>
              </div>
            </div>
          ))}
  
          {/* Render the current question */}
          {renderCurrentQuestion()}
        </div>
      )}
  
      {/* Render QuotationSum only when all questions are answered */}
      {currentStep >= questions.length && <QuotationSum chatLog={chatLog} />}
  
      {/* Render Next button only when there are questions left */}
      {currentStep < questions.length && (
        <button
          onClick={handleNext}
          className="w-full mt-4 py-3 text-white font-medium rounded-lg bg-black hover:bg-gray-800 transition-colors"
        >
          Next
        </button>
      )}
=======
    <div className="max-w-3xl mx-auto p-8">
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
                  className="px-6 py-2 text-gray-600 hover:text-gray-800"
                >
                  Back
                </button>
              )}
              <button
                onClick={handleNext}
                className="ml-auto px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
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
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d
    </div>
  );
  

};

export default ShootingForm;