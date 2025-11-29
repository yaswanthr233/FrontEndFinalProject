import React from "react";

const TicketField = ({ label, value }) => (
  <div>
    <p className="text-xs text-slate-400 font-bold uppercase mb-1">{label}</p>
    <p className="font-bold text-slate-900">{value}</p>
  </div>
);

export default TicketField;
