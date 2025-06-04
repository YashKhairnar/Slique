'use client';
import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import DeleteButton from '@/app/UIComponents/deletebutton';
import LocationInput from './locationInput';
import {countries} from './formOptions';
import { date } from 'zod';


export default function BasicInfo({ onNext, onPrevious, setBasicInfo }) {
  
  // State to manage the basic information form
  const [basicInfo, setBasicInfoState] = useState({
    firstname: "",
    lastname: "",
    gender : "",
    dateOfBirth : "",
    languages: [{ id: uuidv4(), language: '', level: '' }],
    nationalities: [{ id: uuidv4(), nationality: '' }],
    PhoneNumber : "",
    countryCode : "+1",
    email : "",
    socialAccounts: [{ id: uuidv4(), platform:'' ,account:'' }],
    yoe : 0,
    location: { city: '', country: '' }
  });

  // Function to add a new field to the form
  // 'key' is the field name (e.g., languages, nationalities)
  const addField = (key, limit) => {
    if (basicInfo[key].length < limit) {
      setBasicInfoState({
        ...basicInfo,
        [key]: [...basicInfo[key], { id: uuidv4(), value: '' }]
      });
    }
  };

  // Function to remove a field from the form
  // 'key' is the field name (e.g., languages, nationalities)
  const removeField = (key, id) => {
    setBasicInfoState({
      ...basicInfo,
      [key]: basicInfo[key].filter(field => field.id !== id)
    });
  };

  // Function to handle input changes for fields with sub-keys (e.g., languages, nationalities)
  // 'key' is the field name (e.g., languages, nationalities)
  const handleInputChange = (key, id, subKey, value) => {
    setBasicInfoState({
      ...basicInfo,
      [key]: basicInfo[key].map(field => field.id === id ? { ...field, [subKey]: value } : field)
    });
  };

  // Function to handle changes for other fields (e.g., firstname, lastname)
  // 'key' is the field name (e.g., firstname, lastname)
  const handleChange = (key, value) => {
    setBasicInfoState({
      ...basicInfo,
      [key]: value
    });
  };

  // Function to handle saving the form data
  const handleSave = () => {
    setBasicInfo(basicInfo);
    console.log("Basic Info Saved:", basicInfo);
  };

  // Effect to set the initial state of the form when the component mounts
  useEffect(() => {
    setBasicInfo(basicInfo);
  }, [basicInfo]);


  return (
    <div className="w-full bg-white p-4 sm:p-6 md:p-10 rounded-lg shadow-md">
      {/* Header */}
      <h1 className="text-2xl sm:text-3xl font-semibold mb-2 sm:mb-4">Basic Information</h1>
      <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-8">
        Please enter your basic information. This will be used to create your model profile.
      </p>

      <form className="space-y-4 sm:space-y-8">        {/* Name Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              value={basicInfo.firstname || ""}
              onChange={e => handleChange('firstname', e.target.value)}
              placeholder="First Name"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>

          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              value={basicInfo.lastname || ""}
              onChange={e => handleChange('lastname', e.target.value)}
              placeholder="Last Name"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>

          <div>
            <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">
              Gender
            </label>
            <select 
              onChange={e=>handleChange('gender',e.target.value)}
              id='gender' 
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:ring-blue-500 focus:border-blue-500 text-sm">
              <option value="NA">Select a gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div>
            <label htmlFor="DOB" className="block text-sm font-medium text-gray-700 mb-1">
              Date of Birth
            </label>
            <input
              type="date"
              id="DOB"
              value={basicInfo.dateOfBirth || ""}
              onChange={e => handleChange('dateOfBirth', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>

          <div className="md:col-span-1">
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <div className="flex flex-wrap md:flex-nowrap gap-2">
              <select
                value={basicInfo.countryCode || "+1"}
                onChange={e => handleChange("countryCode", e.target.value)}
                className="w-full md:w-32 px-3 py-2 border border-gray-300 rounded-md bg-white focus:ring-blue-500 focus:border-blue-500 text-sm"
              >
                {countries.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.flag} ({country.dial_code})
                  </option> 
                ))}
              </select>
              <input
                type="text"
                id="phoneNumber"
                value={basicInfo.PhoneNumber || ""}
                onChange={e => handleChange("PhoneNumber", e.target.value)}
                placeholder="1234567890"
                className="w-full md:flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
            </div>
          </div>


          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type='email'
              id="email"
              value={basicInfo.email || ""}
              onChange={e => handleChange('email', e.target.value)}
              placeholder="Email Address"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>
        </div>        {/* Language Fields */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Languages</label>
          {basicInfo.languages.map((language, index) => (
            index < 5 && (
              <div key={language.id} className="flex flex-wrap md:flex-nowrap items-center gap-2 md:space-x-4 mt-2">
                <input
                  type="text"
                  value={language.language || ""}
                  onChange={e => handleInputChange('languages', language.id, 'language', e.target.value)}
                  placeholder="Language"
                  className="w-full md:flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
                <select
                  value={language.level || ""}
                  onChange={e => handleInputChange('languages', language.id, 'level', e.target.value)}
                  className="w-full md:flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
                >
                  <option value="">Level</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => removeField('languages', language.id)}
                    className="text-red-500 text-sm p-2 mt-1 md:mt-0"
                  >
                    <DeleteButton />
                  </button>
                )}
              </div>
            )
          ))}
          <button
            type="button"
            onClick={() => addField('languages', 5)}
            className="mt-3 text-blue-500 text-sm hover:underline"
          >
            + Add one more
          </button>
        </div>        {/* Nationality Fields */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nationalities</label>
          {basicInfo.nationalities.map((nationality, index) => (
            index < 3 && (
              <div key={nationality.id} className="flex flex-wrap md:flex-nowrap items-center gap-2 mt-2">
                <select
                  value={nationality.nationality || ""}
                  onChange={e => handleInputChange('nationalities', nationality.id, 'nationality', e.target.value)}
                  className="w-full md:flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
                >
                  <option value="">Select Nationality</option>
                  {countries.map((country) => (
                    <option key={country.code} value={country.name}>
                      {country.name}
                    </option>
                  ))}
                </select>
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => removeField('nationalities', nationality.id)}
                    className="text-red-500 text-sm p-2 mt-1 md:mt-0"
                  >
                    <DeleteButton />
                  </button>
                )}
              </div>
            )
          ))}
          <button
            type="button"
            onClick={() => addField('nationalities', 3)}
            className="mt-3 text-blue-500 text-sm hover:underline"
          >
            + Add one more
          </button>
        </div>        {/* Social Media Accounts */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Social Media Accounts</label>
          {basicInfo.socialAccounts.map((account, index) => (
            index < 5 && (
              <div key={account.id} className="flex flex-col md:flex-row md:items-center gap-2 md:space-x-3 mt-3">
                <select
                  value={account.platform || ""}
                  onChange={e => handleInputChange('socialAccounts', account.id, 'platform', e.target.value)}
                  className="w-full md:w-1/3 px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
                > 
                  <option value="">Select Platform</option>
                  <option value="Instagram">Instagram</option>
                  <option value="Twitter">Twitter</option>
                  <option value="Facebook">Facebook</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="TikTok">TikTok</option>
                  <option value="YouTube">YouTube</option>
                  <option value="Snapchat">Snapchat</option>
                  <option value="Pinterest">Pinterest</option>
                  <option value="Other">Other</option>
                </select>
                <div className="flex w-full md:flex-1">
                  <input
                    type="text"
                    value={account.account || ""}
                    onChange={e => handleInputChange('socialAccounts', account.id, 'account', e.target.value)}
                    placeholder="Social Media Account ID"
                    className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
                  />
                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => removeField('socialAccounts', account.id)}
                      className="text-red-500 text-sm p-2 ml-2"
                    >
                      <DeleteButton />
                    </button>
                  )}
                </div>
              </div>
            )
          ))}
          <button
            type="button"
            onClick={() => addField('socialAccounts', 5)}
            className="mt-3 text-blue-500 text-sm hover:underline"
          >
            + Add one more
          </button>
        </div>        {/* Years of Experience */}
        <div className="md:max-w-md">
          <label htmlFor="yoe" className="block text-sm font-medium text-gray-700 mb-1">
            Years of Work Experience in the Industry
          </label>
          <input
            type="number"
            id="yoe"
            value={basicInfo.yoe}
            onChange={e => handleChange('yoe', e.target.value)}
            placeholder="Years of Experience"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>

        {/* Location */}
        <div>
          <LocationInput setLocation={(location: any) => handleChange('location', location)} />
        </div>{/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <button
            type="button"
            onClick={handleSave}
            className="w-full sm:w-auto px-5 py-1 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
          >
            Save
          </button>
          <div className="flex w-full sm:w-auto space-x-2 sm:space-x-4">
            <button
              type="button"
              onClick={onPrevious}
              className="flex-1 sm:flex-initial px-4 sm:px-5 py-2 text-sm font-medium text-white bg-gray-500 rounded-md hover:bg-gray-600"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={onNext}
              className="flex-1 sm:flex-initial px-4 sm:px-5 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
            >
              Next
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}