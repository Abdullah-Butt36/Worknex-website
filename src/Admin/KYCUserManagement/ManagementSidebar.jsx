import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  CreditCard,
  Receipt,
  Users,
  ShieldAlert,
  ShieldCheck,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import Logo from "../../Logo";

const ManagementSidebar = ({ isOpen, setIsOpen }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("users_kyc");
  const navigate = useNavigate();

  const handleNavigation = (id) => {
    setActiveTab(id);
    const routeMap = {
      dashboard: "/admin-dashboard-01",
      subscriptions: "/admin-dashboard-02",
      billing_payments: "/admin-dashboard-03",
      users_kyc: "/Kyc-user-management",
      moderation: "/project-request-moderation",
      audit: "/Kyc-user-management",
      settings: "/admin-dashboard-01",
    };
    if (id && routeMap[id]) navigate(routeMap[id]);
    if (window.innerWidth < 1024 && setIsOpen) setIsOpen(false);
  };

  const menuItems = [
    {
      id: "dashboard",
      name: t("admin.sidebar.main_dashboard"),
      icon: <LayoutDashboard size={20} />,
    },
    {
      id: "subscriptions",
      name: t("admin.sidebar.subscriptions"),
      icon: <CreditCard size={20} />,
    },
    {
      id: "billing_payments",
      name: t("admin.sidebar.billing_payments"),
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
  ];

  const systemItems = [
    {
      id: "audit",
      name: t("admin.sidebar.audit"),
      icon: <ShieldCheck size={20} />,
    },
    {
      id: "settings",
      name: t("admin.sidebar.settings"),
      icon: <Settings size={20} />,
    },
  ];

  return (
    <>
      <style>
        {`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}
      </style>

      <aside
        className={`
        fixed lg:static inset-y-0 left-0 z-[60]
        w-[280px] bg-[#0B1219] border-r border-white/5
        transform ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 transition-all duration-300 ease-in-out
        flex flex-col h-screen overflow-hidden
      `}
      >
        <div className="pt-6 px-7.5 pb-2 flex-shrink-0 flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center -ml-1">
              <Logo className="h-10 md:h-13 w-auto" variant="white" />
            </div>
            <p className="text-[14px] text-slate-500 font-semibold  mt-2 pl-0.5">
              Admin Console
            </p>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-slate-500 hover:text-white"
          >
            <X size={24} className="mb-7.5" />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-1 overflow-y-auto no-scrollbar">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`
                  w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group relative
                  ${
                    isActive
                      ? "bg-[#1E293B] text-[#3B82F6]"
                      : "text-slate-500 hover:text-slate-200 hover:bg-white/5"
                  }
                `}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-[#3B82F6] rounded-r-full" />
                )}
                <span
                  className={`${isActive ? "text-[#3B82F6]" : "group-hover:text-slate-200"}`}
                >
                  {item.icon}
                </span>
                <span className="text-[14px] font-semibold tracking-wide">
                  {item.name}
                </span>
              </button>
            );
          })}

          <div className="pt-8 pb-4 px-4">
            <span className="text-[16px] font-black font-semibold  text-slate-400">
              {t("admin.sidebar.system")}
            </span>
          </div>

          {systemItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`
                  w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group
                  ${
                    isActive
                      ? "bg-[#1E293B] text-[#3B82F6]"
                      : "text-slate-500 hover:text-slate-200 hover:bg-white/5"
                  }
                `}
              >
                <span
                  className={`${isActive ? "text-[#3B82F6]" : "group-hover:text-slate-200"}`}
                >
                  {item.icon}
                </span>
                <span className="text-[14px] font-semibold tracking-wide">
                  {item.name}
                </span>
              </button>
            );
          })}
        </nav>

        {/* BOTTOM PROFILE  */}
        <div className="p-4 flex-shrink-0 border-t border-white/5 bg-black/10 mb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-white font-bold text-[11px]">
                CM
              </div>
              <div className="overflow-hidden text-left">
                <p className="text-white text-[13px] font-semibold truncate">
                  Carlos M.
                </p>
                <p className="text-slate-500 text-[10px] font-medium truncate ">
                  Super Admin
                </p>
              </div>
            </div>
            <button className="text-slate-500 hover:text-red-400 transition-colors p-1">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default ManagementSidebar;
