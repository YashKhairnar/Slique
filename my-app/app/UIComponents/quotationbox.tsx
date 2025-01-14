'use client'
import React, { useState } from "react";
import "../styles/sliderStyles.css";

const ShootingForm = () => {
  const questions = [
    {
      type: "static",
      question: "What were you shooting?",
      options: [
        "Music video",
        "Advertising / Public Relations",
        "Photo shoot",
        "YouTube",
        "Drama, movie",
        "Etc",
      ],
      key: "shootingType1",
    },
    {
      type: "static",
      question: "What's the type of shooting?",
      options: ["Photo", "Video", "Film", "Etc"],
      key: "shootingType2",
    },
    {
      type: "slider",
      question: "How long is the shooting time?",
      min: 1,
      max: 10,
      step: 1,
      unit: "hour(s)",
      key: "shootingTime",
    },
    {
      type: "slider",
      question: "How many recruits?",
      min: 1,
      max: 10,
      step: 1,
      unit: "person",
      key: "recruits",
    },
    {
      type: "options",
      question: "Where is the country of use?",
      options: ["Country", "Overseas"],
      key: "country",
    },
    {
      type: "date",
      question: "When is the expected date?",
      key: "date",
    },
    {
      type: "options",
      question: "What is the recruitment gender?",
      options: ["Man", "Woman", "Man + Woman", "Others"],
      key: "gender",
    },
    {
      type: "slider",
      question: "What is the budget range?",
      min: 1000,
      max: 10000000,
      step: 1000,
      unit: "Won",
      key: "budget",
    },
  ];

  // Initialize default slider values based on `min` values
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
  const [selectedDate, setSelectedDate] = useState("");

  const handleNext = () => {
    const currentQuestion = questions[currentStep];

    if (currentQuestion.type === "slider") {
      const value = sliderValues[currentQuestion.key];
      setChatLog((prev) => [
        ...prev,
        { question: currentQuestion.question, answer: `${value} ${currentQuestion.unit || ""}` },
      ]);
    } else if (currentQuestion.type === "options" || currentQuestion.type === "static") {
      const value = selectedOptions[currentQuestion.key];
      setChatLog((prev) => [...prev, { question: currentQuestion.question, answer: value }]);
    } else if (currentQuestion.type === "date") {
      setChatLog((prev) => [...prev, { question: currentQuestion.question, answer: selectedDate }]);
    }

    setCurrentStep((prev) => prev + 1);
  };

  const renderCurrentQuestion = () => {
    const currentQuestion = questions[currentStep];

    if (currentQuestion.type === "slider") {
      // Calculate the percentage of the current slider value
      const percentage = ((sliderValues[currentQuestion.key] - currentQuestion.min) /
        (currentQuestion.max - currentQuestion.min)) * 100;

      return (
        <div>
          <p className="text-sm font-normal text-gray-800 bg-[#f3f3f3] p-4 rounded-lg text-left inline-block">
            {currentQuestion.question}
          </p>
          <div className="mt-4">
            <input
              type="range"
              min={currentQuestion.min}
              max={currentQuestion.max}
              step={currentQuestion.step}
              value={sliderValues[currentQuestion.key]}
              onChange={(e) =>
                setSliderValues({
                  ...sliderValues,
                  [currentQuestion.key]: parseInt(e.target.value, 10),
                })
              }
              className="w-full h-2 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, blue ${percentage}%, #e5e7eb ${percentage}%)`,
              }}
            />
            <div className="flex justify-between mt-2 text-sm text-gray-600">
              <span>{currentQuestion.min}</span>
              <span>{(currentQuestion.min + currentQuestion.max) / 2}</span>
              <span>{currentQuestion.max}</span>
            </div>
            <p className="text-center mt-2">
              {sliderValues[currentQuestion.key]} {currentQuestion.unit || ""}
            </p>
          </div>
        </div>
      );
    } else if (currentQuestion.type === "options" || currentQuestion.type === "static") {
      return (
        <div>
          <p className="text-sm font-normal text-gray-800 bg-[#f3f3f3] p-4 rounded-lg text-left inline-block">
            {currentQuestion.question}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() =>
                  setSelectedOptions({ ...selectedOptions, [currentQuestion.key]: option })
                }
                className={`py-3 px-4 rounded-lg text-sm font-medium border transition-colors ${
                  selectedOptions[currentQuestion.key] === option
                    ? "bg-black text-white border-black"
                    : "bg-white text-black border-gray-300"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      );
    } else if (currentQuestion.type === "date") {
      return (
        <div>
          <p className="text-sm font-normal text-gray-800 bg-[#f3f3f3] p-4 rounded-lg text-left inline-block">
            {currentQuestion.question}
          </p>
          <div className="mt-4">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border border-gray-300 rounded-lg p-2 w-full"
            />
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      {/* Chat Log */}
      <div className="mb-6 p-4 bg-white rounded-lg shadow-inner flex flex-col space-y-4">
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

        {/* Render Current Question */}
        {currentStep < questions.length && renderCurrentQuestion()}
      </div>

      {/* Next Button */}
      {currentStep < questions.length && (
        <button
          onClick={handleNext}
          className="w-full mt-4 py-3 text-white font-medium rounded-lg bg-black hover:bg-gray-800 transition-colors"
        >
          Next
        </button>
      )}

      {/* Thank You Message */}
      {currentStep >= questions.length && (
        <p className="text-center text-lg font-medium text-gray-700">
          Thank you for completing the form!
        </p>
      )}
    </div>
  );
};

export default ShootingForm;
