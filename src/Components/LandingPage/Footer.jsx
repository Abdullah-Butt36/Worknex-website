import React from "react";
import { Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="w-full bg-white pt-12 md:pt-20 pb-10 border-t border-gray-100 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-8 pb-12 md:pb-16">
          <div className="md:col-span-4 lg:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-6">
              {/* Original Logo Box Design */}
              <div className="w-7 h-7 flex flex-wrap shrink-0">
                <div className="w-3.5 h-3.5 bg-white border-[0.1px] border-gray-100"></div>
                <div className="w-3.5 h-3.5 bg-black"></div>
                <div className="w-3.5 h-3.5 bg-black"></div>
                <div className="w-3.5 h-3.5 bg-white border-[0.1px] border-gray-100"></div>
              </div>
              <span className="font-[700] text-[22px] tracking-tight text-black uppercase">
                WORKNEX
              </span>
            </div>
            <p className="text-gray-500 text-[14px] leading-relaxed max-w-[300px]">
              {t("landing.footer_desc")}
            </p>
          </div>

          <div className="md:col-span-8 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Plataforma */}
            <div>
              <h4 className="font-bold text-gray-900 mb-5 text-[15px]">
                {t("landing.footer_col_platform")}
              </h4>
              <ul className="space-y-3">
                <li className="text-gray-500 text-[14px]">
                  {t("landing.footer_solutions")}
                </li>
                <li className="text-gray-500 text-[14px]">
                  {t("landing.footer_insurance")}
                </li>
                <li className="text-gray-500 text-[14px]">
                  {t("landing.footer_finance")}
                </li>
                <li className="text-gray-500 text-[14px]">
                  {t("landing.footer_company")}
                </li>
              </ul>
            </div>

            {/* Recursos */}
            <div>
              <h4 className="font-bold text-gray-900 mb-5 text-[15px]">
                {t("landing.footer_col_resources")}
              </h4>
              <ul className="space-y-3">
                <li className="text-gray-500 text-[14px]">
                  {t("landing.footer_blog")}
                </li>
                <li className="text-gray-500 text-[14px]">
                  {t("landing.footer_guides")}
                </li>
                <li className="text-gray-500 text-[14px]">
                  {t("landing.footer_help")}
                </li>
                <li className="text-gray-500 text-[14px]">
                  {t("landing.footer_partners")}
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-bold text-gray-900 mb-5 text-[15px]">
                {t("landing.footer_col_legal")}
              </h4>
              <ul className="space-y-3">
                <li className="text-gray-500 text-[14px]">
                  {t("landing.footer_privacy")}
                </li>
                <li>
                  <Link
                    to="/termsandconditions"
                    className="text-gray-500 text-[14px] hover:text-[#1D61E7] transition-colors"
                  >
                    {t("landing.footer_terms")}
                  </Link>
                </li>
                <li className="text-gray-500 text-[14px]">
                  {t("landing.footer_cookies")}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-[13px]">
            {t("landing.footer_rights")}
          </p>

          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-black hover:text-[#1D61E7] transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#"
              className="text-black hover:text-[#1D61E7] transition-colors"
            >
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
