<<<<<<< HEAD
'use client';
import { useState, useEffect } from 'react';
import DeleteButton from '@/app/UIComponents/deletebutton';

export default function PricingPage({ onNext, onPrevious, setPricingInfoPage }) {
  const [formData, setFormData] = useState(() => {
    // Load initial state from localStorage if available
    const savedRequests = localStorage.getItem('pricingRequests');
    return {
      requests: savedRequests ? JSON.parse(savedRequests) : [{ id: Date.now(), question: '', mcqOptions: [] }],
      currency: 'KRW',
      hourlyRate: ''
    };
  });

  const handleAddRequest = () => {
    setFormData(prevData => ({
      ...prevData,
      requests: [
        ...prevData.requests,
        { id: Date.now(), question: '', mcqOptions: [] }
      ]
    }));
  };

  const handleDeleteRequest = (id) => {
    setFormData(prevData => ({
      ...prevData,
      requests: prevData.requests.filter(request => request.id !== id)
    }));
  };

  const handleQuestionChange = (id, value) => {
    setFormData(prevData => ({
      ...prevData,
      requests: prevData.requests.map(request =>
        request.id === id ? { ...request, question: value } : request
      )
    }));
  };

  const handleAddMCQOption = (id) => {
    setFormData(prevData => ({
      ...prevData,
      requests: prevData.requests.map(request =>
        request.id === id
          ? {
              ...request,
              mcqOptions: [...request.mcqOptions, { id: Date.now(), value: '' }]
            }
          : request
      )
    }));
  };

  const handleMCQOptionChange = (requestId, optionId, value) => {
    setFormData(prevData => ({
      ...prevData,
      requests: prevData.requests.map(request =>
        request.id === requestId
          ? {
              ...request,
              mcqOptions: request.mcqOptions.map(option =>
                option.id === optionId ? { ...option, value } : option
              )
            }
          : request
      )
    }));
  };

  const handleDeleteMCQOption = (requestId, optionId) => {
    setFormData(prevData => ({
      ...prevData,
      requests: prevData.requests.map(request =>
        request.id === requestId
          ? {
              ...request,
              mcqOptions: request.mcqOptions.filter(option => option.id !== optionId)
            }
          : request
      )
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  const handleSave = () => {
    setPricingInfoPage(formData);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  return (
    <div className="w-full max-w-4xl bg-white p-10 rounded-lg shadow-md">
      {/* Header */}
      <h2 className="text-3xl font-bold mb-4">Pricing</h2>
      <p className="text-gray-700 mb-4">
        Hourly rates show the payment for <strong>one hour of service</strong> (e.g., a 40 USD hourly rate for a 4-hour shoot with basic usage equals a total payment of 160 USD).
      </p>

      <form className="space-y-8" onSubmit={handleSubmit}>
        {/* Currency Selection */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Currency</label>
          <select
            name="currency"
            value={formData.currency}
            onChange={handleInputChange}
            className="w-full border rounded p-2"
          >
            <option value="USD">US Dollar (USD)</option>
            <option value="KRW">South Korean Won (KRW)</option>
          </select>
        </div>

        {/* Hourly Rate */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Hourly Rate</label>
          <input
            type="number"
            name="hourlyRate"
            placeholder="Enter hourly rate"
            value={formData.hourlyRate}
            onChange={handleInputChange}
            className="w-full border rounded p-2"
          />
          <p className="text-sm text-gray-500 mt-1">
            Hourly rate must be at least 50,000 KRW
          </p>
        </div>

        {/* Pre-work Requests */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-4">Pre-work Requests (Optional)</h3>
          {formData.requests.map((request) => (
            <div
              key={request.id}
              className="border rounded-lg p-4 mb-4 bg-gray-50"
            >
              <div className="flex justify-between items-center mb-2">
                <label className="font-semibold">Q.</label>
                <div>
                  <button
                    type="button"
                    onClick={() => handleDeleteRequest(request.id)}
                    className="text-red-500 hover:underline text-sm p-2"
                  >
                    <DeleteButton
                      width={16}
                      height={16}
                      color="red"
                    />
                  </button>
                </div>
              </div>
              <input
                type="text"
                placeholder="Please enter a question to ask the client"
                value={request.question}
                onChange={(e) =>
                  handleQuestionChange(request.id, e.target.value)
                }
                className="w-full border rounded p-2 mb-2"
              />
              {/* MCQ Options */}
              <div>
                <p className="font-semibold mb-2">Multiple Choice Options</p>
                {request.mcqOptions.map((option) => (
                  <div key={option.id} className="flex items-center mb-2">
                    <input
                      type="text"
                      value={option.value}
                      onChange={(e) =>
                        handleMCQOptionChange(
                          request.id,
                          option.id,
                          e.target.value
                        )
                      }
                      placeholder="Enter an option"
                      className="flex-1 border rounded p-2"
                    />
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          handleDeleteMCQOption(request.id, option.id)
                        }
                        className="ml-2 text-red-500 hover:underline p-2"
                      >
                        <DeleteButton
                          width={16}
                          height={16}
                          color="red"
                        />
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => handleAddMCQOption(request.id)}
                  className="text-blue-500 hover:underline text-sm"
                >
                  + Add Option
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={handleAddRequest}
            className="mt-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            + Add Request
          </button>
        </div>

        {/* Notes */}
        <p className="text-sm text-gray-500 mt-6">
          By preparing essential information and files that need to be received from the client before starting work, you can expedite the transaction as these requests will be automatically sent to the client immediately after payment.
        </p>

        <div className="flex justify-between items-center mt-8">
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-1 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
          >
            Save
          </button>
          <div className="space-x-4">
            <button
              type="button"
              onClick={onPrevious}
              className="px-5 py-2 text-sm font-medium text-white bg-gray-500 rounded-md hover:bg-gray-600"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={onNext}
              className="px-5 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
            >
              Next
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
=======
'use client';
import { useState, useEffect } from 'react';
import DeleteButton from '@/app/UIComponents/deletebutton';

export default function PricingPage({ onNext, onPrevious, setPricingInfoPage }) {
  const [formData, setFormData] = useState(() => {
    // Load initial state from localStorage if available
    const savedRequests = localStorage.getItem('pricingRequests');
    return {
      requests: savedRequests ? JSON.parse(savedRequests) : [{ id: Date.now(), question: '', mcqOptions: [] }],
      currency: 'KRW',
      hourlyRate: ''
    };
  });

  const handleAddRequest = () => {
    setFormData(prevData => ({
      ...prevData,
      requests: [
        ...prevData.requests,
        { id: Date.now(), question: '', mcqOptions: [] }
      ]
    }));
  };

  const handleDeleteRequest = (id) => {
    setFormData(prevData => ({
      ...prevData,
      requests: prevData.requests.filter(request => request.id !== id)
    }));
  };

  const handleQuestionChange = (id, value) => {
    setFormData(prevData => ({
      ...prevData,
      requests: prevData.requests.map(request =>
        request.id === id ? { ...request, question: value } : request
      )
    }));
  };

  const handleAddMCQOption = (id) => {
    setFormData(prevData => ({
      ...prevData,
      requests: prevData.requests.map(request =>
        request.id === id
          ? {
              ...request,
              mcqOptions: [...request.mcqOptions, { id: Date.now(), value: '' }]
            }
          : request
      )
    }));
  };

  const handleMCQOptionChange = (requestId, optionId, value) => {
    setFormData(prevData => ({
      ...prevData,
      requests: prevData.requests.map(request =>
        request.id === requestId
          ? {
              ...request,
              mcqOptions: request.mcqOptions.map(option =>
                option.id === optionId ? { ...option, value } : option
              )
            }
          : request
      )
    }));
  };

  const handleDeleteMCQOption = (requestId, optionId) => {
    setFormData(prevData => ({
      ...prevData,
      requests: prevData.requests.map(request =>
        request.id === requestId
          ? {
              ...request,
              mcqOptions: request.mcqOptions.filter(option => option.id !== optionId)
            }
          : request
      )
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  const handleSave = () => {
    setPricingInfoPage(formData);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  return (
    <div className="w-full max-w-4xl bg-white p-10 rounded-lg shadow-md">
      {/* Header */}
      <h2 className="text-3xl font-bold mb-4">Pricing</h2>
      <p className="text-gray-700 mb-4">
        Hourly rates show the payment for <strong>one hour of service</strong> (e.g., a 40 USD hourly rate for a 4-hour shoot with basic usage equals a total payment of 160 USD).
      </p>

      <form className="space-y-8" onSubmit={handleSubmit}>
        {/* Currency Selection */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Currency</label>
          <select
            name="currency"
            value={formData.currency}
            onChange={handleInputChange}
            className="w-full border rounded p-2"
          >
            <option value="USD">US Dollar (USD)</option>
            <option value="KRW">South Korean Won (KRW)</option>
          </select>
        </div>

        {/* Hourly Rate */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Hourly Rate</label>
          <input
            type="number"
            name="hourlyRate"
            placeholder="Enter hourly rate"
            value={formData.hourlyRate}
            onChange={handleInputChange}
            className="w-full border rounded p-2"
          />
          <p className="text-sm text-gray-500 mt-1">
            Hourly rate must be at least 50,000 KRW
          </p>
        </div>

        {/* Pre-work Requests */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-4">Pre-work Requests (Optional)</h3>
          {formData.requests.map((request) => (
            <div
              key={request.id}
              className="border rounded-lg p-4 mb-4 bg-gray-50"
            >
              <div className="flex justify-between items-center mb-2">
                <label className="font-semibold">Q.</label>
                <div>
                  <button
                    type="button"
                    onClick={() => handleDeleteRequest(request.id)}
                    className="text-red-500 hover:underline text-sm p-2"
                  >
                    <DeleteButton
                      width={16}
                      height={16}
                      color="red"
                    />
                  </button>
                </div>
              </div>
              <input
                type="text"
                placeholder="Please enter a question to ask the client"
                value={request.question}
                onChange={(e) =>
                  handleQuestionChange(request.id, e.target.value)
                }
                className="w-full border rounded p-2 mb-2"
              />
              {/* MCQ Options */}
              <div>
                <p className="font-semibold mb-2">Multiple Choice Options</p>
                {request.mcqOptions.map((option) => (
                  <div key={option.id} className="flex items-center mb-2">
                    <input
                      type="text"
                      value={option.value}
                      onChange={(e) =>
                        handleMCQOptionChange(
                          request.id,
                          option.id,
                          e.target.value
                        )
                      }
                      placeholder="Enter an option"
                      className="flex-1 border rounded p-2"
                    />
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          handleDeleteMCQOption(request.id, option.id)
                        }
                        className="ml-2 text-red-500 hover:underline p-2"
                      >
                        <DeleteButton
                          width={16}
                          height={16}
                          color="red"
                        />
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => handleAddMCQOption(request.id)}
                  className="text-blue-500 hover:underline text-sm"
                >
                  + Add Option
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={handleAddRequest}
            className="mt-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            + Add Request
          </button>
        </div>

        {/* Notes */}
        <p className="text-sm text-gray-500 mt-6">
          By preparing essential information and files that need to be received from the client before starting work, you can expedite the transaction as these requests will be automatically sent to the client immediately after payment.
        </p>

        <div className="flex justify-between items-center mt-8">
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-1 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
          >
            Save
          </button>
          <div className="space-x-4">
            <button
              type="button"
              onClick={onPrevious}
              className="px-5 py-2 text-sm font-medium text-white bg-gray-500 rounded-md hover:bg-gray-600"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={onNext}
              className="px-5 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
            >
              Next
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
