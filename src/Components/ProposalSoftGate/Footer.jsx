import React from "react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t, i18n } = useTranslation();
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: t('project_plan.terms'), href: "#" },
    { name: t('project_plan.privacy'), href: "#" },
    { name: t('project_plan.support'), href: "#" },
  ];

  return (
    <footer className="w-full mt-auto py-10 border-t border-gray-800/50 font-sans">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="text-gray-500 text-[13px] leading-relaxed">
            © {currentYear} WORKNEX Inc. <br className="md:hidden" />
            <span className="hidden md:inline"> {i18n.language === 'es' ? 'Todos los derechos reservados.' : 'All rights reserved.'}</span>
          </p>
        </div>

        <div className="flex items-center gap-6 md:gap-8">
          {footerLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-500 hover:text-white text-[13px] font-[500] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
