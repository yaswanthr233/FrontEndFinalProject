import React from 'react';

const Label = ({ children }) => {
  return (
    <label className="block text-xs font-bold text-slate-500 uppercase mb-2 tracking-wide">
      {children}
    </label>
  );
};

export default Label;