import React from "react";
import { History, ChevronRight, Menu } from "lucide-react";
import { useTranslation } from "react-i18next";
import Logo from "../../Logo";
import AdminLanguageSelector from "../AdminLanguageSelector";

const DynamicFormHeader = ({ onMenuClick }) => {
  const { t } = useTranslation();
  return (
    <header className="w-full h-[70px] border-b border-white/5 bg-[#0B1219] flex items-center justify-between px-4 md:px-8 shrink-0 z-50">
      <div className="flex items-center gap-4 md:gap-6 min-w-0">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-slate-400 shrink-0"
        >
          <Menu size={22} />
        </button>

        <div className="hidden lg:flex items-center gap-3 pr-6 border-r border-white/5 shrink-0">
          <Logo
            className="h-10 md:h-13 w-auto -ml-2 mt-1  flex items-center gap-2"
            variant="white"
          />

          <span className="text-slate-400 font-medium">Admin</span>

          <span className="bg-[#1E293B] text-blue-400 text-[10px] font-bold px-3 py-1 rounded-md border border-white/5 ml-1">
            {t("admin.dynamic_form.operational_flow")}
          </span>
        </div>

        <nav className="flex items-center gap-2 md:gap-3 text-[14px] font-medium text-slate-500 md:ml-4 min-w-0">
          <span className="hover:text-white cursor-pointer transition-colors shrink-0">
            CMS
          </span>
          <ChevronRight size={14} className="text-slate-300 shrink-0" />

          <span className="hover:text-white text-[12px] cursor-pointer transition-colors shrink-0">
            {t("admin.dynamic_form.form_editor")}
          </span>
          <ChevronRight
            size={14}
            className="hidden md:block text-slate-300 shrink-0"
          />
          <span className="hidden md:block text-white font-semibold whitespace-nowrap truncate">
            {t("admin.dynamic_form.incident_report")}
          </span>
        </nav>
      </div>

      <div className="flex items-center gap-4 md:gap-8 shrink-0">
        <div className="hidden xl:flex items-center gap-8 text-[14px] font-black font-medium text-slate-500">
          <span className="hover:text-white cursor-pointer">Dashboard</span>
          <span className="text-white py-6">CMS</span>
          <span className="hover:text-white cursor-pointer">
            {t("admin.dynamic_form.settings")}
          </span>
        </div>

        <div className="flex items-center gap-3 md:gap-4 pl-4 md:pl-6 border-l border-white/5 shrink-0">
          <AdminLanguageSelector />

          <History
            size={20}
            className="text-slate-600 cursor-pointer hover:text-white transition-colors"
          />

          <div className="text-right hidden sm:block leading-tight">
            <p className="text-white text-[13px] font-bold">Admin User</p>
            <p className="text-slate-600 text-[10px] font-bold uppercase tracking-tighter">
              Super Admin
            </p>
          </div>

          {/* Avatar Icon */}
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#D9D9D9] border border-white/10 shrink-0" />
        </div>
      </div>
    </header>
  );
};

export default DynamicFormHeader;
