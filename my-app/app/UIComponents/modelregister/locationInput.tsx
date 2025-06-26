import React, { useState } from 'react';
import axios from 'axios';

const LocationInput = ({ setLocation: updateParentLocation }) => {
   const [location, setLocationState] = useState({ city: '', country: '' });
   const [error, setError] = useState('');
   const [isLoading, setIsLoading] = useState(false);

   const fetchLocation = async (e) => {
     e.preventDefault();
     setIsLoading(true);
     setError('');
     console.log('Starting location detection...');

     try {
       // Use IP-based geolocation directly as it's more reliable
       console.log('Using IP-based geolocation...');
       const response = await axios.get('https://get.geojs.io/v1/ip/geo.json');
       console.log('GeoJS IP Geolocation Response:', response.data);

       if (response.data && response.data.city && response.data.country) {
         const newLocation = {
           city: response.data.city || '',
           country: response.data.country || ''
         };

         console.log(`Got location from IP: ${newLocation.city}, ${newLocation.country}`);
         setLocationState(newLocation);

         if (updateParentLocation) {
           updateParentLocation(newLocation);
         }
         setIsLoading(false);
       } else {
         setError('Could not determine your location. Please enter it manually.');
         setIsLoading(false);
       }
     } catch (error) {
       console.error('Error in IP geolocation:', error);
       setError('Could not detect your location. Please enter it manually.');
       setIsLoading(false);
     }
   };

   // Handle manual input of city and country
   const handleLocationChange = (field, value) => {
     const updatedLocation = { ...location, [field]: value };
     setLocationState(updatedLocation);

     // Update parent component's state
     if (updateParentLocation) {
       updateParentLocation(updatedLocation);
     }
   };

   return (
     <div className="location-input">
       <h2 className="text-lg font-medium mb-3">Your Location</h2>

       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
         <div>
           <label htmlFor="city" className="block text-sm font-medium text-gray-700">
             City
           </label>
           <input
             type="text"
             id="city"
             value={location.city}
             onChange={(e) => handleLocationChange('city', e.target.value)}
             className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
           />
         </div>

         <div>
           <label htmlFor="country" className="block text-sm font-medium text-gray-700">
             Country
           </label>
           <input
             type="text"
             id="country"
             value={location.country}
             onChange={(e) => handleLocationChange('country', e.target.value)}
             className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
           />
         </div>
       </div>

       <button 
         onClick={fetchLocation}
         disabled={isLoading}
         className={`px-4 py-2 text-white rounded hover:bg-blue-600 transition-colors ${isLoading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-500'}`}
       >
         {isLoading ? 'Detecting...' : 'Get Location'}
       </button>

       {error && (
         <div className="mt-2 p-2 border border-red-300 bg-red-50 rounded text-sm text-red-600">
           <p>{error}</p>
         </div>
       )}
     </div>
   );
 };

 export default LocationInput;