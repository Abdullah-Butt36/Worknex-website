import React, { useState } from "react";
import { Bell, Menu, X, Briefcase } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../../Logo";
const Navbar = () => {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: t("dashboard.sidebar_opportunities"), href: "/project-plan" },
    {
      name: t("dashboard.sidebar_proposals"),
      href: "/proposal-history",
      active: true,
    },
    { name: t("nav.messages"), href: "/message-center" },
    { name: t("common.services"), href: "/wizard-1" },
  ];

  return (
    <nav className="bg-[#1e293b] border-b border-gray-800 text-white sticky top-0 z-50 w-full">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-1 rounded-md text-gray-400 hover:text-white"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>

            <Link
              to="/"
              className="flex items-center gap-2 md:gap-3 group cursor-pointer shrink-0"
            >
              <Logo
                className="h-10 mb-1 md:h-12 mt-2.5 w-auto"
                variant="white"
              />
            </Link>
          </div>

          {/* RIGHT: Nav Links & Profile */}
          <div className="flex items-center gap-4 md:gap-8">
            {/* Desktop Links - Positioned next to profile as per design */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-[13px] font-medium transition-colors ${
                    link.active
                      ? "text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Profile Avatar */}
            <div className="flex items-center ml-2 border-l border-gray-700 pl-4 md:pl-6">
              <div
                onClick={() => navigate("/personal-socument")}
                className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#334155] border border-gray-600 overflow-hidden shrink-0 cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all"
              >
                <img
                  src="https://ui-avatars.com/api/?name=User&background=475569&color=fff"
                  alt="Profile"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#1e293b] border-t border-gray-800">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-3 text-base font-medium rounded-lg ${
                  link.active
                    ? "text-white bg-blue-600/10 border border-blue-500/20"
                    : "text-gray-400"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
