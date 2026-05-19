import React from 'react';

const InputField = ({ label, icon, ...props }) => (
  <div className="mb-4 text-left">
    <label className="block text-sm font-semibold text-gray-600 mb-1">{label}</label>
    <div className="relative flex items-center">
      <span className="absolute left-3 text-gray-400">{icon}</span>
      <input 
        {...props} 
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 outline-none transition-all text-black" 
      />
    </div>
  </div>
);

export default InputField;