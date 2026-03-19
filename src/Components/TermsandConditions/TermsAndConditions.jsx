import React, { useState } from "react";
import { HelpCircle, ArrowRight } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../../Logo";
const TermsAndConditions = () => {
  const { t } = useTranslation();
  const [accepted, setAccepted] = useState(false);
  const navigate = useNavigate();

  const sections = [
    {
      id: t("terms.sections.s1_title"),
      content: t("terms.sections.s1_content"),
    },
    {
      id: t("terms.sections.s2_title"),
      content: t("terms.sections.s2_content"),
    },
    {
      id: t("terms.sections.s3_title"),
      content: t("terms.sections.s3_content"),
    },
    {
      id: t("terms.sections.s4_title"),
      content: t("terms.sections.s4_content"),
    },
    {
      id: t("terms.sections.s5_title"),
      content: t("terms.sections.s5_content"),
    },
    {
      id: t("terms.sections.s6_title"),
      content: t("terms.sections.s6_content"),
    },
    {
      id: t("terms.sections.s7_title"),
      content: t("terms.sections.s7_content"),
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans text-[#1A202C]">
      <nav className="w-full h-20 border-b border-gray-100 bg-white sticky top-0 z-[100]">
        <div className="max-w-[1440px] mx-auto h-full px-10 md:px-20 flex items-center justify-between">
          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-3 cursor-pointer"
          >
            <Link
              to="/"
              className="flex items-center gap-2 md:gap-3 group cursor-pointer shrink-0"
            >
              <Logo className="h-10  md:h-14 mt-4 w-auto " />
            </Link>
          </div>

          <button className="flex items-center gap-2 text-[15px] font-[700] text-[#64748B] hover:text-black transition-colors">
            <HelpCircle size={20} /> {t("terms.help")}
          </button>
        </div>
      </nav>

      <main className="max-w-[950px] mx-auto px-6 py-16">
        <header className="mb-12 border-b-2 border-[#F1F5F9] pb-8">
          <h1 className="text-[34px] md:text-[46px] font-[700] tracking-tight text-[#0F172A] mb-3 leading-tight">
            {t("terms.title")}
          </h1>
          <p className="text-[#94A3B8] text-[18px] font-[600] ">
            {t("terms.last_update")}
          </p>
        </header>

        <div
          className="bg-[#F8FAFC] border-[4px] border-white rounded-[40px] p-10 md:p-16 
          shadow-[0_25px_60px_rgba(0,0,0,0.07)] ring-1 ring-gray-100"
        >
          <section className="space-y-12">
            {sections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h2 className="text-[22px] font-[700] text-[#1D61E7] tracking-tight">
                  {section.id}
                </h2>
                <p className="text-[16.5px] text-[#475569] leading-[1.8] font-[500]">
                  {section.content}
                </p>
              </div>
            ))}
          </section>

          <div className="pt-14 flex flex-wrap gap-10 text-[15px] font-[600] text-[#B1BDCE]">
            <a href="#" className="hover:text-[#1D61E7] transition-all">
              {t("terms.privacy_policy")}
            </a>
            <a href="#" className="hover:text-[#1D61E7] transition-all">
              {t("terms.legal_notice")}
            </a>
          </div>
        </div>

        <div className="mt-14 pb-24">
          <div className="bg-white border border-gray-100 rounded-[28px] p-8 mb-8 shadow-sm flex items-center gap-6">
            <div className="relative">
              <input
                type="checkbox"
                className="peer hidden"
                id="final-terms-check"
                checked={accepted}
                onChange={() => setAccepted(!accepted)}
              />
              <label
                htmlFor="final-terms-check"
                className="w-8 h-8 border-2 border-gray-200 rounded-xl peer-checked:bg-[#1D61E7] peer-checked:border-[#1D61E7] transition-all cursor-pointer flex items-center justify-center"
              >
                {accepted && (
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </label>
            </div>
            <p className="text-[16px] md:text-[17px] font-[600] text-slate-600">
              {t("terms.accept_check")}{" "}
              <span className="text-black font-[700] cursor-pointer hover:underline underline-offset-4">
                {t("terms.terms_link")}
              </span>
            </p>
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => navigate("/project-plan")}
              disabled={!accepted}
              className={`w-full md:w-auto flex items-center justify-center gap-4 px-20 py-5 rounded-2xl font-[900] text-[17px] transition-all
                  ${
                    accepted
                      ? "bg-[#1D61E7] text-white  hover:translate-y-[-4px] active:scale-95"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed opacity-60"
                  }`}
            >
              {t("terms.continue")}
              <ArrowRight size={22} strokeWidth={3} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TermsAndConditions;
