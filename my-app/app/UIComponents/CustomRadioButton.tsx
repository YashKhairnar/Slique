import React from 'react';
import '@/app/styles/ColorPicker.css'; // Ensure CSS for the custom radio button is imported

const CustomRadioButton = ({ id, name, value, checked, onChange, color, label }) => {
  return (
    <div className="color-option">
      <input
        type="radio"
        id={id}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="hidden-radio"
      />
      <label htmlFor={id} className="color-circle" style={{ backgroundColor: color }}></label>
      <div className="color-label">{label}</div>
    </div>
  );
};

export default CustomRadioButton;
