import React, { useState } from 'react';

interface TabListProps {
  children: React.ReactNode;
}

interface TabTriggerProps {
  value: string;
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
  isActive: boolean;  // New prop to highlight active tab
}

interface TabPanelProps {
  value: string;
  activeTab: string;
  children: React.ReactNode;
}

interface TabsProps {
  defaultValue: string;
  children: (props: { activeTab: string; onTabChange: (value: string) => void }) => React.ReactNode;
}

export const Tabs = ({ defaultValue, children }: TabsProps) => {
  const [activeTab, setActiveTab] = useState<string>(defaultValue || '');

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  return <div>{children({ activeTab, onTabChange: handleTabChange })}</div>;
};

export const TabList = ({ children }: TabListProps) => {
  return <div className="flex border-b">{children}</div>;
};

export const TabTrigger = ({ value, children, onClick, className, isActive }: TabTriggerProps) => {
  return (
    <div
      className={`px-4 py-2 cursor-pointer hover:bg-gray-200 transition-all ${isActive ? 'border-b-2 border-blue-500' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export const TabPanel = ({ value, activeTab, children }: TabPanelProps) => {
  if (activeTab !== value) return null;

  return <div className="mt-4">{children}</div>;
};
