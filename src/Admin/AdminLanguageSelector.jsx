import React, { useState, useEffect } from "react";
import { useAdminLanguage } from "./context/AdminLanguageContext";
import { Globe, ChevronDown, Check } from "lucide-react";

const AdminLanguageSelector = () => {
  const { i18n, t, changeLanguage } = useAdminLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: "en", name: t("common.english") || "English", flag: "🇺🇸" },
    { code: "es", name: t("common.spanish") || "Español", flag: "🇪🇸" },
  ];

  const currentLanguage =
    languages.find((lang) => lang.code === i18n.language?.split("-")[0]) ||
    languages.find((lang) => lang.code === "es");

  const handleChangeLanguage = (lng) => {
    changeLanguage(lng);
    setIsOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setIsOpen(false);
    if (isOpen) {
      window.addEventListener("click", handleClickOutside);
    }
    return () => window.removeEventListener("click", handleClickOutside);
  }, [isOpen]);

  return (
    <div
      className="relative inline-block text-left"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 text-sm font-medium text-slate-400 bg-transparent rounded-full hover:bg-slate-800/60 hover:text-slate-100 transition-colors duration-150 group"
      >
        <Globe
          size={18}
          className="text-slate-400 group-hover:text-white transition-colors"
        />
        <span className="hidden sm:inline-block text-[13px] font-semibold tracking-tight">
          {currentLanguage.code.toUpperCase()}
        </span>
        <ChevronDown
          size={14}
          className={`text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          className="absolute right-0 top-full mt-2 w-36 origin-top-right rounded-2xl bg-[#0b111e] border border-slate-700 shadow-2xl overflow-hidden z-[9999]"
        >
          <div className="py-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleChangeLanguage(lang.code)}
                className={`flex items-center justify-between w-full px-4 py-2.5 text-[14px] transition-colors hover:bg-white/5 ${
                  i18n.language.startsWith(lang.code)
                    ? "text-[#3b82f6] font-semibold"
                    : "text-slate-400"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-base">{lang.flag}</span>
                  <span>{lang.name}</span>
                </div>
                {i18n.language.startsWith(lang.code) && <Check size={16} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLanguageSelector;
