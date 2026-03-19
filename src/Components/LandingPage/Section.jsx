import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Search,
  Briefcase,
  ShieldCheck,
  Landmark,
  ArrowRight,
} from "lucide-react";

const Section = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  // Padding ko responsive kiya taaki choti screen par overflow na ho
  const containerStyle = "max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 w-full";

  return (
    <main className="w-full bg-white font-sans">
      {/* 1. HERO SECTION */}
      <section className={`${containerStyle} pt-10 md:pt-20 pb-16 md:pb-24 overflow-hidden`}>
        <span className="text-[#1D61E7] font-bold text-[13px] md:text-[14px] mb-4 block">
          {t("landing.platform_badge")}
        </span>

        {/* Heading size adjusted for mobile to prevent push */}
        <h1 className="text-[32px] sm:text-4xl md:text-[60px] font-[700] leading-[1.2] md:leading-[1.1] text-black tracking-tighter mb-6 max-w-full">
          {t("landing.hero_title").includes("WORKNEX") ? (
            <>
              {t("landing.hero_title").split("WORKNEX")[0]}
              <br className="hidden md:block" /> WORKNEX
            </>
          ) : (
            t("landing.hero_title")
          )}
        </h1>

        <p className="text-[#4B5563] text-[15px] md:text-[18px] leading-relaxed max-w-[480px] mb-10">
          {t("landing.hero_subtitle")}
        </p>

        {/* Search Bar - Width fixed to 100% on mobile */}
        <div className="relative w-full max-w-[420px] flex items-center mb-16">
          <div className="absolute left-4 text-gray-400">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder={t("landing.search_placeholder")}
            className="w-full py-4 pl-11 pr-24 md:pr-32 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm text-sm md:text-base"
          />
          <button className="absolute right-2 bg-[#1D61E7] text-white px-3 md:px-6 py-2 md:py-2.5 rounded-xl font-semibold text-[12px] md:text-[15px] hover:bg-blue-700 transition-all">
            {t("landing.next_btn")}
          </button>
        </div>

        {/* Trust Logos - Using flex-wrap properly to avoid sideways scroll */}
        <div className="mt-12 md:mt-16 w-full">
          <p className="text-[12px] font-medium text-gray-500 mb-6 uppercase tracking-wider">
            {t("landing.trust_text")}
          </p>
          <div className="flex flex-wrap items-center gap-6 md:gap-12 opacity-60">
            <span className="text-lg md:text-[22px] font-bold text-gray-500 ">ACME</span>
            <div className="text-lg md:text-[22px] font-bold">
              <span className="text-gray-500">Global</span>
              <span className="text-gray-400 font-light">Bank</span>
            </div>
            <div className="text-lg md:text-[22px]">
              <span className="font-bold text-gray-500">Insur</span>
              <span className="font-medium text-[#769ce9]">Tech</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-lg md:text-[20px] font-bold text-gray-500">Nexus</span>
              <span className=" text-lg md:text-[22px] text-gray-600">Grp</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section className={`${containerStyle} py-12 md:py-20`}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10 md:mb-12">
          <div className="w-full">
            <h2 className="text-2xl md:text-[32px] font-[700] text-black mb-3 tracking-tight">
              {t("landing.services_title")}
            </h2>
            <p className="text-gray-500 text-sm md:text-base max-w-full md:max-w-[400px]">
              {t("landing.services_subtitle")}
            </p>
          </div>
          <a
            href="#"
            className="flex items-center gap-2 text-blue-600 font-bold text-[14px] hover:underline whitespace-nowrap"
          >
            {t("landing.view_ecosystem")} <ArrowRight size={16} />
          </a>
        </div>

        {/* Grid adjusted for perfect fit */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full">
          <ServiceCard
            icon={<Briefcase size={20} />}
            title={t("landing.service_prof_title")}
            desc={t("landing.service_prof_desc")}
            exploreText={t("landing.explore_solutions")}
          />
          <ServiceCard
            icon={<ShieldCheck size={20} />}
            title={t("landing.service_insurance_title")}
            desc={t("landing.service_insurance_desc")}
            exploreText={t("landing.explore_solutions")}
          />
          <ServiceCard
            icon={<Landmark size={20} />}
            title={t("landing.service_finance_title")}
            desc={t("landing.service_finance_desc")}
            exploreText={t("landing.explore_solutions")}
          />
        </div>
      </section>

      {/* 3. CTA BLUE CARD */}
      <section className={`${containerStyle} py-12 md:py-24`}>
        <div className="bg-[#1D61E7] rounded-[24px] md:rounded-[48px] px-6 py-12 md:p-20 text-center text-white relative overflow-hidden w-full">
          <h2 className="text-2xl md:text-[42px] font-[700] leading-tight mb-5 tracking-tight">
            {t("landing.cta_title")}
          </h2>
          <p className="text-blue-100 text-[14px] md:text-[17px] mb-8 max-w-full md:max-w-[550px] mx-auto opacity-90">
            {t("landing.cta_subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => navigate("/role-selection")}
              className="w-full sm:w-auto bg-white text-[#1D61E7] px-8 py-3.5 md:py-4 rounded-full font-bold hover:scale-105 transition-all shadow-lg active:scale-95"
            >
              {t("landing.cta_free_btn")}
            </button>
            <button className="w-full sm:w-auto bg-transparent border border-white/40 text-white px-8 py-3.5 md:py-4 rounded-full font-bold hover:bg-white/10 transition-all active:scale-95">
              {t("landing.cta_sales_btn")}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

// Card padding fixed to stay inside
const ServiceCard = ({ icon, title, desc, exploreText }) => (
  <div className="p-6 md:p-10 bg-[#F9FAFB] rounded-[24px] md:rounded-[32px] hover:shadow-xl transition-all border border-transparent hover:border-gray-200 group w-full">
    <div className="w-11 h-11 bg-white text-blue-600 rounded-xl shadow-sm flex items-center justify-center mb-6 md:mb-8 group-hover:bg-[#1D61E7] group-hover:text-white transition-all duration-300">
      {icon}
    </div>
    <h3 className="text-[18px] md:text-[22px] font-[700] text-black mb-3 md:mb-4 tracking-tight">
      {title}
    </h3>
    <p className="text-gray-500 leading-relaxed mb-6 text-[13px] md:text-[15px]">
      {desc}
    </p>
    <a
      href="#"
      className="text-[#1D61E7] font-bold text-[14px] flex items-center gap-1 group/link"
    >
      {exploreText}
      <ArrowRight
        size={14}
        className="group-hover/link:translate-x-1 transition-transform"
      />
    </a>
  </div>
);

export default Section;