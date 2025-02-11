import React, { ReactNode, useState, cloneElement, ReactElement } from "react";

interface SelectProps {
  defaultValue: string;
  onChange: (value: string) => void;
  children: ReactNode;
}

export const Select: React.FC<SelectProps> = ({ defaultValue, onChange, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [value, setValue] = useState(defaultValue);

  const handleSelect = (newValue: string) => {
    setValue(newValue); // Update the displayed value
    onChange(newValue);  // Notify the parent component about the selection
    setIsOpen(false);    // Close the dropdown after selection
  };

  return (
    <div className="relative">
      <button
        className="select-trigger bg-white p-2 border rounded w-full text-left"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {value}
      </button>
      {isOpen && (
        <div className="absolute select-content bg-white border rounded shadow mt-1 z-10 w-full">
          {React.Children.map(children, (child) =>
            React.isValidElement<SelectItemProps>(child)
              ? cloneElement(child, { onSelect: handleSelect }) // Dynamically inject onSelect to each item
              : child
          )}
        </div>
      )}
    </div>
  );
};

interface SelectItemProps {
  value: string;
  onSelect?: (value: string) => void; // Optional to allow injection of onSelect
  children: ReactNode;
}

export const SelectItem: React.FC<SelectItemProps> = ({ value, onSelect, children }) => {
  return (
    <div
      className="select-item p-2 hover:bg-gray-200 cursor-pointer"
      onClick={() => onSelect?.(value)} // Safely invoke onSelect if it's provided
    >
      {children}
    </div>
  );
};
