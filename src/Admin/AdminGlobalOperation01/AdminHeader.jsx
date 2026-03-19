import React, { useState } from "react";
import { Search, Bell, ChevronRight, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import AdminLanguageSelector from "../AdminLanguageSelector";

const AdminHeader = () => {
  const { t } = useTranslation();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="h-full px-4 lg:px-8 flex items-center relative bg-transparent">
      {!isSearchOpen && (
        <div className="flex items-center gap-1.5 text-[14px]  sm:text-sm shrink-0">
          <span className="text-slate-500  whitespace-nowrap">
            {t("admin.header.business")}
          </span>
          <ChevronRight
            size={14}
            className="text-slate-700 hidden lg:block flex-shrink-0"
          />

          <span className="text-slate-200 hidden lg:block font-semibold tracking-tight">
            {t("admin.header.main_dashboard")}
          </span>
        </div>
      )}

      <div
        className={`flex items-center flex-1 justify-end ${isSearchOpen ? "w-full" : "ml-auto"}`}
      >
        <div
          className={`relative transition-all duration-300 ${isSearchOpen ? "w-full flex items-center gap-3" : "hidden lg:block"}`}
        >
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            size={16}
          />
          <input
            type="text"
            placeholder={t("admin.header.search_placeholder")}
            className={`bg-[#161e2d] border border-slate-800 rounded-full py-2 pl-10 pr-4 text-sm outline-none focus:border-blue-500 transition-all ${isSearchOpen ? "w-full" : "w-64"}`}
            autoFocus={isSearchOpen}
          />
          {isSearchOpen && (
            <button
              onClick={() => setIsSearchOpen(false)}
              className=" text-slate-400"
            >
              <X size={20} className="pb-2" />
            </button>
          )}
        </div>

        {!isSearchOpen && (
          <div className="flex items-center gap-1 sm:gap-5 ml-4 sm:ml-10">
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
              AD
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminHeader;
