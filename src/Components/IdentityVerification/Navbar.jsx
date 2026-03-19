import React, { useState } from "react";
import {
  Search,
  Bell,
  MessageSquare,
  Menu,
  X,
  LayoutGrid,
  Briefcase,
  ShieldCheck,
  Settings,
  Headset,
  ArrowLeft,
} from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../../Logo";

const Navbar = () => {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const navigate = useNavigate();

  const sidebarItems = [
    {
      icon: <LayoutGrid size={20} />,
      label: t("identity_sidebar.dashboard"),
      to: "/dashboard-home",
    },
    {
      icon: <Briefcase size={20} />,
      label: t("identity_sidebar.projects"),
      to: "/project-summary",
    },
    {
      icon: <ShieldCheck size={20} />,
      label: t("identity_sidebar.identity_security"),
      to: "/identity-verification",
      active: true,
    },
    {
      icon: <Settings size={20} />,
      label: t("identity_sidebar.settings"),
      to: "/profile-settings",
    },
  ];

  const navLinks = [
    { name: t("identity_nav.opps"), to: "/opportunities-feed" },
    { name: t("identity_nav.providers"), to: "/opportunities-feed" },
    { name: t("identity_nav.services"), to: "/wizard-1" },
    { name: t("identity_nav.community"), to: "/dashboard-home" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[120] w-full border-b border-slate-800/50 bg-[#0F172A] font-inter">
      <nav className="h-[72px] w-full flex items-center justify-between px-4 md:px-10 relative">
        {/* --- MOBILE SEARCH OVERLAY --- */}
        <div
          className={`absolute inset-0 bg-[#0F172A] z-50 flex items-center px-4 md:hidden transition-all duration-300 ${isMobileSearchOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        >
          <button
            onClick={() => setIsMobileSearchOpen(false)}
            className="p-2 text-slate-400 mr-2"
          >
            <ArrowLeft size={22} />
          </button>
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              size={18}
            />
            <input
              autoFocus={isMobileSearchOpen}
              type="text"
              placeholder={t("identity_nav.search")}
              className="w-full bg-[#020617] border border-slate-700/50 rounded-xl py-2.5 pl-11 pr-4 text-[15px] text-white outline-none"
            />
          </div>
        </div>

        {/* --- LEFT SIDE: Logo & Desktop Search --- */}
        <div className="flex items-center gap-4">
          <button
            className="text-slate-400 md:hidden p-1"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link
            to="/"
            className="flex items-center gap-2 md:gap-3 group cursor-pointer shrink-0"
          >
            <Logo className="h-10 mb-1 md:h-13 mt-2.5 w-auto" variant="white" />
          </Link>

          {/* DESKTOP SEARCH (md+) */}
          <div className="relative w-[240px] lg:w-[320px] hidden md:block ml-4">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
              <Search size={18} strokeWidth={2.5} />
            </div>
            <input
              type="text"
              placeholder={t("identity_nav.search")}
              className="w-full bg-[#020617] border border-slate-700/50 rounded-xl py-2 pl-11 pr-4 text-[14px] text-slate-200 outline-none focus:border-blue-500/50"
            />
          </div>
        </div>

        {/* --- RIGHT SIDE: Desktop Nav & Mobile Search Toggle --- */}
        <div className="flex items-center gap-1 md:gap-8">
          <div className="hidden xl:flex items-center gap-7 text-white text-[14px] font-semibold">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                className="hover:text-slate-400 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1 md:gap-4 md:border-l border-slate-800/80 md:pl-8">
            {/* SEARCH ICON (Mobile Only - Profile ki jagah) */}
            <button
              onClick={() => setIsMobileSearchOpen(true)}
              className="p-2 text-slate-400 md:hidden hover:bg-slate-800/40 rounded-full transition-all"
            >
              <Search size={22} />
            </button>

            <Link to="/message-center" className="p-2 text-slate-400 relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#0F172A]"></span>
            </Link>

            <Link to="/active-chat" className="p-2 text-slate-400">
              <MessageSquare size={20} />
            </Link>

            {/* PROFILE ICON (Desktop Only) */}
            <Link
              to="/personal-socument"
              className="hidden md:block ml-1 w-9 h-9 bg-slate-700 rounded-full border-2 border-slate-800 overflow-hidden shrink-0"
            >
              <img
                src="https://ui-avatars.com/api/?name=Alex+Morgan&background=475569&color=fff"
                alt="User"
              />
            </Link>
          </div>
        </div>
      </nav>

      {/* --- MOBILE DROPDOWN --- */}
      <div
        className={`absolute top-[72px] left-0 w-full bg-[#0F172A] border-b border-slate-800 shadow-2xl md:hidden transition-all duration-300 z-[100] overflow-y-auto ${
          isMenuOpen
            ? "max-h-[85vh] opacity-100 py-6"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-6 space-y-8">
          {/* 1. Profile Section (Wapas Dropdown mein set kar diya) */}
          <div className="flex items-center gap-4 p-4 bg-slate-900/40 rounded-2xl border border-slate-800/50 mb-2">
            <div className="w-12 h-12 bg-slate-600 rounded-full border border-slate-700 overflow-hidden shrink-0">
              <img
                src="https://ui-avatars.com/api/?name=Alex+Morgan&background=475569&color=fff"
                alt="profile"
              />
            </div>
            <div>
              <h4 className="text-white font-bold text-base">Alex Morgan</h4>
              <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
                Freelancer Pro
              </p>
            </div>
          </div>

          {/* 2. Main Links */}
          <nav className="flex flex-col gap-1">
            <p className="text-slate-500 text-[11px] font-bold uppercase tracking-widest mb-2 px-2">
              Explore
            </p>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                className="text-white text-[16px] font-semibold py-3 border-b border-slate-800/30 px-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* 3. Account & Tools (Sidebar items) */}
          <div>
            <p className="text-slate-500 text-[11px] font-bold uppercase tracking-widest mb-4 px-2">
              Account & Tools
            </p>
            <div className="space-y-1">
              {sidebarItems.map((item, i) => (
                <button
                  key={i}
                  onClick={() => {
                    navigate(item.to);
                    setIsMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-[14px] ${
                    item.active
                      ? "bg-blue-600/10 text-blue-500 border border-blue-500/20"
                      : "text-slate-300"
                  }`}
                >
                  <span
                    className={item.active ? "text-blue-500" : "text-slate-500"}
                  >
                    {item.icon}
                  </span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Support */}
          <div className="bg-slate-900/60 rounded-2xl p-4 border border-slate-800/50">
            <button className="text-slate-400 text-[13px] font-bold flex items-center gap-2">
              <Headset size={16} className="text-blue-500" />
              {t("identity_sidebar.contact_support")}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
