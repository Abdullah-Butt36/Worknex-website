import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  CreditCard,
  Receipt,
  Users,
  ShieldAlert,
  Settings,
  X,
} from "lucide-react";
import Logo from "../../Logo";

const ProjectRequestSidebar = ({ isOpen, setIsOpen }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("moderation");
  const navigate = useNavigate();

  const handleNavigation = (id) => {
    setActiveTab(id);
    const routeMap = {
      dashboard: "/admin-dashboard-01",
      subscriptions: "/admin-dashboard-02",
      billing: "/financial-transactions",
      users_kyc: "/Kyc-user-management",
      moderation: "/project-request-moderation",
      settings: "/admin-dashboard-01",
    };
    if (id && routeMap[id]) navigate(routeMap[id]);
    if (window.innerWidth < 1024 && setIsOpen) setIsOpen(false);
  };

  const navItems = [
    {
      id: "dashboard",
      name: t("Tablero Principal"),
      icon: <LayoutDashboard size={20} />,
    },
    {
      id: "subscriptions",
      name: t("admin.sidebar.subscriptions"),
      icon: <CreditCard size={20} />,
    },
    {
      id: "billing",
      name: t("admin.sidebar.billing"),
      icon: <Receipt size={20} />,
    },
    {
      id: "users_kyc",
      name: t("admin.sidebar.users_kyc"),
      icon: <Users size={20} />,
    },
    {
      id: "moderation",
      name: t("admin.sidebar.moderation"),
      icon: <ShieldAlert size={20} />,
    },
    {
      id: "settings",
      name: t("admin.sidebar.settings"),
      icon: <Settings size={20} />,
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[65] lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`
        fixed lg:static inset-y-0 left-0 z-[70]
        w-[260px] bg-[#0B1219] border-r border-white/5
        transform ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 transition-all duration-300 ease-in-out
        flex flex-col h-screen
      `}
      >
        {/* LOGO SECTION  */}
        <div className="pt-3 px-8 pb-5 flex items-center justify-between shrink-0">
          <div className="flex flex-col gap-1">
            <Logo className="h-10 md:h-13 w-auto" variant="white" />
            <p className="text-[14px] text-slate-400 font-semibold  mt-2 opacity-60">
              Global Admin
            </p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-slate-400"
          >
            <X size={22} className="mb-9" />
          </button>
        </div>

        {/* NAVIGATION - Pixel Perfect spacing */}
        <nav className="flex-1 px-3  space-y-1.5 overflow-y-auto no-scrollbar">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`
                  w-full flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 group
                  ${
                    isActive
                      ? "bg-[#1E293B] text-[#3B82F6] shadow-sm"
                      : "text-slate-500 hover:text-slate-200 hover:bg-white/5"
                  }
                `}
              >
                <span
                  className={`${isActive ? "text-[#3B82F6]" : "group-hover:text-slate-200"}`}
                >
                  {item.icon}
                </span>
                <span className="text-[14px] font-semibold tracking-tight">
                  {item.name}
                </span>
              </button>
            );
          })}
        </nav>

        {/* INDICATOR BOX (Optional - As per some Worknex variants) */}
        <div className="p-6 mt-auto">
          <div className="bg-[#111820] border border-white/5 rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                {t("admin.sidebar.system_active")}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              V 2.4.0 - {t("admin.sidebar.monitoring_requests")}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default ProjectRequestSidebar;
