import React, { useState } from "react";
import { Bell, Briefcase, Menu, X } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../../Logo";
const Navbar2 = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const navLinks = [
    { name: t("wizard.dashboard"), path: "/dashboard-home" },
    { name: t("wizard.projects"), path: "/opportunities-feed" },
    { name: t("wizard.providers"), path: "#" },
    { name: t("wizard.messages"), path: "/message-center" },
  ];

  return (
    <nav className="w-full h-[72px] bg-white border-b border-[#F3F4F6] flex items-center justify-between px-6 md:px-12 lg:px-20 sticky top-0 z-[1000] font-sans antialiased">
      <div
        onClick={() => navigate("/")}
        className="flex items-center gap-2 cursor-pointer"
      >
        <Link
          to="/"
          className="flex items-center gap-2 md:gap-3 group cursor-pointer shrink-0"
        >
          <Logo className="h-10  md:h-14 mt-4 w-auto " />
        </Link>
      </div>

      <div className="hidden lg:flex items-center gap-10">
        {navLinks.map((link) => (
          <a
            key={link.name}
            onClick={() => navigate(link.path)}
            className="text-[16px] font-[700] text-[#4B5563] hover:text-black transition-colors cursor-pointer"
          >
            {link.name}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <button
          onClick={() => navigate("/project-publication")}
          className="hidden sm:block bg-[#1D61E7] text-white px-7 py-2.5 rounded-full font-[700] text-[14px] hover:bg-blue-700 transition-all shadow-md"
        >
          {t("wizard.publish_project")}
        </button>

        <div className="w-10 h-10 bg-[#E5E7EB] rounded-full border border-gray-100 flex items-center justify-center overflow-hidden cursor-pointer shrink-0">
          <div className="w-full h-full bg-[#D1D5DB]"></div>
        </div>

        <button
          className="lg:hidden p-1 text-black"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-[72px] left-0 w-full bg-white border-b border-gray-100 p-6 flex flex-col gap-5 lg:hidden shadow-lg animate-in fade-in slide-in-from-top-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              onClick={() => {
                setIsOpen(false);
                navigate(link.path);
              }}
              className="text-[16px] font-[700] text-[#111827] cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => {
              setIsOpen(false);
              navigate("/project-publication");
            }}
            className="w-full bg-[#1D61E7] text-white py-3.5 rounded-full font-[800]"
          >
            {t("wizard.publish_project")}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar2;
