import React from "react";

const QuickAction = ({ icon: Icon, label, onClick, color = "teal" }) => {
  const colorMap = {
    teal: "bg-teal-50 text-teal-600",
    indigo: "bg-indigo-50 text-indigo-600",
    rose: "bg-rose-50 text-rose-600",
    amber: "bg-amber-50 text-amber-600",
    emerald: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
  };

  return (
    <button
      onClick={onClick}
      className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-teal-100 transition-all text-center group"
    >
      <div
        className={`w-10 h-10 ${colorMap[color]} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}
      >
        <Icon className="w-5 h-5" />
      </div>
      <h4 className="font-bold text-slate-900 text-xs mb-1">{label}</h4>
    </button>
  );
};

export default QuickAction;
