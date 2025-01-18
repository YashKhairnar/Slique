'use client';
import { useState, useEffect } from 'react';
import DeleteButton from '@/app/UIComponents/deletebutton';
import LocationInput from '../locationInput';

export default function BasicInfo({ onNext, onPrevious, setBasicInfo }) {
  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [languages, setLanguages] = useState([{ id: Date.now(), language: '', level: '' }]);
  const [nationalities, setNationalities] = useState([{ id: Date.now(), nationality: '' }]);
  const [socialAccounts, setSocialAccounts] = useState([{ id: Date.now(), account: '' }]);
  const [messengers, setMessengers] = useState([{ id: Date.now(), messenger: '' }]);
  const [location, setLocation] = useState({ city: '', country: '' });

  const addField = (setState, fields, limit) => {
    if (fields.length < limit) {
      setState([...fields, { id: Date.now(), value: '' }]);
    }
  };

  const removeField = (setState, fields, id) => {
    setState(fields.filter(field => field.id !== id));
  };

  const handleInputChange = (setState, fields, id, key, value) => {
    setState(fields.map(field => field.id === id ? { ...field, [key]: value } : field));
  };

  const handleSave = () => {
    setBasicInfo({ firstname, lastname, languages, nationalities, socialAccounts, messengers, location });
  };

  useEffect(() => {
    setBasicInfo({ firstname, lastname, languages, nationalities, socialAccounts, messengers, location });
  }, [firstname, lastname, languages, nationalities, socialAccounts, messengers, location]);

  return (
    <div className="w-full max-w-4xl bg-white p-10 rounded-lg shadow-md">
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
              value={firstname}
              onChange={e => setFirstName(e.target.value)}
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
              value={lastname}
              onChange={e => setLastName(e.target.value)}
              placeholder="Last Name"
              className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>
        </div>

        {/* Language Fields */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Languages</label>
          {languages.map((language, index) => (
            index < 5 && (
              <div key={language.id} className="flex items-center space-x-4 mt-2">
                <input
                  type="text"
                  value={language.language}
                  onChange={e => handleInputChange(setLanguages, languages, language.id, 'language', e.target.value)}
                  placeholder="Language"
                  className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
                <select
                  value={language.level}
                  onChange={e => handleInputChange(setLanguages, languages, language.id, 'level', e.target.value)}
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
                    onClick={() => removeField(setLanguages, languages, language.id)}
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
            onClick={() => addField(setLanguages, languages, 5)}
            className="mt-2 text-blue-500 text-sm hover:underline"
          >
            + Add one more
          </button>
        </div>

        {/* Nationality Fields */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Nationalities</label>
          {nationalities.map((nationality, index) => (
            index < 3 && (
              <div key={nationality.id} className="flex items-center space-x-4 mt-2">
                <select
                  value={nationality.nationality}
                  onChange={e => handleInputChange(setNationalities, nationalities, nationality.id, 'nationality', e.target.value)}
                  className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="">Country</option>
                  <option value="India">India</option>
                  <option value="USA">USA</option>
                </select>
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => removeField(setNationalities, nationalities, nationality.id)}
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
            onClick={() => addField(setNationalities, nationalities, 3)}
            className="mt-2 text-blue-500 text-sm hover:underline"
          >
            + Add one more
          </button>
        </div>

        {/* Social Media Accounts */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Social Media Accounts</label>
          {socialAccounts.map((account, index) => (
            index < 5 && (
              <div key={account.id} className="flex items-center space-x-4 mt-2">
                <input
                  type="text"
                  value={account.account}
                  onChange={e => handleInputChange(setSocialAccounts, socialAccounts, account.id, 'account', e.target.value)}
                  placeholder="Social Media Account ID"
                  className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => removeField(setSocialAccounts, socialAccounts, account.id)}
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
            onClick={() => addField(setSocialAccounts, socialAccounts, 5)}
            className="mt-2 text-blue-500 text-sm hover:underline"
          >
            + Add one more
          </button>
        </div>

        {/* Messenger */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Messenger</label>
          {messengers.map((messenger, index) => (
            index < 3 && (
              <div key={messenger.id} className="flex items-center space-x-4 mt-2">
                <input
                  type="text"
                  value={messenger.messenger}
                  onChange={e => handleInputChange(setMessengers, messengers, messenger.id, 'messenger', e.target.value)}
                  placeholder="Messenger ID"
                  className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => removeField(setMessengers, messengers, messenger.id)}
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
            onClick={() => addField(setMessengers, messengers, 3)}
            className="mt-2 text-blue-500 text-sm hover:underline"
          >
            + Add one more
          </button>
        </div>

        {/* Location
        <div>
          <LocationInput setLocation={setLocation} />
        </div> */}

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