import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  CreditCard,
  PieChart,
  Users,
  Bell,
  LifeBuoy,
  Settings,
  Plus,
  X,
} from "lucide-react";
import Logo from "../../Logo";

const AdminSidebar2 = ({ isOpen, setIsOpen }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("subscriptions");
  const navigate = useNavigate();

  const handleNavigation = (key) => {
    setActiveTab(key);
    const routeMap = {
      dashboard: "/admin-dashboard-01",
      subscriptions: "/admin-dashboard-02",
      finance: "/admin-dashboard-03",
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
      id: "subscriptions",
      name: t("admin.sidebar.subscriptions"),
      icon: <CreditCard size={20} />,
    },
    {
      id: "finance",
      name: t("admin.sidebar.billing_payments"),
      icon: <PieChart size={20} />,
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
      fixed inset-y-0 left-0 z-50 w-72 bg-[#0B111D] border-r border-slate-800/40 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
    `}
    >
      <div className="h-20 flex items-center justify-between px-8 mt-4">
        <div className="flex flex-col px-2 mt-5 mb-5.5">
          <div className="flex items-center">
            <Logo className="h-10 md:h-13 w-auto -ml-2" variant="white" />
          </div>

          <p className="text-[14px] text-slate-500 font-semibold px-1  mt-1 pl-0">
            {t("Global Admin") || "Global Admin"}
          </p>
        </div>

        <button
          onClick={() => setIsOpen(false)}
          className="lg:hidden text-slate-500 mb-6.5 hover:text-white"
        >
          <X size={24} />
        </button>
      </div>

      <nav className="mt-5 px-4 space-y-1">
        {menuItems.map((item, idx) => {
          const isActive = activeTab === item.id;
          return (
            <div
              key={idx}
              onClick={() => handleNavigation(item.id)}
              className={`
                flex items-center gap-4 px-5 py-3.5 rounded-2xl cursor-pointer transition-all duration-200 group
                border-2 ${
                  isActive
                    ? "bg-[#1D61E7]/15 text-[#1D61E7] border-[#1D61E7]/20 shadow-[0_4px_12px_rgba(29,97,231,0.1)]"
                    : "text-slate-500 hover:bg-slate-800/30 hover:text-slate-300 border-transparent"
                }
              `}
            >
              <span
                className={`${isActive ? "text-[#1D61E7]" : "text-slate-500 group-hover:text-slate-300"}`}
              >
                {item.icon}
              </span>
              <span className="text-[14px] font-semibold tracking-tight">
                {item.name}
              </span>
            </div>
          );
        })}
      </nav>

      <div className="absolute bottom-10 left-0 w-full px-5 space-y-6">
        <div
          onClick={() => handleNavigation("settings")}
          className={`flex items-center gap-4 px-5 py-3 rounded-2xl cursor-pointer transition-all border-2 border-transparent ${activeTab === "settings" ? "text-[#1D61E7] bg-[#1D61E7]/10 border-[#1D61E7]/10" : "text-slate-500 hover:text-slate-300"}`}
        >
          <Settings size={20} />
          <span className="text-[15px] font-bold tracking-tight">
            {t("admin.sidebar.settings")}
          </span>
        </div>

        <button className="w-full bg-[#1D61E7] hover:bg-blue-600 text-white flex items-center justify-center gap-3 py-4 rounded-full active:scale-[0.96] transition-transform group">
          <div className="bg-white/20 p-1 rounded-full">
            <Plus size={16} strokeWidth={3} />
          </div>
          <span className="text-[15px] font-black font-semibold">
            {t("admin.sidebar.new_subscription")}
          </span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar2;
