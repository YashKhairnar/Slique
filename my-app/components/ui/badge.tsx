import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'secondary' | 'outline'; // Mark variant as optional
  className?: string; // Optional className for custom styles
}

const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', className }) => {
  const variantClasses = {
    default: 'bg-black text-white hover:bg-gray-700',
    secondary: 'bg-gray-100 text-black border-none',
    outline: 'bg-red-500 text-white hover:bg-red-400',
  };

  return (
    <span
      className={`px-2 py-1 text-sm font-semibold rounded ${variantClasses[variant]} ${
        className || ''
      }`}
    >
      {children}
    </span>
  );
};

export default Badge;
