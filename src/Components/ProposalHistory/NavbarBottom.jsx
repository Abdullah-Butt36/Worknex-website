import React, { useState } from "react";
import { Search, Bell, ChevronDown, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../../Logo";
const NavbarBottom = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const navLinks = [
    { name: t("dashboard.sidebar_opportunities"), to: "/opportunity-form" },
    {
      name: t("dashboard.sidebar_proposals"),
      to: "/proposal-history",
      active: true,
    },
    { name: t("nav.messages"), to: "/message-center" },
    { name: t("common.services"), to: "/wizard-1" },
  ];

  return (
    <nav className="w-full h-[70px] md:h-[80px] bg-[#0B1221] border-t border-gray-800 flex items-center justify-between px-4 md:px-10 lg:px-16 font-sans relative">
      {/* 1. Logo Section */}
      <Link
        to="/"
        className={`flex items-center gap-2.5 ${isSearchOpen || isMenuOpen ? "hidden md:flex" : "flex"}`}
      >
        <Logo className="h-10 mb-1 md:h-12 mt-2.5 w-auto" variant="white" />
      </Link>

      {/* 2. Desktop Links */}
      <div className="hidden lg:flex items-center gap-10">
        {[
          { name: t("project_plan.breadcrumb_home"), to: "/client-dashboard" },
          { name: t("project_plan.nav_opp"), to: "/opportunities-feed" },
          { name: t("proposals.tabs_sent"), to: "/proposal-history" },
          {
            name: t("common.reports", { defaultValue: "Informes" }),
            to: "/dashboard-home",
          },
        ].map((link, idx) => (
          <Link
            key={idx}
            to={link.to}
            className={`text-[14px] font-[600] ${link.to === "/proposal-history" ? "text-[#1D61E7]" : "text-gray-400 hover:text-white transition-colors"}`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* 3. Icons & Search */}
      <div
        className={`flex items-center gap-2 md:gap-5 ${isSearchOpen ? "w-full" : ""}`}
      >
        <div
          className={`${isSearchOpen ? "flex w-full" : "hidden md:flex"} items-center bg-[#111827] border border-gray-800 rounded-full px-4 py-1.5 md:w-[240px]`}
        >
          <Search size={16} className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder={t("project_plan.search_placeholder")}
            className="bg-transparent text-[13px] text-white outline-none w-full"
          />
          {isSearchOpen && (
            <X
              size={16}
              className="text-gray-400 md:hidden"
              onClick={() => setIsSearchOpen(false)}
            />
          )}
        </div>

        {!isSearchOpen && (
          <div className="flex items-center gap-1 md:gap-4">
            <button
              className="md:hidden text-gray-400 p-2"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search size={20} />
            </button>
            <button
              onClick={() => navigate("/message-center")}
              className="relative text-gray-400 p-2 hover:text-white transition-colors"
            >
              <Bell size={20} />
            </button>
            <Link className="hidden md:block ml-1 w-9 h-9 bg-slate-700 rounded-full border-2 border-slate-800 overflow-hidden shrink-0">
              <img
                src="https://ui-avatars.com/api/?name=User&background=cbd5e1&color=fff"
                alt="User"
              />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden text-gray-400 p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        )}
      </div>

      {/* 4. ALIGNED MOBILE MENU */}
      {isMenuOpen && (
        <div className="absolute bottom-[70px] md:bottom-[80px] left-0 w-full bg-[#0B1221] border-t border-gray-800 flex flex-col lg:hidden animate-in slide-in-from-bottom duration-200 z-[100] shadow-[0_-20px_40px_rgba(0,0,0,0.4)]">
          {[
            { name: t("project_plan.breadcrumb_home"), to: "/dashboard-home" },
            { name: t("project_plan.nav_opp"), to: "/opportunities-feed" },
            { name: t("proposals.tabs_sent"), to: "/proposal-history" },
            {
              name: t("common.reports", { defaultValue: "Informes" }),
              to: "/dashboard-home",
            },
          ].map((link) => (
            <Link
              key={link.name}
              to={link.to}
              onClick={() => setIsMenuOpen(false)}
              className={`text-[15px] font-[600] px-6 py-5 border-b border-gray-800/50 transition-colors active:bg-white/5 ${
                link.to === "/proposal-history"
                  ? "text-[#1D61E7] bg-blue-500/5"
                  : "text-gray-300"
              }`}
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/personal-socument"
            onClick={() => setIsMenuOpen(false)}
            className="px-6 py-5 flex items-center gap-4 active:bg-white/5 transition-colors group"
          >
            <div className="w-9 h-9 bg-gray-600 rounded-full overflow-hidden group-hover:ring-2 ring-gray-400">
              <img
                src="https://ui-avatars.com/api/?name=User&background=cbd5e1&color=fff"
                alt="User"
              />
            </div>
            <span className="text-gray-300 font-[600] group-hover:text-white">
              {t("common.my_profile", { defaultValue: "Mi Perfil" })}
            </span>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default NavbarBottom;
