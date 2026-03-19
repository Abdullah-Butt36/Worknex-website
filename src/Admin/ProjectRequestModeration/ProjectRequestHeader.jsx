import React, { useState } from "react";
import { Search, Bell, Menu, History, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import AdminLanguageSelector from "../AdminLanguageSelector";

const ProjectRequestHeader = ({ setSidebarOpen, toggleAudit }) => {
  const { t } = useTranslation();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="h-[72px] bg-[#0B1219] border-b border-white/5 flex items-center justify-between px-4 md:px-6 shrink-0 z-50 relative">
      {isSearchOpen && (
        <div className="absolute inset-0 bg-[#0B1219] z-[60] flex items-center px-4 gap-3 lg:hidden">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500"
            />
            <input
              autoFocus
              type="text"
              placeholder={t("admin.header.search_placeholder")}
              className="w-full bg-[#111820] border border-blue-500/30 text-slate-300 text-sm rounded-xl py-2.5 pl-11 pr-4 focus:outline-none"
            />
          </div>
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-2 text-slate-400 hover:text-white"
          >
            <X size={22} />
          </button>
        </div>
      )}

      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors"
        >
          <Menu size={20} />
        </button>

        <div className="relative w-full group hidden lg:block">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search
              size={18}
              className="text-slate-500 group-focus-within:text-blue-500 transition-colors"
            />
          </div>
          <input
            type="text"
            placeholder={t("admin.moderation.search_placeholder")}
            className="w-full bg-[#111820] border border-white/5 text-slate-300 text-sm rounded-xl py-2.5 pl-11 pr-4 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all placeholder:text-slate-600"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        {/* Mobile Search Trigger Icon */}
        <button
          onClick={() => setIsSearchOpen(true)}
          className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors"
        >
          <Search size={20} />
        </button>

        {/* Toggle Audit Sidebar (Desktop) */}
        <button
          onClick={toggleAudit}
          className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-all text-xs font-bold border border-white/5"
        >
          <History size={16} />
          {t("admin.moderation.history")}
        </button>

        <AdminLanguageSelector />

        {/* Notifications */}
        <div className="relative cursor-pointer group">
          <Bell
            size={20}
            className="text-slate-400 group-hover:text-white transition-colors"
          />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-[#0B1219]">
            3
          </span>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3 pl-2 border-l border-white/10 ml-1 md:ml-2 cursor-pointer group">
          <div className="hidden md:block text-right">
            <p className="text-white text-[13px] font-bold leading-none">
              Admin Worknex
            </p>
            <p className="text-slate-500 text-[10px] font-medium mt-1">
              Super Administrador
            </p>
          </div>
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-slate-700 border border-white/10 overflow-hidden ring-2 ring-transparent group-hover:ring-blue-500/50 transition-all">
            <div className="w-full h-full bg-gradient-to-br from-slate-600 to-slate-800" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default ProjectRequestHeader;
