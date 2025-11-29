import React from "react";
import { Menu, Bot, Bell } from "lucide-react";

const Header = ({ pageTitle, setIsMobileNavOpen }) => {
  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <button
          className="md:hidden p-2 -ml-2 text-slate-500"
          onClick={() => setIsMobileNavOpen((x) => !x)}
        >
          <Menu className="w-6 h-6" />
        </button>

        <h1 className="text-xl font-bold text-slate-800">{pageTitle}</h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <Bot className="w-[18px] h-[18px]" />
          </span>
          <input
            type="text"
            placeholder="Search destinations, guides, trips..."
            className="pl-10 pr-4 py-2.5 bg-slate-50 border-none rounded-full text-sm w-64 focus:outline-none focus:ring-2 focus:ring-teal-500/20 placeholder:text-slate-400"
          />
        </div>

        <button className="relative p-2.5 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>

        <button className="p-1 rounded-full border-2 border-slate-100 hover:border-teal-200 transition-colors">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Yaswanth"
            alt="Profile"
            className="w-8 h-8 rounded-full bg-slate-100"
          />
        </button>
      </div>
    </header>
  );
};

export default Header;
