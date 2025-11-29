import React from "react";

const SmartAction = ({ icon: Icon, title, subtitle }) => (
  <button className="w-full p-4 bg-white border border-slate-100 rounded-2xl flex items-center gap-3 hover:bg-slate-50 transition-colors shadow-sm text-left">
    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
      <Icon className="w-5 h-5" />
    </div>
    <div>
      <h4 className="font-bold text-slate-900 text-sm">{title}</h4>
      <p className="text-xs text-slate-500">{subtitle}</p>
    </div>
  </button>
);

export default SmartAction;
