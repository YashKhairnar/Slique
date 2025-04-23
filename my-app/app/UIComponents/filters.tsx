'use client';
import { useState } from 'react';
import BudgetSlider from './Budgetslider';
import ShootingHoursSlider from './shootingHoursSlider';

const FilterComponent = () => {
  const initialFilter = {
    'Nationality': [],
    'Gender': [],
    'Height': {
      min: 0,
      max: 0,
    },
    'Hair Color': [],
    'Eye Color': [],
    'Budget': {
      min: 0,
      max: 0,
    },
    'Shooting Hours':  {
      min: 0,
      max: 0,
    },
    'Shooting Location': [],
    'Exposure': '',
  };

  const [filter, setFilter] = useState(initialFilter);

  const handleFilterChange = (key, value) => {
    setFilter((prevFilter) => ({
      ...prevFilter,
      [key]: value,
    }));
  };

  const toggleArrayFilter = (key, value) => {
    setFilter((prev) => {
      const existing = prev[key];
      const updated = existing.includes(value)
        ? existing.filter((v) => v !== value)
        : [...existing, value];
      return { ...prev, [key]: updated };
    });
  };

  const resetFilters = () => {
    setFilter(initialFilter);
  };

  const isSelected = (key, value) => filter[key]?.includes(value);

  return (
    <div className="fixed p-4 right-20 top-20 h-[700px] w-[400px] bg-white border-l shadow-lg transform transition-transform duration-300 ease-in-out overflow-y-auto">
      {/* Nationality */}
      <Section title="Nationality">
        {['Korean', 'International'].map((item) => (
          <SelectableButton
            key={item}
            label={item}
            selected={isSelected('Nationality', item)}
            onClick={() => toggleArrayFilter('Nationality', item)}
          />
        ))}
      </Section>

      {/* Gender */}
      <Section title="Gender">
        {['Male', 'Female'].map((item) => (
          <SelectableButton
            key={item}
            label={item}
            selected={isSelected('Gender', item)}
            onClick={() => toggleArrayFilter('Gender', item)}
          />
        ))}
      </Section>

      {/* Height */}
      <Section title="Height">
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filter.Height.min}
            onChange={(e) =>
              setFilter((prev) => ({
                ...prev,
                Height: { ...prev.Height, min: parseInt(e.target.value) || 0 },
              }))
            }
            className="w-20 border rounded px-2 py-1"
          />
          <span>cm - </span>
          <input
            type="number"
            placeholder="Max"
            value={filter.Height.max}
            onChange={(e) =>
              setFilter((prev) => ({
                ...prev,
                Height: { ...prev.Height, max: parseInt(e.target.value) || 0 },
              }))
            }
            className="w-20 border rounded px-2 py-1"
          />
          <span>cm</span>
        </div>
      </Section>

      {/* Hair and Eye Color */}
      <ColorSelector
        title="Hair Color"
        colors={['Black', 'Brown', 'Blonde', 'Dark Blonde', 'Platinum', 'Red', 'Blue', 'Grey', 'Bold']}
        filter={filter}
        toggleArrayFilter={toggleArrayFilter}
      />
      <ColorSelector
        title="Eye Color"
        colors={['Black', 'Brown', 'Grey', 'Hazel', 'Green', 'Blue']}
        filter={filter}
        toggleArrayFilter={toggleArrayFilter}
      />

      {/* Budget and Shooting Hours */}
      <BudgetSlider />
      <ShootingHoursSlider />

      {/* Shooting Location */}
      <Section title="Shooting Location">
        {['Indoor', 'Outdoor', 'Outside Seoul'].map((item) => (
          <SelectableButton
            key={item}
            label={item}
            selected={isSelected('Shooting Location', item)}
            onClick={() => toggleArrayFilter('Shooting Location', item)}
          />
        ))}
      </Section>

      {/* Exposure */}
      <Section title="Exposure">
        {['Yes', 'No'].map((item) => (
          <SelectableButton
            key={item}
            label={item === 'Yes' ? 'Include' : 'Exclude'}
            selected={filter.Exposure === item}
            onClick={() => handleFilterChange('Exposure', item)}
          />
        ))}
      </Section>

      {/* Apply and Reset */}
      <div className="p-2 flex justify-between gap-2">
        <button
          onClick={() => console.log('Final Applied Filter:', filter)}
          className="w-full text-white px-4 py-2 rounded-md bg-black"
        >
          Apply
        </button>
        <button
          onClick={resetFilters}
          className="w-full text-black border px-4 py-2 rounded-md hover:bg-gray-100"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

const Section = ({ title, children }) => (
  <div className="p-2 flex flex-col items-start gap-2">
    <label className="text-sm font-bold">{title}</label>
    <div className="flex flex-wrap gap-2">{children}</div>
  </div>
);

const SelectableButton = ({ label, selected, onClick }) => (
  <button
    onClick={onClick}
    className={`border rounded-md px-3 py-1 text-sm ${
      selected ? 'bg-black text-white' : 'bg-white text-black hover:bg-black hover:text-white'
    }`}
  >
    {label}
  </button>
);

const ColorSelector = ({ title, colors, filter, toggleArrayFilter }) => (
  <Section title={title}>
    {colors.map((color, idx) => {
      const key = title;
      const selected = filter[key]?.includes(color);
      return (
        <button
          key={idx}
          onClick={() => toggleArrayFilter(key, color)}
          className="flex flex-col items-center gap-1"
          aria-label={color}
        >
          <div
            className={`w-6 h-6 rounded-full border-2 ${
              selected ? 'border-black scale-110' : 'border-gray-300'
            }`}
            style={{ backgroundColor: getColor(color) }}
          />
          <span className="text-xs">{color}</span>
        </button>
      );
    })}
  </Section>
);

const getColor = (color) => {
  const map = {
    Black: '#000000',
    Brown: '#8B4513',
    Blonde: '#FFD700',
    'Dark Blonde': '#DEB887',
    Platinum: '#E5E4E2',
    Red: '#FF4500',
    Blue: '#4169E1',
    Grey: '#808080',
    Hazel: '#8E7618',
    Green: '#228B22',
  };
  return map[color] || '#FFFFFF';
};

export default FilterComponent;
