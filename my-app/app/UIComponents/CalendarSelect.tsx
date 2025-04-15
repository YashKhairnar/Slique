import React, { useState, useEffect } from 'react';
import { addDays } from 'date-fns';
import { DateRange } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main css file
import 'react-date-range/dist/theme/default.css'; // theme css file

const CustomDatePicker = ({ selectedDate, setSelectedDate, closeDatePicker }) => {
  // Declare startDate and endDate with initial values
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(addDays(new Date(), 7));
  const [state, setState] = useState([
    {
      startDate: startDate,
      endDate: endDate,
      key: 'selection',
    },
  ]);

  useEffect(() => {
    if (selectedDate && selectedDate[0] && selectedDate[1]) {
      const newStartDate = new Date(selectedDate[0]);
      const newEndDate = new Date(selectedDate[1]);
      setStartDate(newStartDate);
      setEndDate(newEndDate);
      setState([
        {
          startDate: newStartDate,
          endDate: newEndDate,
          key: 'selection',
        },
      ]);
    }
  }, [selectedDate]);

  const handleDateChange = (ranges) => {
    const { startDate: newStartDate, endDate: newEndDate } = ranges.selection;
    setStartDate(newStartDate);
    setEndDate(newEndDate);
    setState([ranges.selection]);
  };

  const handleSubmit = () => {
    const formattedRange = `${startDate.toLocaleDateString()} to ${endDate.toLocaleDateString()}`;
    setSelectedDate(formattedRange); // Pass formatted range
    closeDatePicker(); // Close the DatePicker modal
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-md w-96 relative">
        <h2 className="text-center text-xl font-bold mb-4">Select Shooting Date Range</h2>
        <DateRange
          editableDateInputs={true}
          onChange={handleDateChange}
          moveRangeOnFirstSelection={false}
          ranges={state}
        />
        <div className="flex justify-between mt-4">
          <button
            className="bg-black text-white px-4 py-2 rounded font-semibold"
            onClick={handleSubmit}
          >
            Submit
          </button>
          <button
            className="bg-black text-white px-4 py-2 rounded font-semibold"
            onClick={closeDatePicker} // Close the DatePicker modal
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomDatePicker;
