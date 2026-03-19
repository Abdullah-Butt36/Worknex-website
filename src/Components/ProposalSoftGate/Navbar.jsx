import React, { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../../Logo";
const Navbar = () => {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: t("dashboard.sidebar_opportunities"), route: "/opportunity-form" },
    { name: t("dashboard.sidebar_proposals"), route: "/proposal-history" },
    { name: t("nav.messages"), route: "/message-center" },
    { name: t("common.services"), route: "/wizard-1" },
  ];

  return (
    <nav className="w-full h-[72px] bg-[#0B1221] border-b border-gray-800 flex items-center justify-between px-4 md:px-10 lg:px-16 sticky top-0 z-[1000] font-sans transition-all">
      <div
        className={`flex items-center gap-2.5 md:gap-8 ${isSearchOpen ? "hidden" : "flex"}`}
      >
        <div className="flex items-center gap-2 md:gap-2.5 cursor-pointer">
          <Link
            to="/"
            className="flex items-center gap-2 md:gap-3 group cursor-pointer shrink-0"
          >
            <Logo className="h-10 mb-1 md:h-12 mt-2.5 w-auto" variant="white" />
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link, idx) => (
            <button
              key={idx}
              onClick={() => navigate(link.route)}
              className={`text-[13px] font-[500] ${link.active ? "text-white" : "text-gray-400 hover:text-white"} transition-colors`}
            >
              {link.name}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`flex items-center gap-2 md:gap-6 ${isSearchOpen ? "w-full" : ""}`}
      >
        {/* Search Logic */}
        <div
          className={`${isSearchOpen ? "flex w-full" : "hidden md:flex"} items-center bg-[#1F2937]/40 border border-gray-700 rounded-full px-4 py-1.5 lg:w-[240px]`}
        >
          <Search size={15} className="text-gray-500 mr-2 shrink-0" />
          <input
            type="text"
            placeholder={t("common.search")}
            className="bg-transparent text-[13px] text-white outline-none w-full placeholder:text-gray-600"
            autoFocus={isSearchOpen}
          />
          {isSearchOpen && (
            <X
              size={16}
              className="text-gray-400 ml-2 cursor-pointer md:hidden"
              onClick={() => setIsSearchOpen(false)}
            />
          )}
        </div>

        {!isSearchOpen && (
          <div className="flex items-center gap-2 md:gap-5">
            <button
              className="md:hidden text-gray-400 p-1.5"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search size={19} />
            </button>

            <button
              onClick={() => navigate("/wizard-1")}
              className="bg-[#1D61E7] text-white px-3 md:px-5 py-2 rounded-full text-[11px] md:text-[13px] font-[700] hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 whitespace-nowrap"
            >
              {t("dashboard.new_service_btn")}
            </button>

            <div
              onClick={() => navigate("/personal-socument")}
              className="relative shrink-0 flex items-center cursor-pointer"
            >
              <div className="w-8 h-8 md:w-9 md:h-9 bg-gray-600 rounded-full border border-gray-700 overflow-hidden ring-1 ring-white/5 hover:ring-blue-500 transition-all"></div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#22C55E] border-2 border-[#0B1221] rounded-full"></span>
            </div>

            <button
              className="lg:hidden text-gray-400 p-1"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        )}
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="absolute top-[72px] left-0 w-full bg-[#0B1221] border-b border-gray-800 flex flex-col p-6 gap-4 lg:hidden z-50">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => {
                navigate(link.route);
                setIsMenuOpen(false);
              }}
              className="text-gray-300 text-[15px] py-2 border-b border-gray-800/50 text-left"
            >
              {link.name}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
