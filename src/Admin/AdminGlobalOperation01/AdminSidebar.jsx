import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  Bookmark,
  CreditCard,
  RefreshCcw,
  Users,
  ShieldCheck,
  Gavel,
  BarChart3,
  Bell,
  Headphones,
  Settings,
  FileText,
  PlusCircle,
} from "lucide-react";
import Logo from "../../Logo";

const AdminSidebar = () => {
  const { t } = useTranslation();
  const [activeItem, setActiveItem] = useState("dashboard");
  const navigate = useNavigate();

  const handleNavigation = (key) => {
    setActiveItem(key);
    const routeMap = {
      "dashboard": "/admin-dashboard-01",
      "subscriptions": "/admin-dashboard-02",
      "billing_payments": "/admin-dashboard-03",
      "reconciliations": "/financial-transactions",
      "users": "/Kyc-user-management",
      "verification": "/identity-verification-review",
      "moderation": "/project-request-moderation",
      "reports": "/stitch-mobile-design",
      "alerts": "/admin-dashboard-01",
      "support": "/dynamic-form",
      "settings": "/admin-dashboard-01",
    };
    if (routeMap[key]) navigate(routeMap[key]);
  };

  const menuItems = [
    { id: "dashboard", name: t("admin.sidebar.dashboard"), icon: <LayoutDashboard size={20} /> },
    { id: "subscriptions", name: t("admin.sidebar.subscriptions"), icon: <Bookmark size={20} /> },
    { id: "billing_payments", name: t("admin.sidebar.billing_payments"), icon: <CreditCard size={20} /> },
    { id: "reconciliations", name: t("admin.sidebar.reconciliations"), icon: <RefreshCcw size={20} /> },
    { id: "users", name: t("admin.sidebar.users"), icon: <Users size={20} /> },
    { id: "verification", name: t("admin.sidebar.verification"), icon: <ShieldCheck size={20} /> },
    { id: "moderation", name: t("admin.sidebar.moderation"), icon: <Gavel size={20} /> },
    { id: "reports", name: t("admin.sidebar.reports"), icon: <BarChart3 size={20} /> },
    { id: "alerts", name: t("admin.sidebar.alerts"), icon: <Bell size={20} /> },
    { id: "support", name: t("admin.sidebar.support"), icon: <Headphones size={20} /> },
  ];

  return (
    <div className="h-full w-full bg-[#0B101B] flex flex-col p-4 overflow-hidden">
      <div className="flex flex-col px-4 mt-0.5 mb-6">
        <div className="flex items-center">
          <Logo className="h-10 md:h-13 w-auto -ml-2" variant="white" />
        </div>

        <p className="text-[14px] font-semibold text-slate-500 font-bold px- mt-1 pl-0">
          {t("admin.sidebar.business_ops")}
        </p>
      </div>

      {/* 2. Nav Links - Hidden scrollbar for smaller height phones */}
      <nav className="flex-1 flex flex-col min-h-0 space-y-1 overflow-y-auto no-scrollbar">
        {menuItems.map((item, idx) => {
          const isActive = activeItem === item.id;
          return (
            <div
              key={idx}
              onClick={() => handleNavigation(item.id)}
              className={`flex items-center gap-3.5 px-4 py-2.5 rounded-[15px] cursor-pointer transition-colors duration-150 group shrink-0 ${
                isActive
                  ? "bg-[#1D61E7]/20 text-[#3b82f6] border border-[#1D61E7]/10"
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-100 border border-transparent"
              }`}
            >
              <span
                className={`${isActive ? "text-[#3b82f6]" : "text-slate-500 group-hover:text-slate-300"}`}
              >
                {item.icon}
              </span>
              <span className="text-[14px] font-semibold tracking-tight">
                {item.name}
              </span>
            </div>
          );
        })}

        { /*Separator & Configuración*/}
        <div className="mt-2 pt-2 border-t border-slate-800/20 shrink-0">
          <div
            onClick={() => handleNavigation("settings")}
            className={`flex items-center gap-3.5 px-4 py-2.5 rounded-[15px] cursor-pointer transition-colors duration-150 group ${
              activeItem === "settings"
                ? "bg-[#1D61E7]/20 text-[#3b82f6] border border-[#1D61E7]/10"
                : "text-slate-400 hover:bg-white/5 hover:text-slate-100 border border-transparent"
            }`}
          >
            <Settings
              size={20}
              className={
                activeItem === "settings"
                  ? "text-[#3b82f6]"
                  : "text-slate-500 group-hover:text-slate-300"
              }
            />
            <span className="text-[14px] font-semibold tracking-tight">
              {t("admin.sidebar.settings")}
            </span>
          </div>
        </div>

        {/* Language Selector */}
       
      </nav>

      {/* 3. Bottom Action Button - Fixed at bottom */}
      <div className="mt-auto pt-4 pb-2 shrink-0">
        <button className="w-full bg-[#1D61E7] hover:bg-blue-600 py-3.5 rounded-full flex items-center justify-center gap-3 text-white text-[15px] font-semibold font-black transition-all shadow-lg shadow-blue-900/30 active:scale-[0.98]">
          <div className="relative">
            <FileText size={18} />
            <div className="absolute -bottom-1 -right-1 bg-[#1D61E7] rounded-full border border-[#0B101B]">
              <PlusCircle size={10} fill="white" className="text-[#1D61E7]" />
            </div>
          </div>
          <span className="whitespace-nowrap">{t("admin.sidebar.generate_report")}</span>
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
