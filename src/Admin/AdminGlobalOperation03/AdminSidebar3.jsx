import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  Briefcase,
  CreditCard,
  Users,
  Bell,
  LifeBuoy,
  Settings,
  FileText,
  X,
} from "lucide-react";
import Logo from "../../Logo";

const AdminSidebar3 = ({ isOpen, setIsOpen }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("finance_billing");
  const navigate = useNavigate();

  const handleNavigation = (key) => {
    setActiveTab(key);
    const routeMap = {
      dashboard: "/admin-dashboard-01",
      operations: "/admin-dashboard-03",
      finance_billing: "/admin-dashboard-03",
      users: "/Kyc-user-management",
      alerts: "/admin-dashboard-01",
      support: "/dynamic-form",
      settings: "/admin-dashboard-01",
    };
    if (routeMap[key]) navigate(routeMap[key]);
    if (window.innerWidth < 1024 && setIsOpen) setIsOpen(false);
  };

  const menuItems = [
    {
      id: "dashboard",
      name: t("admin.sidebar.dashboard"),
      icon: <LayoutDashboard size={20} />,
    },
    {
      id: "operations",
      name: t("admin.sidebar.operations"),
      icon: <Briefcase size={20} />,
    },
    {
      id: "finance_billing",
      name: t("admin.sidebar.finance_billing"),
      icon: <CreditCard size={20} />,
    },
    { id: "users", name: t("admin.sidebar.users"), icon: <Users size={20} /> },
    { id: "alerts", name: t("admin.sidebar.alerts"), icon: <Bell size={20} /> },
    {
      id: "support",
      name: t("admin.sidebar.support"),
      icon: <LifeBuoy size={20} />,
    },
  ];

  return (
    <aside
      className={`
      fixed inset-y-0 left-0 z-50 w-64 bg-[#0B111D] border-r border-slate-800/40 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
    `}
    >
      <div className="h-20 flex items-center justify-between px-8 mt-4">
        <div className="flex flex-col px-1 mt-5 mb-5.5">
          <div className="flex items-center">
            <Logo className="h-10 md:h-13 w-auto -ml-2" variant="white" />
          </div>

          <p className="text-[14px] text-slate-500 font-semibold px-1  mt-1 pl-0">
            Global Admin
          </p>
        </div>

        <button
          onClick={() => setIsOpen(false)}
          className="lg:hidden text-slate-500 mb-6.5 hover:text-white"
        >
          <X size={24} />
        </button>
      </div>

      <nav className="mt-6 px-3 space-y-1.5">
        {menuItems.map((item, idx) => {
          const isActive = activeTab === item.id;
          return (
            <div
              key={idx}
              onClick={() => handleNavigation(item.id)}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group
                border border-transparent ${
                  isActive
                    ? "bg-[#1D61E7]/15 text-[#1D61E7] border-[#1D61E7]/20 shadow-[0_4px_12px_rgba(29,97,231,0.05)]"
                    : "text-slate-500 hover:bg-slate-800/40 hover:text-slate-300"
                }
              `}
            >
              <span
                className={`${isActive ? "text-[#1D61E7]" : "text-slate-500 group-hover:text-slate-300"}`}
              >
                {item.icon}
              </span>
              <span className="text-[15px] font-semibold tracking-tight">
                {item.name}
              </span>
            </div>
          );
        })}
      </nav>

      <div className="absolute bottom-8 left-0 w-full px-4 space-y-5">
        <div
          onClick={() => handleNavigation("settings")}
          className={`flex items-center gap-3 px-4 py-2 rounded-xl cursor-pointer transition-all border border-transparent ${
            activeTab === "settings"
              ? "text-[#1D61E7] bg-[#1D61E7]/10"
              : "text-slate-500 hover:text-slate-300"
          }`}
        >
          <Settings size={20} />
          <span className="text-[15px] font-semibold tracking-tight">
            {t("admin.sidebar.settings")}
          </span>
        </div>

        <button className="w-full bg-[#1D61E7] hover:bg-blue-600 text-white flex items-center justify-center gap-2.5 py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-blue-900/20 active:scale-[0.97] transition-all group">
          <FileText
            size={18}
            className="group-hover:rotate-6 transition-transform"
          />
          <span className="font-semibold text-[14px]">
            {t("admin.sidebar.sales_book")}
          </span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar3;
