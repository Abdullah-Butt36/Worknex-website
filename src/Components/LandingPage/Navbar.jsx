import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSelector from "../Common/LanguageSelector";
import Logo from "../../Logo"; // <--- Naya Logo Component import kiya

const Navbar = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleNav = (path) => {
    setIsOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-50">
      <div className="max-w-[1440px] mx-auto px-4 md:px-10 h-[70px] md:h-[80px] flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 cursor-pointer shrink-0"
        >
          <Logo className="h-10 mb-3 md:h-13 mt-8 w-auto" />
        </Link>
        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center space-x-8">
          {["services", "insurance", "finance", "company"].map((key) => (
            <Link
              key={key}
              to={`/${key}`}
              className="text-[14px] font-[600] text-[#111827] hover:text-blue-600 transition-all"
            >
              {t(`nav.${key}`)}
            </Link>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => navigate("/login-step-1")}
              className="px-5 py-2.5 text-[15px] font-[600] text-[#374151] bg-[#F3F4F6] rounded-full hover:bg-gray-200 transition-colors"
            >
              {t("nav.login")}
            </button>
            <button
              onClick={() => navigate("/role-selection")}
              className="px-7 py-2.5 text-[15px] font-[600] text-white bg-[#1D61E7] rounded-full shadow-sm hover:bg-blue-700 transition-all"
            >
              {t("nav.register")}
            </button>
          </div>

          <LanguageSelector />

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-black"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* --- MOBILE DROPDOWN MENU --- */}
      <div
        className={`
        lg:hidden absolute top-[70px] left-0 w-full bg-white border-b border-gray-100 shadow-2xl transition-all duration-300 ease-in-out
        ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5 pointer-events-none"}
      `}
      >
        <div className="px-6 py-8 flex flex-col gap-6">
          <div className="flex flex-col gap-5">
            {["services", "insurance", "finance", "company"].map((key) => (
              <Link
                key={key}
                to={`/${key}`}
                onClick={() => setIsOpen(false)}
                className="text-[18px] font-[700] text-[#111827] border-b border-gray-50 pb-2"
              >
                {t(`nav.${key}`)}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <button
              onClick={() => handleNav("/login-step-1")}
              className="w-full py-4 text-[16px] font-[700] text-[#374151] bg-[#F3F4F6] rounded-xl"
            >
              {t("nav.login")}
            </button>
            <button
              onClick={() => handleNav("/role-selection")}
              className="w-full py-4 text-[16px] font-[700] text-white bg-[#1D61E7] rounded-xl shadow-md"
            >
              {t("nav.register")}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
