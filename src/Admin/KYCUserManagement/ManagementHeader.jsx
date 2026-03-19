import React from "react";
import { Menu, Bell } from "lucide-react";
import { useTranslation } from "react-i18next";
import AdminLanguageSelector from "../AdminLanguageSelector";

const ManagementHeader = ({ onMenuClick }) => {
  const { t } = useTranslation();
  return (
    <header className="h-16 flex items-center justify-between px-6 md:px-10 border-b border-white/5 bg-[#0B1219]/60 backdrop-blur-md z-40 shrink-0">
      <nav className="flex items-center gap-2 text-[16px] font-semibold ">
        <span className="text-slate-500">{t("admin.header.home")}</span>
        <span className="text-slate-700">/</span>
        <span className="text-slate-500">{t("admin.sidebar.users")}</span>
        <span className="text-slate-700 hidden lg:block">/</span>
        <span className="text-[#00E676] hidden lg:block">
          {t("admin.kyc.kyc_management")}
        </span>
      </nav>

      <div className="flex items-center gap-4">
        <AdminLanguageSelector />

        <button className="relative p-2 text-slate-500 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0B1219]" />
        </button>
        <button onClick={onMenuClick} className="lg:hidden p-2 text-slate-500">
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
};

export default ManagementHeader;
