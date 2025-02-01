<<<<<<< HEAD
import React from "react";

const CustomerRegistration = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">Customer Registration</h1>
        <p className="text-sm text-gray-600 text-center mb-6">
          Please provide your business information for casting.
        </p>
        <form>
=======
'use client';
import { useState } from "react";

const CustomerRegistration = () => {
  const [formData, setFormData] = useState({
    country: '',
    companyName: '',
    businessRegistrationNumber: '',
    email: '',
    contactPerson: '',
    contactNumber: '',
    businessRegistrationCertificate: null,
    companyWebsite: '',
    instagram: '',
    companyDescription: ''
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setFormData(prevState => ({
        ...prevState,
        [name]: files[0]
      }));
    } else {
      setFormData(prevState => ({
        ...prevState,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.companyName || !formData.businessRegistrationNumber || !formData.email ||
        !formData.contactPerson || !formData.contactNumber || !formData.businessRegistrationCertificate) {
      alert('Please fill in all required fields.');
      return;
    }

    const formDataToSend = new FormData();
    for (const key in formData) {
      formDataToSend.append(key, formData[key]);
    }

    try {
      const response = await fetch('/api/submitClient', {
        method: 'POST',
        body: formDataToSend,
      });

      const result = await response.json();
      
      if (response.ok) {
        alert('Registration successful!');
        // Reset form
        setFormData({
          country: '',
          companyName: '',
          businessRegistrationNumber: '',
          email: '',
          contactPerson: '',
          contactNumber: '',
          businessRegistrationCertificate: null,
          companyWebsite: '',
          instagram: '',
          companyDescription: ''
        });
      } else {
        alert('Registration failed: ' + result.message);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-lg w-2/5 m-4">
        <h1 className="text-3xl font-bold text-center mb-4">Client Registration</h1>
        <p className="text-sm text-gray-600 text-center mb-6">
          Please provide your business information for registration.
        </p>
        <form onSubmit={handleSubmit}>
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="country">
              Select Country
            </label>
            <select
              id="country"
<<<<<<< HEAD
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option>Select a country</option>
              <option>India</option>
              <option>USA</option>
              <option>UK</option>
=======
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select a country</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Company Name (Required)
            </label>
            <input
              type="text"
<<<<<<< HEAD
=======
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Business Registration Number (Required)
            </label>
            <input
              type="text"
<<<<<<< HEAD
=======
              name="businessRegistrationNumber"
              value={formData.businessRegistrationNumber}
              onChange={handleChange}
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
<<<<<<< HEAD
              Representative (Required)
            </label>
            <input
              type="text"
=======
              Email address (Required)
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Contact Person (Required)
            </label>
            <input
              type="text"
<<<<<<< HEAD
=======
              name="contactPerson"
              value={formData.contactPerson}
              onChange={handleChange}
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Contact Number (Required)
            </label>
            <input
              type="text"
<<<<<<< HEAD
=======
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Upload Business Registration Certificate (Required)
            </label>
            <input
              type="file"
<<<<<<< HEAD
=======
              name="businessRegistrationCertificate"
              onChange={handleChange}
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d
              className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Company Website
            </label>
            <input
              type="text"
<<<<<<< HEAD
=======
              name="companyWebsite"
              value={formData.companyWebsite}
              onChange={handleChange}
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-4">
<<<<<<< HEAD
            <label className="block text-gray-700 text-sm font-bold mb-2">Instagram</label>
            <input
              type="text"
=======
            <label className="block text-gray-700 text-sm font-bold mb-2">Instagram Handle</label>
            <input
              type="text"
              name="instagram"
              value={formData.instagram}
              onChange={handleChange}
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
<<<<<<< HEAD
              Company Introduction
            </label>
            <textarea
              rows="4"
=======
              Company description
            </label>
            <textarea
              rows="4"
              name="companyDescription"
              value={formData.companyDescription}
              onChange={handleChange}
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ></textarea>
          </div>
          <div>
            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

<<<<<<< HEAD
export default CustomerRegistration;
=======
export default CustomerRegistration;
>>>>>>> 3a8f8c2c4cf03cce75419ec324f5bc3295a5680d
