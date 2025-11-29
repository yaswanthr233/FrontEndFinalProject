import React from "react";
import { X } from "lucide-react";

const Modal = ({ children, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/20 backdrop-blur-sm">
    <div className="bg-white w-full max-w-lg rounded-[2rem] shadow-2xl p-6 relative m-4">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200"
      >
        <X className="w-4 h-4" />
      </button>

      {children}
    </div>
  </div>
);

export default Modal;
