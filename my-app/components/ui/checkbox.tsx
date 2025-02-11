import React from 'react';

interface CheckboxProps {
  id: string; // Include 'id' in the props definition
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string; // Optional label for accessibility
  disabled?: boolean; // Optional disabled state
}

const Checkbox: React.FC<CheckboxProps> = ({ id, checked, onCheckedChange, label, disabled }) => {
  return (
    <div className="flex items-center space-x-2">
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onCheckedChange(e.target.checked)}
        disabled={disabled}
        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-gray-500 focus:ring-2 disabled:opacity-50"
      />
      {label && (
        <label
          htmlFor={id}
          className={`text-sm font-medium ${disabled ? 'text-gray-400' : 'text-gray-900'}`}
        >
          {label}
        </label>
      )}
    </div>
  );
};

export default Checkbox;
