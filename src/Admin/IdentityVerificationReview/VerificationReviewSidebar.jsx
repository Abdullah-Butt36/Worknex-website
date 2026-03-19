import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LayoutGrid,
  CreditCard,
  Receipt,
  Users,
  ShieldCheck,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import Logo from "../../Logo";

const VerificationReviewSidebar = ({ onClose }) => {
  const { t } = useTranslation();
  // Logic: Default active tab set to KYC
  const [activeTab, setActiveTab] = useState("kyc");
  const navigate = useNavigate();

  const handleNavigation = (id) => {
    setActiveTab(id);
    const routeMap = {
      dashboard: "/admin-dashboard-01",
      subs: "/admin-dashboard-02",
      billing: "/admin-dashboard-03",
      kyc: "/Kyc-user-management",
      mod: "/project-request-moderation",
      settings: "/admin-dashboard-01",
    };
    if (id && routeMap[id]) navigate(routeMap[id]);
    if (window.innerWidth < 1024 && onClose) onClose();
  };

  const navLinks = [
    {
      id: "dashboard",
      icon: <LayoutGrid size={18} />,
      label: t("admin.sidebar.dashboard"),
    },
    {
      id: "subs",
      icon: <CreditCard size={18} />,
      label: t("admin.sidebar.subscriptions"),
    },
    {
      id: "billing",
      icon: <Receipt size={18} />,
      label: t("admin.sidebar.billing"),
    },
    {
      id: "kyc",
      icon: <Users size={18} />,
      label: t("admin.sidebar.users_kyc"),
    },
    {
      id: "mod",
      icon: <ShieldCheck size={18} />,
      label: t("admin.sidebar.moderation"),
    },
    {
      id: "settings",
      icon: <Settings size={18} />,
      label: t("admin.sidebar.settings"),
    },
  ];

  return (
    <aside className="w-full lg:w-64 bg-[#0B1219] border-r border-white/5 h-full flex flex-col shrink-0 overflow-y-auto no-scrollbar relative">
      <button
        onClick={onClose}
        className="lg:hidden absolute top-6 right-6 p-2 text-slate-500 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 active:scale-90 z-50"
      >
        <X size={20} />
      </button>

      <div className="p-6 lg:p-8 shrink-0">
        <div className="flex flex-col">
          <div className="flex items-center">
            <Logo className="h-10 lg:h-14 w-auto " variant="white" />
          </div>
          <p className="text-[15px] text-slate-500 font-black font-semibold  mt-3 opacity-80">
            {t("admin.verification.backoffice")}
          </p>
        </div>
      </div>

      {/* --- NAVIGATION LINKS (Smooth Transitions) --- */}
      <nav className="flex-1 px-4 space-y-1 mb-6">
        {navLinks.map((link) => (
          <SidebarLink
            key={link.id}
            icon={link.icon}
            label={link.label}
            active={activeTab === link.id}
            onClick={() => handleNavigation(link.id)}
          />
        ))}
      </nav>

      {/* --- ADMIN PROFILE FOOTER --- */}
      <div className="p-4 mt-auto border-t border-white/5 bg-[#0B1219]">
        <div className="bg-blue-600/5 border border-blue-500/10 rounded-2xl p-4 flex items-center gap-3 relative overflow-hidden group cursor-pointer hover:bg-blue-600/10 transition-all">
          <div className="relative shrink-0">
            <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs ring-2 ring-blue-500/20 shadow-lg">
              AO
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 lg:w-3.5 lg:h-3.5 bg-emerald-500 border-2 border-[#0B1219] rounded-full" />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs lg:text-[13px] font-bold text-white truncate">
              Admin Op.
            </p>
            <p className="text-[9px] lg:text-[10px] text-slate-500 font-medium truncate mt-0.5">
              {t("admin.sidebar.active_session", { time: "2h" })}
            </p>
          </div>

          <LogOut
            size={14}
            className="text-slate-600 group-hover:text-rose-500 transition-colors shrink-0"
          />
        </div>
      </div>
    </aside>
  );
};

// Sub-component with optimized "Anti-Jump" logic
const SidebarLink = ({ icon, label, active, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`
        flex items-center gap-3.5 px-4 py-3 rounded-xl cursor-pointer 
        transition-all duration-300 ease-out group relative border
        ${
          active
            ? "bg-blue-600/10 text-blue-500 border-blue-500/10 shadow-[inset_0_0_15px_rgba(37,99,235,0.02)]"
            : "text-slate-500 hover:text-slate-300 hover:bg-white/[0.03] border-transparent"
        }
      `}
    >
      <span
        className={`transition-colors duration-300 ${active ? "text-blue-500" : "text-slate-600 group-hover:text-slate-400"}`}
      >
        {icon}
      </span>
      <span className="text-xs lg:text-[14px] font-semibold tracking-tight whitespace-nowrap">
        {label}
      </span>

      <div
        className={`
        ml-auto w-1 h-4 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]
        transition-all duration-300 transform
        ${active ? "opacity-100 scale-100" : "opacity-0 scale-0"}
      `}
      />
    </div>
  );
};

export default VerificationReviewSidebar;
