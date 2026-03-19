import React, { useState } from "react";
import { ShieldCheck, ChevronDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Aside = () => {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = t("identity_aside.faqs", { returnObjects: true });

  return (
    <aside className="w-full lg:w-[350px] xl:w-[400px] shrink-0 p-6 lg:p-8">
      <div className="sticky top-[340px]">
        {/* --- DATOS SEGUROS SECTION --- */}
        <div className="mb-10">
          <div className="w-[52px] h-[52px] bg-[#1E293B]/60 rounded-2xl flex items-center justify-center mb-6 border border-white/5 shadow-inner">
            <ShieldCheck
              size={26}
              className="text-slate-400"
              strokeWidth={1.5}
            />
          </div>

          <h3 className="text-white font-bold text-2xl mb-4 tracking-tight">
            {t("identity_aside.secure_data")}
          </h3>

          <p className="text-slate-400 text-[14px] leading-[1.75] mb-6 font-medium">
            {t("identity_aside.secure_desc")}
          </p>

          <Link
            to="/termsandconditions"
            className="flex items-center gap-2 cursor-pointer group w-fit"
          >
            <span className="text-blue-500 font-bold text-[14px] border-b border-transparent group-hover:border-blue-500 transition-all">
              {t("identity_aside.view_privacy")}
            </span>
            <ArrowRight
              size={15}
              className="text-blue-500 group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>

        {/* --- FAQ CONTAINER --- */}
        <div className="bg-[#121A2B] border border-slate-800/60 rounded-[28px] p-6 lg:p-8 shadow-2xl">
          <h3 className="text-white font-bold text-lg mb-6 tracking-tight">
            {t("identity_aside.faq_title")}
          </h3>

          <div className="space-y-1">
            {Array.isArray(faqs) &&
              faqs.map((faq, i) => (
                <div
                  key={i}
                  className="border-b border-slate-800/40 last:border-0"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full py-4 flex items-start justify-between text-left group transition-all"
                  >
                    <span
                      className={`text-[13.5px] font-semibold leading-relaxed transition-colors pr-4 ${openIndex === i ? "text-white" : "text-slate-400 group-hover:text-slate-200"}`}
                    >
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`mt-1 shrink-0 transition-transform duration-300 ${openIndex === i ? "rotate-180 text-blue-500" : "text-slate-600"}`}
                    />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${openIndex === i ? "max-h-48 pb-6 opacity-100" : "max-h-0 opacity-0"}`}
                  >
                    <p className="text-slate-500 text-[13px] leading-relaxed font-medium">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Aside;
