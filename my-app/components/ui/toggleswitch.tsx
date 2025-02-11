'use client';

import { useState } from 'react';

type ToggleSwitchProps = {
  checked?: boolean;
  onChange?: (value: boolean) => void;
};

export default function ToggleSwitch({ checked = false, onChange }: ToggleSwitchProps) {
  const [isOn, setIsOn] = useState(checked);

  const handleToggle = () => {
    setIsOn(!isOn);
    if (onChange) {
      onChange(!isOn);
    }
  };

  return (
    <button
      onClick={handleToggle}
      className={`relative w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300 
        ${isOn ? 'bg-green-500' : 'bg-gray-300'}`}
    >
      <div
        className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 
          ${isOn ? 'translate-x-6' : 'translate-x-0'}`}
      />
    </button>
  );
}
