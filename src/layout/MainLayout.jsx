// src/layout/MainLayout.jsx
import React from "react";
import { Bell, Bot, Menu, Plane, LogOut } from "lucide-react";
import { navItems } from "../data/navItems";

const MainLayout = ({
  activeTab,
  setActiveTab,
  isMobileNavOpen,
  setIsMobileNavOpen,
  pageTitle,
  children,
  onLogout,
}) => {
  return (
    <div className="flex h-screen overflow-hidden bg-[#F5F7FA]">
      
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-white flex-col border-r border-slate-100 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-20">
        
        {/* Logo */}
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

        {/* Navigation */}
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

        {/* User + Logout */}
        <div className="p-4 border-t border-slate-50 space-y-3">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-50">
            <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-bold text-xs">
              Y
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">
                Yaswanth
              </p>
              <p className="text-xs text-slate-500 truncate">Logged in</p>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

      </aside>

      {/* Main Section */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative z-10">

        {/* Header */}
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

          <div className="flex items-center gap-3 md:gap-6">
            
            {/* Search */}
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

            {/* Notifications */}
            <button className="relative p-2.5 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>

            {/* Mobile logout */}
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 md:hidden"
            >
              <LogOut className="w-3 h-3" />
              Logout
            </button>

          </div>
        </header>

        {/* Mobile Nav Dropdown */}
        {isMobileNavOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTab(item.name);
                    setIsMobileNavOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm ${
                    active
                      ? "bg-teal-50 text-teal-600"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 pt-2">
          {children}
        </div>

      </main>
    </div>
  );
};

export default MainLayout;
