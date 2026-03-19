import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../../Logo";
const ProjectNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const navLinks = [
    { name: t("publication.nav_home"), path: "/" },
    { name: t("publication.nav_providers"), path: "#" },
    { name: t("publication.nav_requests"), path: "/opportunities-feed" },
    { name: t("publication.nav_messages"), path: "/message-center" },
  ];

  return (
    <nav className="w-full h-[80px] bg-white border-b border-[#F3F4F6] flex items-center justify-between px-6 md:px-12 lg:px-20 sticky top-0 z-[1000] font-sans antialiased">
      <div
        onClick={() => navigate("/")}
        className="flex items-center gap-2 shrink-0 cursor-pointer"
      >
        <Link
          to="/"
          className="flex items-center mt-3 gap-2 md:gap-3 group cursor-pointer shrink-0"
        >
          <Logo className="h-11 mt-1  md:h-13 w-auto " />
        </Link>
      </div>

      {/* --- NAV LINKS: Exact match with image links --- */}
      <div className="hidden lg:flex items-center gap-10">
        {navLinks.map((link) => (
          <a
            key={link.name}
            onClick={() => navigate(link.path)}
            className="text-[16px] font-[600] text-[#111827] hover:text-blue-600 transition-colors cursor-pointer"
          >
            {link.name}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="w-11 h-11 bg-[#D1D5DB] rounded-full border border-gray-100 cursor-pointer hover:opacity-80 transition-opacity"></div>

        <button
          className="lg:hidden p-1 text-black"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-white border-b border-gray-100 p-6 flex flex-col gap-6 lg:hidden shadow-xl z-[999]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              onClick={() => {
                setIsOpen(false);
                navigate(link.path);
              }}
              className="text-[16px] font-[600] text-[#111827] cursor-pointer"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default ProjectNav;
