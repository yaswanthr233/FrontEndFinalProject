import React from "react";
import Label from "./Label";

const InputBlock = ({ label, type = "text", placeholder }) => (
  <div>
    <Label>{label}</Label>
    <input
      type={type}
      placeholder={placeholder}
      className="w-full px-4 py-3.5 bg-slate-50 rounded-2xl text-sm font-semibold outline-none focus:ring-2 focus:ring-teal-100"
    />
  </div>
);

export default InputBlock;
