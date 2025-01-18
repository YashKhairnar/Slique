import React, { useState } from 'react';
import axios from 'axios';

const LocationInput = () => {
  const [location, setLocation] = useState({ city: '', country: '' });
  const [error, setError] = useState('');

  const fetchLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await axios.get(
              `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyCMLqIoXgZe_iIQL73Jn9gZOGhmSAa8mnQ`
            );
            const addressComponents = response.data.results[0].address_components;
            const city = addressComponents.find(component =>
              component.types.includes('locality')
            )?.long_name;
            const country = addressComponents.find(component =>
              component.types.includes('country')
            )?.long_name;
            
            setLocation({ city: city || 'Unknown city', country: country || 'Unknown country' });
            setError('');
          } catch (error) {
            setError('Failed to fetch location details.');
          }
        },
        (error) => {
          switch (error.code) {
            case error.PERMISSION_DENIED:
              setError('User denied the request for Geolocation.');
              break;
            case error.POSITION_UNAVAILABLE:
              setError('Location information is unavailable.');
              break;
            case error.TIMEOUT:
              setError('The request to get user location timed out.');
              break;
            default:
              setError('An unknown error occurred.');
              break;
          }
        }
      );
    } else {
      setError('Geolocation is not supported by this browser.');
    }
  };

  return (
    <div className="location-input">
      <h2>Fetch Your Location</h2>
      <button 
        onClick={fetchLocation} 
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Get Location
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
      <div className="mt-4">
        <label htmlFor="city" className="block text-sm font-medium text-gray-700">
          City
        </label>
        <input
          type="text"
          id="city"
          value={location.city}
          readOnly
          className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        />
      </div>
      <div className="mt-4">
        <label htmlFor="country" className="block text-sm font-medium text-gray-700">
          Country
        </label>
        <input
          type="text"
          id="country"
          value={location.country}
          readOnly
          className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        />
      </div>
    </div>
  );
};

export default LocationInput;