import React, { ChangeEvent } from 'react';

interface InputProps {
  id: string;
  name: string;
  placeholder: string;
  className?: string; // Make className optional
  value?: string; // Add value for controlled inputs
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void; // Add onChange handler
  type?: string; // Optional type prop (default: "text")
}

const Input: React.FC<InputProps> = ({ 
  id,
  name,
  placeholder, 
  className, 
  value, 
  onChange, 
  type = 'text' // Default type is 'text' if not provided
}) => {
  return (
    <input
      id={id}
      name={name}
      type={type} // Use the 'type' prop
      placeholder={placeholder}
      className={className}
      value={value} // Pass the value for controlled input
      onChange={onChange} // Handle the change event
    />
  );
};

export default Input;
