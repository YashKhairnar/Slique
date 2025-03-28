import React from "react";

const SummaryComponent = ({ chatLog }) => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white border border-gray-300 rounded-lg shadow">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Recruitment Summary</h2>
      <input
        type="text"
        placeholder="Enter job title"
        className="w-full px-4 py-2 mb-6 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Job Details</h3>
        <div className="grid grid-cols-2 gap-6">
          {chatLog.map((log, index) => (
            <div
              key={index}
              className="p-4 border border-gray-200 rounded-lg bg-gray-50"
            >
              <div className="flex items-center justify-between text-sm font-semibold text-gray-700 mb-2">
                {log.question}
                <button className="text-blue-500 hover:text-blue-700">
                  ✎
                </button>
              </div>
              <div className="text-sm text-gray-600">{log.answer}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Additional Information
        </h3>
        <textarea
          placeholder="Click to edit additional information..."
          className="w-full h-32 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50"
        />
      </div>
      <button className="w-full py-3 bg-[#2dd4bf] text-white font-semibold rounded-md hover:bg-[#29c4ad] focus:ring-4 focus:ring-blue-300">
        Post Job Listing
      </button>
    </div>
  );
};

export default SummaryComponent;
