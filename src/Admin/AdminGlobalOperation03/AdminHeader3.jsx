import React from "react";
import { RefreshCw, Download, Bell, Menu, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import AdminLanguageSelector from "../AdminLanguageSelector";

const AdminHeader3 = ({ setIsOpen }) => {
  const { t } = useTranslation();
  return (
    <header className="h-20 flex-shrink-0 border-b border-slate-800/40 flex items-center justify-between px-4 md:px-8 bg-[#060B13]/80 backdrop-blur-xl sticky top-0 z-40">
      <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
        <button
          onClick={() => setIsOpen(true)}
          className="lg:hidden p-2 text-slate-400 hover:bg-slate-800/50 rounded-xl transition-all flex-shrink-0"
        >
          <Menu size={20} />
        </button>

        <div className="flex items-center gap-2 text-[14px] md:text-[14px] font-semibold font-black  overflow-hidden">
          <span className="text-slate-300 md:text-slate-500 hover:text-white md:hover:text-slate-300 cursor-pointer flex-shrink-0 transition-colors">
            {t("admin.header.finance")}
          </span>

          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            <ChevronRight size={12} className="text-slate-700" />
            <span className="text-slate-200 text-[14px] font-semibold">
              {t("Facturion y pagos")}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
        <div className="flex items-center gap-1.5">
          <button className="flex items-center justify-center bg-[#1f2937]/40 hover:bg-slate-800 text-slate-300 p-2.5 md:px-4 md:py-2.5 rounded-xl border border-slate-700/40 transition-all group shadow-sm">
            <RefreshCw
              size={15}
              className="text-[#1D61E7] group-hover:rotate-180 transition-transform duration-500"
            />
            <span className="hidden lg:block text-[14px] font-semibold font-black  ml-2">
              {t("admin.header.sync")}
            </span>
          </button>

          <button className="flex items-center justify-center bg-[#1f2937]/40 hover:bg-slate-800 text-slate-300 p-2.5 md:px-4 md:py-2.5 rounded-xl border border-slate-700/40 transition-all shadow-sm">
            <Download size={15} />
            <span className="hidden lg:block text-[14px] font-black font-semibold ml-2">
              {t("admin.header.download")}
            </span>
          </button>
        </div>

        <div className="hidden xs:block w-[1px] h-6 bg-slate-800/60 mx-1" />

        <div className="flex items-center gap-2.5">
          <AdminLanguageSelector />

          <button className="relative p-2 text-slate-400 hover:text-white transition-all">
            <Bell size={19} />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full border border-[#060B13]" />
          </button>

          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-600 rounded-full flex items-center justify-center font-bold text-[10px] sm:text-xs border border-white/10 shrink-0">
            GA
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader3;
