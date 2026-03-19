import React from "react";
import Header from "./Header";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const MainLayout = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col font-sans antialiased">
      <Header />

      <main className="flex-grow flex flex-col items-center py-12 md:py-20 px-4">
        <div className="w-full max-w-[780px] mb-6">
          <div className="flex justify-between items-end mb-2.5 px-0.5">
            <div className="flex flex-col gap-1">
              <span className="text-[#1D61E7] text-[12px] font-[800] uppercase tracking-[0.05em]">
                {t("wizard.step_x_of_y", { current: 1, total: 3 })}
              </span>
              <h2 className="text-[20px] md:text-[22px] font-[700] text-[#111827] tracking-tight leading-none">
                {t("wizard.service_details")}
              </h2>
            </div>
            <span className="text-gray-400 text-[12px] font-[700] tracking-tight">
              {t("wizard.percent_completed", { percent: 33 })}
            </span>
          </div>
          <div className="w-full h-[6px] bg-gray-200/70 rounded-full">
            <div className="h-full bg-[#1D61E7] rounded-full w-[33%] transition-all duration-700"></div>
          </div>
        </div>

        <div className="w-full max-w-[780px] bg-white border border-gray-100/80 rounded-[28px] shadow-[0_2px_15px_rgba(0,0,0,0.02)] p-10 md:p-14">
          <h1 className="text-[36px] md:text-[40px] font-[700] text-[#111827] mb-3 leading-[1.1] tracking-[-0.03em]">
            {t("wizard.what_need")}
          </h1>
          <p className="text-gray-500 text-[15px] md:text-[16px] mb-12 leading-relaxed max-w-[650px] font-[500] opacity-90">
            {t("wizard.what_need_desc")}
          </p>

          <div className="space-y-10">
            {/* 1. Título - Exact Matching Spacing */}
            <div className="flex flex-col gap-3">
              <label className="text-[14px] font-[700] text-[#111827] ">
                {t("wizard.request_title")}
              </label>
              <input
                type="text"
                placeholder={t("wizard.request_title_placeholder")}
                className="w-full p-4.5 bg-[#F9FAFB] border border-gray-100 rounded-xl text-[15px] focus:outline-none focus:ring-1 focus:ring-blue-200/50"
              />
            </div>

            {/* 2. Categoría - The Exact Grey Oval Field */}
            <div className="flex flex-col gap-3">
              <label className="text-[14px] font-[700] text-[#111827] ">
                {t("wizard.service_category")}
              </label>
              <div className="relative w-full h-[58px] flex items-center justify-center">
                <div className="absolute w-[98%] h-full bg-[#E5E7EB] rounded-full opacity-60"></div>

                <select
                  defaultValue=""
                  className="w-full h-full bg-transparent relative z-10 text-center appearance-none cursor-pointer outline-none font-[700] text-gray-500 text-[14px]"
                >
                  <option value="" disabled>
                    {t("wizard.select_category")}
                  </option>
                  <option value="software">
                    {t("wizard.categories.software")}
                  </option>
                  <option value="design">
                    {t("wizard.categories.design")}
                  </option>
                  <option value="marketing">
                    {t("wizard.categories.marketing")}
                  </option>
                  <option value="consulting">
                    {t("wizard.categories.consulting")}
                  </option>
                  <option value="writing">
                    {t("wizard.categories.writing")}
                  </option>
                </select>

                <div className="absolute right-6 z-20 pointer-events-none opacity-40">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 3. Descripción - Balanced Height */}
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <label className="text-[14px] font-[700] text-[#111827] ">
                  {t("wizard.service_desc")}
                </label>
                <span className="text-[11px] font-[700] text-gray-400">
                  {t("wizard.min_chars")}
                </span>
              </div>
              <textarea
                rows="5"
                placeholder={t("wizard.service_desc_placeholder")}
                className="w-full p-5 bg-[#F9FAFB] border border-gray-100 rounded-2xl text-[15px] focus:outline-none focus:ring-1 focus:ring-blue-200/50 leading-relaxed"
              ></textarea>
            </div>

            {/* 4. Especialidades - Precision Tags */}
            <div className="flex flex-col gap-3">
              <label className="text-[14px] font-[700] text-[#111827] ">
                {t("wizard.specialties")}
              </label>
              <div className="w-full min-h-[58px] p-3 bg-[#F9FAFB] border border-gray-100 rounded-xl flex flex-wrap gap-2.5 items-center">
                <div className="flex items-center gap-2 bg-[#E0E7FF] text-[#1D61E7] px-4 py-1.5 rounded-lg text-[13px] font-[700]">
                  {t("onboarding.individual")}
                  <span className="text-[16px] cursor-pointer opacity-50 hover:opacity-100">
                    ×
                  </span>
                </div>
                <input
                  type="text"
                  placeholder={t("wizard.specialty_placeholder")}
                  className="bg-transparent outline-none text-[14px] flex-grow ml-2 font-medium"
                />
              </div>
              <p className="text-[13px] text-gray-400 font-[600] mt-1 ">
                {t("wizard.specialty_note")}
              </p>
            </div>
          </div>
        </div>

        {/* --- Sticky-style Footer Buttons: Exact Placement --- */}
        <div className="w-full max-w-[780px] flex items-center justify-between mt-12 mb-6 px-1">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-600 font-[700] text-[15px] tracking-wide hover:opacity-80 transition-all"
          >
            {t("onboarding.cancel")}
          </button>
          <button
            onClick={() => navigate("/wizard-2")}
            className="bg-[#1D61E7] text-white px-10 py-3.5 rounded-2xl font-[700] text-[15px] flex items-center gap-2.5"
          >
            {t("wizard.next")} <span className="text-[18px]">→</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
