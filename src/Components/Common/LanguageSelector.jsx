import React, { useState, useEffect } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { Globe, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const LanguageSelector = () => {
  const { i18n, t, changeLanguage: contextChangeLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: "en", name: t("common.english") || "English", flag: "🇺🇸" },
    { code: "es", name: t("common.spanish") || "Español", flag: "🇪🇸" },
  ];

  const currentLanguage =
    languages.find((lang) => lang.code === i18n.language?.split("-")[0]) ||
    languages.find((lang) => lang.code === "es");

  const changeLanguage = (lng) => {
    contextChangeLanguage(lng);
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
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-[#0D0D0D] border border-white/10 rounded-xl hover:bg-[#1A1A1A] hover:border-purple-500/30 transition-all duration-300 group"
      >
        <Globe
          size={16}
          className="text-purple-400 group-hover:rotate-12 transition-transform"
        />
        <span className="hidden sm:inline-block">{currentLanguage.name}</span>
        <span className="sm:hidden">{currentLanguage.code.toUpperCase()}</span>
        <ChevronDown
          size={14}
          className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-40 origin-top-right rounded-2xl bg-[#141414] border border-white/10 shadow-2xl overflow-hidden z-[9999]"
          >
            <div className="py-1">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`flex items-center justify-between w-full px-4 py-3 text-sm transition-colors hover:bg-purple-500/5 ${
                    i18n.language.startsWith(lang.code)
                      ? "text-purple-400"
                      : "text-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-base">{lang.flag}</span>
                    <span>{lang.name}</span>
                  </div>
                  {i18n.language.startsWith(lang.code) && <Check size={14} />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSelector;
