import React from "react";

const Row = ({ label, value, bold, valueClass = "" }) => (
  <div className="flex justify-between items-center text-sm mb-1">
    <span className="text-slate-500">{label}</span>
    <span className={`${bold ? "font-bold text-slate-900" : "font-bold text-slate-900"} ${valueClass}`}>
      {value}
    </span>
  </div>
);

export default Row;
