import React, { useState } from "react";
import {
  Home,
  Briefcase,
  MessageSquare,
  Settings,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../../Logo";

const Sidebar = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    {
      name: t("active_chat.home"),
      icon: <Home size={20} />,
      href: "/client-dashboard",
    },
    {
      name: t("active_chat.opportunities"),
      icon: <Briefcase size={20} />,
      href: "/opportunities-feed",
    },
    {
      name: t("active_chat.messages"),
      icon: <MessageSquare size={20} />,
      href: "/message-center",
      active: true,
    },
    {
      name: t("active_chat.settings"),
      icon: <Settings size={20} />,
      href: "/dashboard-home",
    },
  ];

  return (
    <>
      <div className="lg:hidden fixed top-0 right-0 h-16 flex items-center px-4 z-[70]">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-[#112119] text-[#00E676] rounded-lg border border-[#00E676]/20 shadow-xl active:scale-95"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* --- SIDEBAR ASIDE --- */}
      <aside
        className={`
        fixed lg:static inset-y-0 left-0 z-[60]
        w-[280px] bg-[#0A1A12] border-r border-white/5
        transform ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 transition-all duration-300 ease-in-out
        flex flex-col shadow-2xl lg:shadow-none
      `}
      >
        <div className="p-8 mb-4">
          <Link
            to="/"
            className="flex items-center gap-2 md:gap-3 group cursor-pointer shrink-0"
          >
            <Logo className="h-10 mb-1 md:h-14 mb-1   w-auto" variant="white" />
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1.5  overflow-y-auto no-scrollbar">
          {menuItems.map((item) => {
            const isActive = item.active;
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={`
                  w-full flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all duration-300 group
                  ${
                    isActive
                      ? "bg-[#00E676]/10 text-[#00E676] border border-[#00E676]/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
                      : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                  }
                `}
              >
                <span
                  className={`transition-transform duration-300 group-hover:scale-110 ${isActive ? "text-[#00E676]" : "text-inherit"}`}
                >
                  {item.icon}
                </span>
                <span className="text-[14px] font-bold tracking-wide">
                  {item.name}
                </span>

                {/* Active Indicator Dot */}
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 bg-[#00E676] rounded-full shadow-[0_0_8px_#00E676]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* --- BOTTOM PROFILE SECTION --- */}
        <div className="p-6 mt-auto border-t border-white/5 bg-black/10">
          <div
            onClick={() => navigate("/personal-socument")}
            className="flex items-center justify-between group cursor-pointer p-2 rounded-2xl hover:bg-white/5 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-[#00E676]/20 overflow-hidden shrink-0">
                <div className="w-full h-full bg-gradient-to-tr from-slate-700 to-slate-600 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">CM</span>
                </div>
              </div>
              <div className="overflow-hidden">
                <p className="text-white text-[13px] font-black truncate">
                  Carlos M.
                </p>
                <p className="text-slate-500 text-[10px] font-bold truncate tracking-tight italic">
                  {t("active_chat.client_vip")}
                </p>
              </div>
            </div>
            <LogOut
              size={16}
              className="text-slate-600 group-hover:text-red-400 transition-colors"
            />
          </div>
        </div>
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-50 lg:hidden animate-in fade-in duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
