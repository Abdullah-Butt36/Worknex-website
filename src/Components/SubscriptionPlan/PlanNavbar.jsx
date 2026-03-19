import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../../Logo";

const PlanNavbar = () => {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: t("subscription.nav_home"), to: "/" },
    { name: t("subscription.nav_explore"), to: "/opportunities-feed" },
    { name: t("subscription.nav_enterprise"), to: "/wizard-1" },
  ];

  return (
    <nav className="w-full py-4 md:py-5 px-4 md:px-12 border-b border-slate-800/50 bg-[#0F172A] sticky top-0 z-50">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* --- LOGO SECTION --- */}
        <Link
          to="/"
          className="flex items-center gap-2 md:gap-3 group cursor-pointer shrink-0"
        >
          <Logo className="h-8 md:h-14 mt-2 w-auto" variant="white" />
        </Link>

        {/* --- DESKTOP LINKS --- */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              className="text-slate-400 font-semibold hover:text-white text-[17px] transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* --- RIGHT ACTIONS --- */}
        <div className="flex items-center gap-3 md:gap-6">
          <button
            onClick={() => navigate("/login-step-1")}
            className="text-slate-400 text-[13px] md:text-[14px] font-semibold hover:text-white transition-colors tracking-wider"
          >
            {t("subscription.log_in")}
          </button>
          <button
            onClick={() => navigate("/role-selection")}
            className="bg-blue-600 hover:bg-blue-500 font-semibold text-white px-4 py-2 md:px-7 md:py-2.5 rounded-full text-[13px] font-black transition-all shadow-[0_0_20px_rgba(37,99,235,0.2)] active:scale-95"
          >
            {t("subscription.sign_up")}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-slate-400 hover:text-white transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* --- MOBILE LINKS DROPDOWN --- */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#111827] border-b border-slate-800 py-6 px-6 space-y-4 shadow-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              className="block text-slate-300 hover:text-blue-500 text-sm font-semibold transition-colors border-b border-slate-800/50 pb-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default PlanNavbar;
