import React from "react";

const ProblemLink = ({ icon: Icon, label, onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-2 px-4 py-3 bg-white rounded-xl border border-slate-100 hover:border-teal-200 hover:shadow-sm transition-all text-xs font-bold text-slate-600"
  >
    <Icon className="w-4 h-4 text-teal-500" />
    {label}
  </button>
);

export default ProblemLink;
