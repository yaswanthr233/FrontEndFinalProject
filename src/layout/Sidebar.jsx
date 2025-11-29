import React from "react";
import { Plane } from "lucide-react";
import { navItems } from "../data/navItems";

const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="hidden md:flex w-64 bg-white flex-col border-r border-slate-100 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-20">
      <div className="h-20 flex items-center px-8 border-b border-slate-50">
        <div className="flex items-center gap-3">
          <div className="bg-teal-500 p-1.5 rounded-lg text-white shadow-lg shadow-teal-500/30">
            <Plane className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">
            TOURIST
          </span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.name;
          return (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium rounded-2xl transition-all group ${
                active
                  ? "bg-teal-50 text-teal-600 shadow-sm"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon
                className={`w-5 h-5 ${
                  active
                    ? "text-teal-500"
                    : "text-slate-400 group-hover:text-slate-600"
                }`}
              />
              {item.name}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-50">
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-bold text-xs">
            Y
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">
              Yaswanth
            </p>
            <p className="text-xs text-slate-500 truncate">Free Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

