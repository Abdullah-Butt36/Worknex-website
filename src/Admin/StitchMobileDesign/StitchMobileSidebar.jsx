import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  BarChart3,
  Settings,
  PieChart,
  X,
  LogOut,
} from "lucide-react";
import Logo from "../../Logo";

const StitchMobileSidebar = ({ isOpen, setIsOpen }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("dashboard");
  const navigate = useNavigate();

  const handleNavigation = (id) => {
    setActiveTab(id);
    const routeMap = {
      dashboard: "/admin-dashboard-01",
      users: "/Kyc-user-management",
      finance: "/admin-dashboard-03",
      reports: "/stitch-mobile-design",
      analytics: "/stitch-mobile-design",
      settings: "/admin-dashboard-01",
    };
    if (id && routeMap[id]) navigate(routeMap[id]);
    if (window.innerWidth < 1024 && setIsOpen) setIsOpen(false);
  };

  const menuItems = [
    {
      id: "dashboard",
      name: t("admin.sidebar.dashboard"),
      icon: <LayoutDashboard size={20} />,
      section: t("admin.sidebar.main"),
    },
    {
      id: "users",
      name: t("admin.sidebar.users"),
      icon: <Users size={20} />,
      section: t("admin.sidebar.main"),
    },
    {
      id: "finance",
      name: t("admin.sidebar.finance"),
      icon: <CreditCard size={20} />,
      section: t("admin.sidebar.operations"),
    },
    {
      id: "reports",
      name: t("admin.sidebar.reports"),
      icon: <BarChart3 size={20} />,
      section: t("admin.sidebar.operations"),
    },
    {
      id: "analytics",
      name: t("Analytics"),
      icon: <PieChart size={20} />,
      section: t("admin.sidebar.operations"),
    },
    {
      id: "settings",
      name: t("admin.sidebar.settings"),
      icon: <Settings size={20} />,
      section: t("admin.sidebar.system"),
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
        {/* Logo Section */}
        <div className="pt-8 px-6 pb-6 flex items-center justify-between shrink-0">
          <div className="flex flex-col gap-1">
            <Logo className="h-10 md:h-13 w-auto" variant="white" />
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">
              Admin Backoffice
            </p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-slate-500 hover:text-white"
          >
            <X size={22} className="mb-6.5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto no-scrollbar">
          {menuItems.map((item, index) => {
            const isActive = activeTab === item.id;
            const showSectionLabel = index === 2 || index === 5;

            return (
              <React.Fragment key={item.id}>
                {showSectionLabel && (
                  <div className="pt-6 pb-2 px-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">
                      {item.section}
                    </span>
                  </div>
                )}
                <button
                  onClick={() => handleNavigation(item.id)}
                  className={`
                    w-full flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 group
                    ${
                      isActive
                        ? "bg-[#2563EB] text-white shadow-lg shadow-blue-600/20"
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                    }
                  `}
                >
                  <span
                    className={`${isActive ? "text-white" : "group-hover:text-slate-200"}`}
                  >
                    {item.icon}
                  </span>
                  <span className="text-[14px] font-semibold tracking-tight">
                    {item.name}
                  </span>
                </button>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Profile Section */}
        <div className="p-4 mt-auto border-t border-white/5 bg-[#0B1219] shrink-0">
          <div className="flex items-center justify-between p-2 rounded-2xl hover:bg-white/5 transition-all cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white/10">
                  <div className="w-full h-full bg-slate-400" />
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#0B1219] rounded-full" />
              </div>
              <div className="overflow-hidden">
                <p className="text-white text-[13px] font-bold truncate">
                  Carlos Ruiz
                </p>
                <p className="text-slate-500 text-[10px] font-medium truncate uppercase">
                  Admin. General
                </p>
              </div>
            </div>
            <button className="text-slate-500 hover:text-red-400 p-1">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </>
  );
};

export default StitchMobileSidebar;
