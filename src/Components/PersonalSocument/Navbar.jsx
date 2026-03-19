import React, { useState } from "react";
import { Search, Bell, Menu, X, ArrowLeft } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../../Logo";
const Navbar = () => {
  const { t } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navLinks = [
    { name: t("personal_doc.nav_home"), to: "/dashboard-home" },
    { name: t("personal_doc.nav_requests"), to: "/opportunity-form" },
    { name: t("personal_doc.nav_documents"), to: "/personal-socument" },
    { name: t("personal_doc.nav_tools"), to: "/identity-verification" },
  ];

  const activeClass =
    "text-white font-semibold after:content-[''] after:block after:w-full after:h-0.5 after:bg-blue-500 after:mt-1";
  const inactiveClass =
    "text-slate-400 hover:text-white transition-colors pb-1";

  return (
    <nav className="bg-[#0f172a] text-white border-b border-slate-800 sticky top-0 z-50 w-full px-2 sm:px-4">
      <div className="max-w-full mx-auto flex items-center justify-between h-16 md:h-20 px-2">
        {/* LEFT: Logo & Desktop Search */}
        <div className="flex items-center gap-4 flex-1">
          <Link
            to="/"
            className="flex items-center gap-2 md:gap-3 group cursor-pointer shrink-0"
          >
            <Logo className="h-10 mb-1 md:h-13 mt-2.5 w-auto" variant="white" />
          </Link>
          {/* Desktop Search */}
          <div className="hidden lg:block relative max-w-xs w-full ml-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              className="w-full pl-10 pr-4 py-2 bg-slate-900/50 border border-slate-700 rounded-full text-sm text-slate-200 outline-none focus:border-blue-500 transition-all placeholder:text-slate-500"
              placeholder={t("personal_doc.search_placeholder")}
              type="text"
            />
          </div>
        </div>

        {/* RIGHT: Nav Links & Icons */}
        <div className="flex items-center gap-2 md:gap-6">
          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                className={({ isActive }) =>
                  isActive ? activeClass : inactiveClass
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-1 sm:gap-4 md:border-l md:border-slate-700 md:pl-6">
            {/* MOBILE SEARCH ICON (Visible only on mobile/tablet) */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="lg:hidden p-2 text-slate-400 hover:text-white"
            >
              <Search className="h-5 w-5" />
            </button>

            <Link
              to="/message-center"
              className="relative p-2 text-slate-400 hover:text-white"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#0f172a]"></span>
            </Link>

            <Link to="/personal-socument" className="ml-1">
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-slate-700 border border-slate-600 overflow-hidden ring-offset-2 ring-offset-[#0f172a] hover:ring-2 hover:ring-blue-500/50 transition-all">
                <img
                  src="https://ui-avatars.com/api/?name=User&background=1e293b&color=fff"
                  alt="Profile"
                />
              </div>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-400"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE SEARCH OVERLAY (Visible only when clicked) --- */}
      {isSearchOpen && (
        <div className="absolute inset-0 bg-[#0f172a] z-[60] flex items-center px-4 animate-in slide-in-from-top duration-200">
          <button
            onClick={() => setIsSearchOpen(false)}
            className="mr-3 p-1 text-slate-400"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              autoFocus
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-200 outline-none focus:border-blue-500"
              placeholder={t("personal_doc.search_placeholder")}
              type="text"
            />
          </div>
          <button
            onClick={() => setIsSearchOpen(false)}
            className="ml-3 text-sm text-slate-400 font-medium"
          >
            Cancel
          </button>
        </div>
      )}

      {/* --- MOBILE MENU (Nav Links Only) --- */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-[#0f172a] border-b border-slate-800 p-4 shadow-2xl animate-in fade-in duration-200">
          <div className="flex flex-col gap-1 text-sm font-medium">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `py-4 px-4 rounded-xl text-left transition-all ${
                    isActive
                      ? "text-white bg-blue-500/10 border-l-2 border-blue-500"
                      : "text-slate-400 hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
