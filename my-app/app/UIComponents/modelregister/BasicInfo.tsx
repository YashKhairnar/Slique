'use client';
import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import DeleteButton from '@/app/UIComponents/deletebutton';
import LocationInput from '../locationInput';

export default function BasicInfo({ onNext, onPrevious, setBasicInfo }) {
  
  const [basicInfo, setBasicInfoState] = useState({
    firstname: "",
    lastname: "",
    languages: [{ id: uuidv4(), language: '', level: '' }],
    nationalities: [{ id: uuidv4(), nationality: '' }],
    socialAccounts: [{ id: uuidv4(), account: '' }],
    messengers: [{ id: uuidv4(), messenger: '' }],
    location: { city: '', country: '' }
  });

  const addField = (key, limit) => {
    if (basicInfo[key].length < limit) {
      setBasicInfoState({
        ...basicInfo,
        [key]: [...basicInfo[key], { id: uuidv4(), value: '' }]
      });
    }
  };

  const removeField = (key, id) => {
    setBasicInfoState({
      ...basicInfo,
      [key]: basicInfo[key].filter(field => field.id !== id)
    });
  };

  const handleInputChange = (key, id, subKey, value) => {
    setBasicInfoState({
      ...basicInfo,
      [key]: basicInfo[key].map(field => field.id === id ? { ...field, [subKey]: value } : field)
    });
  };

  const handleChange = (key, value) => {
    setBasicInfoState({
      ...basicInfo,
      [key]: value
    });
  };

  const handleSave = () => {
    console.log("Save button clicked! Current basicInfo state:", basicInfo);
    setBasicInfo(basicInfo);
  };

  useEffect(() => {
    setBasicInfo(basicInfo);
  }, [basicInfo]);

  return (
    <div className="w-full bg-white p-10 rounded-lg shadow-md">
      {/* Header */}
      <h1 className="text-3xl font-semibold mb-4">Basic Information</h1>
      <p className="text-sm text-gray-500 mb-8">
        Please enter the name that will be displayed on the page.
      </p>

      <form className="space-y-8">
        {/* Name Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              value={basicInfo.firstname || ""}
              onChange={e => handleChange('firstname', e.target.value)}
              placeholder="First Name"
              className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              value={basicInfo.lastname || ""}
              onChange={e => handleChange('lastname', e.target.value)}
              placeholder="Last Name"
              className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>
        </div>

        {/* Language Fields */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Languages</label>
          {basicInfo.languages.map((language, index) => (
            index < 5 && (
              <div key={language.id} className="flex items-center space-x-4 mt-2">
                <input
                  type="text"
                  value={language.language || ""}
                  onChange={e => handleInputChange('languages', language.id, 'language', e.target.value)}
                  placeholder="Language"
                  className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
                <select
                  value={language.level || ""}
                  onChange={e => handleInputChange('languages', language.id, 'level', e.target.value)}
                  className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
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
                    className="text-red-500 text-sm p-2"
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
            className="mt-2 text-blue-500 text-sm hover:underline"
          >
            + Add one more
          </button>
        </div>

        {/* Nationality Fields */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Nationalities</label>
          {basicInfo.nationalities.map((nationality, index) => (
            index < 3 && (
              <div key={nationality.id} className="flex items-center space-x-4 mt-2">
                <select
                  value={nationality.nationality || ""}
                  onChange={e => handleInputChange('nationalities', nationality.id, 'nationality', e.target.value)}
                  className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="">Country</option>
                  <option value="India">India</option>
                  <option value="USA">USA</option>
                </select>
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => removeField('nationalities', nationality.id)}
                    className="text-red-500 text-sm p-2"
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
            className="mt-2 text-blue-500 text-sm hover:underline"
          >
            + Add one more
          </button>
        </div>

        {/* Social Media Accounts */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Social Media Accounts</label>
          {basicInfo.socialAccounts.map((account, index) => (
            index < 5 && (
              <div key={account.id} className="flex items-center space-x-4 mt-2">
                <input
                  type="text"
                  value={account.account || ""}
                  onChange={e => handleInputChange('socialAccounts', account.id, 'account', e.target.value)}
                  placeholder="Social Media Account ID"
                  className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => removeField('socialAccounts', account.id)}
                    className="text-red-500 text-sm p-2"
                  >
                    <DeleteButton />
                  </button>
                )}
              </div>
            )
          ))}
          <button
            type="button"
            onClick={() => addField('socialAccounts', 5)}
            className="mt-2 text-blue-500 text-sm hover:underline"
          >
            + Add one more
          </button>
        </div>

        {/* Messenger */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Messenger</label>
          {basicInfo.messengers.map((messenger, index) => (
            index < 3 && (
              <div key={messenger.id} className="flex items-center space-x-4 mt-2">
                <input
                  type="text"
                  value={messenger.messenger || ""}
                  onChange={e => handleInputChange('messengers', messenger.id, 'messenger', e.target.value)}
                  placeholder="Messenger ID"
                  className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => removeField('messengers', messenger.id)}
                    className="text-red-500 text-sm p-2"
                  >
                    <DeleteButton />
                  </button>
                )}
              </div>
            )
          ))}
          <button
            type="button"
            onClick={() => addField('messengers', 3)}
            className="mt-2 text-blue-500 text-sm hover:underline"
          >
            + Add one more
          </button>
        </div>

        {/* Location */}
        <div>
          <LocationInput setLocation={location => handleChange('location', location)} />
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center">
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