'use client';
import { useRouter } from "next/navigation";
import { useState } from "react";
import { countries } from "../modelregister/formOptions";
import { recruiterCategories } from "../modelregister/formOptions";

const CustomerRegistration = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    country: '',
    companyName: '',
    businessRegistrationNumber: '',
    email: '',
    contactPerson: '',
    contactNumber: '',
    countryCode: '',
    businessRegistrationCertificate: null,
    companyWebsite: '',
    instagram: '',
    categories: [],
    companyDescription: ''
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setFormData(prev => ({
        ...prev,
        [name]: files[0] || null
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const requiredFields = [
      'companyName',
      'businessRegistrationNumber',
      'email',
      'contactPerson',
      'contactNumber',
      'countryCode',
      'businessRegistrationCertificate',
      'companyDescription',
      'country',
      'companyWebsite',
      'instagram'
    ];

    for (let field of requiredFields) {
      if (!formData[field]) {
        alert(`Please fill in all required fields. Missing: ${field}`);
        return;
      }
    }

    if (!formData.categories || formData.categories.length === 0) {
      alert('Please select at least one category.');
      return;
    }

    const formDataToSend = new FormData();
    for (const key in formData) {
      if (key === "categories") {
        formData.categories.forEach((cat) => formDataToSend.append("categories[]", cat));
      } else {
        formDataToSend.append(key, formData[key]);
      }
    }

    try {
      const response = await fetch('/api/submitClient', {
        method: 'POST',
        body: formDataToSend,
      });

      const result = await response.json();

      if (response.ok) {
        alert('Registration successful!');
        setFormData({
          country: '',
          companyName: '',
          businessRegistrationNumber: '',
          email: '',
          contactPerson: '',
          contactNumber: '',
          countryCode: '',
          businessRegistrationCertificate: null,
          companyWebsite: '',
          instagram: '',
          categories: [],
          companyDescription: ''
        });
        router.push('/');
      } else {
        alert('Registration failed: ' + result.message);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-lg w-full max-w-2xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-2 sm:mb-4">Client Registration Form</h1>
        <p className="text-xs sm:text-sm text-gray-600 text-center mb-4 sm:mb-6">
          Please provide your business information for registration.
        </p>

        <form onSubmit={handleSubmit}>
          {/* Country */}
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2 text-gray-700">Select Country</label>
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="">-- Select Country --</option>
              {countries.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>

          {/* Text Inputs */}
          {[
            { label: "Company Name", name: "companyName", required: true },
            { label: "Business Registration Number", name: "businessRegistrationNumber", required: true },
            { label: "Email Address", name: "email", type: "email", required: true },
            { label: "Contact Person", name: "contactPerson", required: true }
          ].map(({ label, name, type = "text", required }) => (
            <div className="mb-4" key={name}>
              <label className="block text-sm font-bold mb-2 text-gray-700">
                {label} {required && "(Required)"}
              </label>
              <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
          ))}

          {/* Phone Number */}
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2 text-gray-700">Contact Number (Required)</label>
            <div className="flex">
              <select
                value={formData.countryCode || "+1"}
                onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                className="mr-2 w-32 px-2 py-2 border border-gray-300 rounded-md"
              >
                {countries.map((country) => (
                  <option key={country.code} value={country.dial_code}>
                    {country.flag} ({country.dial_code})
                  </option>
                ))}
              </select>
              <input
                type="text"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="Phone Number"
              />
            </div>
          </div>

          {/* File Upload */}
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2 text-gray-700">
              Upload Business Registration Certificate (Required)
            </label>
            <input
              type="file"
              name="businessRegistrationCertificate"
              onChange={handleChange}
              className="w-full file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100"
            />
          </div>

          {/* Categories */}
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2 text-gray-700">Categories (Required)</label>
            <div className="flex flex-wrap gap-2">
              {recruiterCategories.map((category) => (
                <button
                  key={category.value}
                  type="button"
                  className={`px-3 py-2 rounded-md ${formData.categories.includes(category.value)
                    ? "bg-indigo-500 text-white"
                    : "bg-gray-200 text-gray-800"
                    }`}
                  onClick={() =>
                    setFormData((prev) => {
                      const selected = prev.categories.includes(category.value);
                      return {
                        ...prev,
                        categories: selected
                          ? prev.categories.filter((cat) => cat !== category.value)
                          : [...prev.categories, category.value],
                      };
                    })
                  }
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Optional Fields */}
          {[
            { label: "Company Website", name: "companyWebsite" },
            { label: "Instagram Handle", name: "instagram" }
          ].map(({ label, name }) => (
            <div className="mb-4" key={name}>
              <label className="block text-sm font-bold mb-2 text-gray-700">{label}</label>
              <input
                type="text"
                name={name}
                value={formData[name]}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
          ))}

          {/* Description */}
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2 text-gray-700">Company Description</label>
            <textarea
              rows="4"
              name="companyDescription"
              value={formData.companyDescription}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            ></textarea>
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800"
            >
              Register
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CustomerRegistration;
