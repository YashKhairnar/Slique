import React from 'react';

interface TextareaProps {
  value: string;
  className: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
}

export const Textarea: React.FC<TextareaProps> = ({ value, onChange, placeholder }) => {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500"
    />
  );
};
