import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  Settings,
  FileText,
  RefreshCw,
  Users,
  CheckCircle2,
  ShieldAlert,
  BarChart3,
  X,
} from "lucide-react";
import Logo from "../../Logo";

const FinancialTransactionSidebar = ({ isOpen, setIsOpen }) => {
  const { t } = useTranslation();
  const [activeItem, setActiveItem] = useState("billing");
  const navigate = useNavigate();

  const handleNavigation = (key) => {
    setActiveItem(key);
    const routeMap = {
      dashboard: "/admin-dashboard-01",
      subscriptions: "/admin-dashboard-02",
      billing: "/financial-transactions",
      reconciliations: "/financial-transactions",
      users: "/Kyc-user-management",
      verification: "/identity-verification-review",
      moderation: "/project-request-moderation",
      reports: "/stitch-mobile-design",
    };
    if (routeMap[key]) navigate(routeMap[key]);
    if (window.innerWidth < 1024 && setIsOpen) setIsOpen(false);
  };

  const menuGroups = [
    {
      id: "main",
      title: t("admin.sidebar.main"),
      items: [
        {
          id: "dashboard",
          name: t("admin.sidebar.dashboard"),
          icon: <LayoutDashboard size={19} />,
        },
        {
          id: "subscriptions",
          name: t("admin.sidebar.subscriptions"),
          icon: <FileText size={19} />,
        },
      ],
    },
    {
      id: "finance",
      title: t("admin.sidebar.finance"),
      items: [
        {
          id: "billing",
          name: t("admin.sidebar.billing"),
          icon: <FileText size={19} />,
        },
        {
          id: "reconciliations",
          name: t("admin.sidebar.reconciliations"),
          icon: <RefreshCw size={19} />,
        },
      ],
    },
    {
      id: "administration",
      title: t("Administration"),
      items: [
        {
          id: "users",
          name: t("admin.sidebar.users"),
          icon: <Users size={19} />,
        },
        {
          id: "verification",
          name: t("admin.sidebar.verification"),
          icon: <CheckCircle2 size={19} />,
        },
        {
          id: "moderation",
          name: t("admin.sidebar.moderation"),
          icon: <ShieldAlert size={19} />,
        },
        {
          id: "reports",
          name: t("admin.sidebar.reports"),
          icon: <BarChart3 size={19} />,
        },
      ],
    },
  ];

  return (
    <aside
      className={`
      fixed inset-y-0 left-0 z-[100] w-[260px] bg-[#0B1219] border-r border-white/5 
      flex flex-col transition-transform duration-300 ease-in-out
      lg:static lg:translate-x-0 
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
    `}
    >
      <div className="h-[90px] flex items-center justify-between px-6 border-b border-white/5 shrink-0 relative">
        <div className="flex flex-col">
          <div className="flex items-center ">
            <Logo className="h-10 md:h-13 w-auto -ml-2" variant="white" />
          </div>

          <p className="text-[14px] text-slate-500 font-semibold px-1  mt-0.5">
            Admin Backoffice
          </p>
        </div>

        <button
          onClick={() => setIsOpen(false)}
          className="lg:hidden text-slate-500  hover:text-white transition-colors absolute right-9 top-5.5"
        >
          <X size={22} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-4 no-scrollbar space-y-7">
        {menuGroups.map((group) => (
          <div key={group.id} className="text-left">
            <p className="text-[15px] font-semibold text-slate-400 mb-4 ml-3">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = activeItem === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className={`
                      w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all
                      ${
                        isActive
                          ? "bg-[#2563EB] text-white shadow-lg shadow-blue-600/20"
                          : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
                      }
                    `}
                  >
                    <span
                      className={isActive ? "text-white" : "text-slate-500"}
                    >
                      {item.icon}
                    </span>
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5 bg-[#080E14]/50">
        <div className="flex items-center gap-3 px-2 py-1 text-left">
          <div className="w-9 h-9 rounded-full bg-slate-700 overflow-hidden border border-white/10 shrink-0">
            <div className="w-full h-full bg-gradient-to-tr from-slate-600 to-slate-500" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-[13px] font-bold truncate">
              Carlos Ruiz
            </p>
            <p className="text-slate-500 text-[11px] truncate">
              Admin. General
            </p>
          </div>
          <Settings
            size={16}
            className="text-slate-600 cursor-pointer hover:text-white shrink-0"
          />
        </div>
      </div>
    </aside>
  );
};

export default FinancialTransactionSidebar;
