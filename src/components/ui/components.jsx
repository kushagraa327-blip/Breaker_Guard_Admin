import React from 'react';

export const Card = ({ children, className = '' }) => (
  <div className={`bg-white shadow-md rounded-lg overflow-hidden ${className}`}>
    {children}
  </div>
);

export const StatusBadge = ({ status, className = '' }) => {
  const statusColors = {
    'Completed': 'bg-green-100 text-green-800',
    'In Progress': 'bg-yellow-100 text-yellow-800',
    'Pending': 'bg-gray-100 text-gray-800'
  };
  
  return (
    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[status]} ${className}`}>
      {status}
    </span>
  );
};

export const Input = ({ className = '', ...props }) => (
  <input 
    className={`rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${className}`}
    {...props}
  />
);

export const Select = ({ children, className = '', ...props }) => (
  <select 
    className={`rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 ${className}`}
    {...props}
  >
    {children}
  </select>
);

export const TabButton = ({ active, children, className = '', ...props }) => (
  <button
    className={`py-2 px-1 border-b-2 font-medium text-sm ${
      active 
        ? 'border-indigo-500 text-indigo-600' 
        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
    } ${className}`}
    {...props}
  >
    {children}
  </button>
);