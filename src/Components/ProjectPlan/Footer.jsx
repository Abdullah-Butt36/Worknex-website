import React from 'react';
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-gray-800 bg-[#0b111e] py-10 mt-auto">
      {/* Container aligned with MainLayout and Navbar */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
        <p>{t('publication.rights_reserved')}</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">{t('project_plan.privacy')}</a>
          <a href="#" className="hover:text-white transition-colors">{t('project_plan.terms')}</a>
          <a href="#" className="hover:text-white transition-colors">{t('project_plan.support')}</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;