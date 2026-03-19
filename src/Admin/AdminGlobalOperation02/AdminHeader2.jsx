import React, { useState } from "react";
import { Menu, Search, Bell, X, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import AdminLanguageSelector from "../AdminLanguageSelector";

const AdminHeader2 = ({ setSidebarOpen }) => {
  const { t } = useTranslation();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="h-20 border-b border-slate-800/40 bg-[#0B111D]/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-4 md:px-10">
      {isSearchOpen && (
        <div className="absolute inset-0 bg-[#0B111D] z-50 flex items-center px-4 animate-in slide-in-from-top duration-300 md:hidden">
          <div className="flex items-center bg-[#161F2E] border border-slate-800/60 rounded-full px-4 py-2.5 w-full">
            <Search size={18} className="text-[#1D61E7]" />
            <input
              autoFocus
              type="text"
              placeholder={t("admin.header.search_user_placeholder")}
              className="bg-transparent border-none outline-none text-sm ml-3 text-white w-full"
            />
            <button onClick={() => setIsSearchOpen(false)} className="p-1">
              <X size={20} className="text-slate-500" />
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-4">
        {!isSearchOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 text-slate-400 hover:bg-slate-800 rounded-lg transition-all"
          >
            <Menu size={24} />
          </button>
        )}

        <div className="flex items-center gap-1.5 text-[12px] sm:text-sm shrink-0">
          <span className="text-slate-500 whitespace-nowrap">
            {t("admin.header.home")}
          </span>
          <ChevronRight size={14} className="text-slate-700 flex-shrink-0 hidden lg:block" />
          <span className="text-slate-200 hidden lg:block font-semibold tracking-tight">
            {t("admin.header.of_subscriptions")}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-8">
        <div className="hidden md:flex items-center bg-[#161F2E] border border-slate-800/50 rounded-xl px-4 py-2.5 w-64 lg:w-80 group focus-within:border-[#1D61E7]/50 transition-all shadow-inner">
          <Search
            size={18}
            className="text-slate-500 group-focus-within:text-[#1D61E7]"
          />
          <input
            type="text"
            placeholder={t("admin.header.search_user_placeholder")}
            className="bg-transparent border-none outline-none text-[13px] ml-3 text-white placeholder:text-slate-600 w-full font-medium"
          />
        </div>

        <div className="flex items-center gap-2 sm:gap-5 ml-4 sm:ml-10">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="lg:hidden p-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <Search size={22} />
            </button>

            <AdminLanguageSelector />

            <div className="relative p-1.5 text-slate-400 hover:text-white cursor-pointer">
              <Bell size={20} />

            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0b111e]"></span>
          </div>

          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-600 rounded-full flex items-center justify-center font-bold text-[10px] sm:text-xs border border-white/10 shrink-0">
            GA
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader2;
